// orders.js
Page({
  data: {
    currentTab: -1, // -1表示全部，0-4表示不同状态
    orderList: [],
    refreshing: false,
    loading: false,
    hasMore: true,
    page: 1,
    pageSize: 10,
    
    // 订单状态统计
    unpaidCount: 0,
    unshippedCount: 0,
    shippedCount: 0,
    
    statusMap: {
      unpaid: '待付款',
      paid: '待发货', 
      shipped: '待收货',
      completed: '已完成',
      refund: '退款/售后'
    }
  },

  onLoad(options) {
    // 从参数中获取初始标签
    if (options.tab !== undefined) {
      this.setData({
        currentTab: parseInt(options.tab)
      })
    }
    
    this.initPage()
  },

  onShow() {
    // 页面显示时刷新数据
    this.refreshOrderList()
  },

  // 初始化页面
  initPage() {
    this.loadOrderList()
    this.loadOrderCounts()
  },

  // 返回上一页
  goBack() {
    wx.navigateBack({
      fail: () => {
        wx.switchTab({
          url: '/pages/mine/mine'
        })
      }
    })
  },

  // 搜索订单
  searchOrders() {
    wx.showToast({
      title: '搜索功能开发中',
      icon: 'none'
    })
  },

  // 切换标签
  switchTab(e) {
    const index = parseInt(e.currentTarget.dataset.index)
    if (index === this.data.currentTab) return
    
    this.setData({
      currentTab: index,
      orderList: [],
      page: 1,
      hasMore: true
    })
    this.loadOrderList()
  },

  // 加载订单列表
  loadOrderList() {
    if (this.data.loading) return
    
    this.setData({ loading: true })
    
    // 模拟API请求
    setTimeout(() => {
      const mockOrders = this.getMockOrderData()
      const filteredOrders = this.filterOrdersByTab(mockOrders)
      
      this.setData({
        orderList: this.data.page === 1 ? filteredOrders : [...this.data.orderList, ...filteredOrders],
        loading: false,
        hasMore: filteredOrders.length === this.data.pageSize
      })
    }, 800)
  },

  // 获取模拟订单数据
  getMockOrderData() {
    const orders = []
    const statuses = ['unpaid', 'paid', 'shipped', 'completed', 'refund']
    const products = [
      { name: '智能手机 Pro Max 256GB', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80', spec: '深空灰色 256GB' },
      { name: '无线蓝牙耳机', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', spec: '白色 降噪版' },
      { name: '智能手表 Series 8', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', spec: '45mm 运动款' },
      { name: '笔记本电脑 15寸', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80', spec: '银色 16GB+512GB' },
      { name: '平板电脑 11寸', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80', spec: '深空灰 128GB WiFi版' }
    ]

    for (let i = 0; i < this.data.pageSize; i++) {
      const status = statuses[Math.floor(Math.random() * statuses.length)]
      const productCount = Math.floor(Math.random() * 3) + 1
      const orderProducts = []
      let totalAmount = 0
      let totalQuantity = 0

      for (let j = 0; j < productCount; j++) {
        const product = products[Math.floor(Math.random() * products.length)]
        const price = Math.floor(Math.random() * 5000) + 100
        const quantity = Math.floor(Math.random() * 3) + 1
        
        orderProducts.push({
          productId: `product_${i}_${j}`,
          name: product.name,
          image: product.image,
          spec: product.spec,
          price: price,
          quantity: quantity,
          badge: Math.random() > 0.7 ? '热销' : null
        })
        
        totalAmount += price * quantity
        totalQuantity += quantity
      }

      const order = {
        id: `order_${Date.now()}_${i}`,
        orderNo: `ORD${Date.now().toString().slice(-8)}${i.toString().padStart(3, '0')}`,
        status: status,
        statusText: this.data.statusMap[status],
        products: orderProducts,
        totalAmount: totalAmount,
        totalQuantity: totalQuantity,
        createTime: this.getRandomDate(),
        logistics: status === 'shipped' ? {
          status: '商品已发货，正在运输中',
          updateTime: '2小时前'
        } : null
      }

      orders.push(order)
    }

    return orders
  },

  // 根据标签过滤订单
  filterOrdersByTab(orders) {
    if (this.data.currentTab === -1) {
      return orders // 全部订单
    }
    
    const statusMap = ['unpaid', 'paid', 'shipped', 'completed', 'refund']
    const targetStatus = statusMap[this.data.currentTab]
    
    return orders.filter(order => order.status === targetStatus)
  },

  // 加载订单数量统计
  loadOrderCounts() {
    // 模拟获取各状态订单数量
    this.setData({
      unpaidCount: Math.floor(Math.random() * 5) + 1,
      unshippedCount: Math.floor(Math.random() * 3) + 1,
      shippedCount: Math.floor(Math.random() * 2) + 1
    })
  },

  // 获取随机日期
  getRandomDate() {
    const now = new Date()
    const randomDays = Math.floor(Math.random() * 30)
    const date = new Date(now.getTime() - randomDays * 24 * 60 * 60 * 1000)
    
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    const hour = date.getHours().toString().padStart(2, '0')
    const minute = date.getMinutes().toString().padStart(2, '0')
    
    return `${month}-${day} ${hour}:${minute}`
  },

  // 下拉刷新
  onRefresh() {
    this.refreshOrderList()
  },

  // 刷新订单列表
  refreshOrderList() {
    this.setData({
      refreshing: true,
      page: 1,
      hasMore: true,
      orderList: []
    })
    
    setTimeout(() => {
      this.loadOrderList()
      this.loadOrderCounts()
      this.setData({ refreshing: false })
    }, 1000)
  },

  // 加载更多
  loadMore() {
    if (!this.data.hasMore || this.data.loading) return
    
    this.setData({
      page: this.data.page + 1
    })
    this.loadOrderList()
  },

  // 跳转到订单详情
  goToOrderDetail(e) {
    const orderId = e.currentTarget.dataset.orderId
    wx.navigateTo({
      url: `/pages/order-detail/order-detail?orderId=${orderId}`
    })
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡，防止触发订单详情跳转
  },

  // 取消订单
  cancelOrder(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.showModal({
      title: '取消订单',
      content: '确定要取消这个订单吗？',
      confirmColor: '#ff6b6b',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '取消中...' })
          
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '订单已取消',
              icon: 'success'
            })
            this.refreshOrderList()
          }, 1500)
        }
      }
    })
  },

  // 支付订单
  payOrder(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.showLoading({ title: '正在支付...' })
    
    // 模拟支付流程
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '支付成功',
        icon: 'success'
      })
      this.refreshOrderList()
    }, 2000)
  },

  // 联系客服
  contactService(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.showActionSheet({
      itemList: ['在线客服', '电话客服', '留言反馈'],
      success: (res) => {
        const actions = ['在线客服', '电话客服', '留言反馈']
        wx.showToast({
          title: `正在连接${actions[res.tapIndex]}`,
          icon: 'none'
        })
      }
    })
  },

  // 提醒发货
  remindShipping(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.showLoading({ title: '提醒中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '已提醒商家发货',
        icon: 'success'
      })
    }, 1000)
  },

  // 查看物流
  viewLogistics(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.navigateTo({
      url: `/pages/logistics/logistics?orderId=${orderId}`
    })
  },

  // 确认收货
  confirmReceive(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品并验收无误？',
      confirmColor: '#00ffff',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({ title: '确认中...' })
          
          setTimeout(() => {
            wx.hideLoading()
            wx.showToast({
              title: '确认收货成功',
              icon: 'success'
            })
            this.refreshOrderList()
          }, 1500)
        }
      }
    })
  },

  // 再次购买
  buyAgain(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.showLoading({ title: '正在添加到购物车...' })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: '已添加到购物车',
        icon: 'success'
      })
    }, 1000)
  },

  // 评价订单
  rateOrder(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.navigateTo({
      url: `/pages/rate/rate?orderId=${orderId}`
    })
  },

  // 查看退款详情
  viewRefundDetail(e) {
    const orderId = e.currentTarget.dataset.orderId
    
    wx.navigateTo({
      url: `/pages/refund-detail/refund-detail?orderId=${orderId}`
    })
  },

  // 去购物
  goShopping() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.refreshOrderList()
    setTimeout(() => {
      wx.stopPullDownRefresh()
    }, 1000)
  },

  // 触底加载更多
  onReachBottom() {
    this.loadMore()
  },

  // 分享给朋友
  onShareAppMessage() {
    return {
      title: '我的订单',
      path: '/pages/orders/orders'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '我的订单'
    }
  },

  // 页面隐藏
  onHide() {
    // 页面隐藏时的处理
  },

  // 页面卸载
  onUnload() {
    // 页面卸载时的清理工作
  }
})