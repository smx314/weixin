// cart.js
Page({
  data: {
    cartList: [],
    allSelected: false,
    totalPrice: 0,
    subtotalPrice: 0,
    discountAmount: 0,
    selectedCount: 0,
    editMode: false,
    
    // 店铺优惠信息
    promotionInfo: '满199减20，满399减50',
    
    // 推荐商品
    recommendProducts: [],
    
    // 优惠券相关
    availableCoupons: [],
    selectedCoupon: null,
    
    // 加载状态
    loading: false
  },

  onLoad() {
    this.initPage()
  },

  onShow() {
    this.initPage()
    this.loadRecommendProducts()
    this.loadAvailableCoupons()
  },

  onPullDownRefresh() {
    wx.showLoading({ title: '刷新中...' })
    this.initPage()
    this.loadRecommendProducts()
    setTimeout(() => {
      wx.hideLoading()
      wx.stopPullDownRefresh()
      wx.showToast({ title: '刷新成功', icon: 'success' })
    }, 800)
  },

  // 初始化页面
  initPage() {
    const cartList = wx.getStorageSync('cartList') || this.getMockCartData()
    this.setData({ cartList })
    this.calculateTotal()
    this.checkAllSelected()
  },

  // 获取模拟购物车数据
  getMockCartData() {
    return [
      {
        id: '1',
        name: '智能科技实验套装',
        description: '包含多种传感器和控制器',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
        price: 299.00,
        originalPrice: 399.00,
        quantity: 1,
        checked: true,
        badge: '热销',
        tags: ['科技', '教育'],
        spec: '标准版 | 蓝色'
      },
      {
        id: '2',
        name: '编程学习机器人',
        description: '支持多种编程语言',
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80',
        price: 599.00,
        originalPrice: 799.00,
        quantity: 2,
        checked: false,
        badge: '新品',
        tags: ['机器人', 'AI'],
        spec: '高级版 | 白色'
      }
    ]
  },

  // 返回上一页
  goBack() {
    wx.navigateBack()
  },

  // 切换编辑模式
  toggleEditMode() {
    this.setData({
      editMode: !this.data.editMode
    })
  },

  // 切换商品选中状态
  toggleSelect(e) {
    const { id } = e.currentTarget.dataset
    const { cartList } = this.data
    const index = cartList.findIndex(item => item.id === id)
    
    if (index > -1) {
      cartList[index].checked = !cartList[index].checked
      this.setData({ cartList })
      this.calculateTotal()
      this.checkAllSelected()
      this.saveCartList()
    }
  },

  // 切换全选状态
  toggleSelectAll() {
    const { cartList, allSelected } = this.data
    const newList = cartList.map(item => ({
      ...item,
      checked: !allSelected
    }))
    
    this.setData({
      cartList: newList,
      allSelected: !allSelected
    })
    this.calculateTotal()
    this.saveCartList()
  },

  // 检查是否全选
  checkAllSelected() {
    const { cartList } = this.data
    const allSelected = cartList.length > 0 && cartList.every(item => item.checked)
    this.setData({ allSelected })
  },

  // 修改规格
  changeSpec(e) {
    const { id } = e.currentTarget.dataset
    wx.showActionSheet({
      itemList: ['标准版 | 蓝色', '标准版 | 红色', '高级版 | 白色', '高级版 | 黑色'],
      success: (res) => {
        const specs = ['标准版 | 蓝色', '标准版 | 红色', '高级版 | 白色', '高级版 | 黑色']
        const { cartList } = this.data
        const index = cartList.findIndex(item => item.id === id)
        
        if (index > -1) {
          cartList[index].spec = specs[res.tapIndex]
          this.setData({ cartList })
          this.saveCartList()
          wx.showToast({
            title: '规格已更新',
            icon: 'success'
          })
        }
      }
    })
  },

  // 数量输入
  onQuantityInput(e) {
    const { id } = e.currentTarget.dataset
    const value = parseInt(e.detail.value) || 1
    const { cartList } = this.data
    const index = cartList.findIndex(item => item.id === id)
    
    if (index > -1) {
      cartList[index].quantity = Math.max(1, Math.min(99, value))
      this.setData({ cartList })
      this.calculateTotal()
      this.saveCartList()
    }
  },

  // 增加商品数量
  increaseQuantity(e) {
    const { id } = e.currentTarget.dataset
    const { cartList } = this.data
    const index = cartList.findIndex(item => item.id === id)
    
    if (index > -1 && cartList[index].quantity < 99) {
      cartList[index].quantity += 1
      this.setData({ cartList })
      this.calculateTotal()
      this.saveCartList()
    }
  },

  // 减少商品数量
  decreaseQuantity(e) {
    const { id } = e.currentTarget.dataset
    const { cartList } = this.data
    const index = cartList.findIndex(item => item.id === id)
    
    if (index > -1 && cartList[index].quantity > 1) {
      cartList[index].quantity -= 1
      this.setData({ cartList })
      this.calculateTotal()
      this.saveCartList()
    }
  },

  // 删除商品
  deleteItem(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个商品吗？',
      confirmColor: '#ff6b6b',
      success: (res) => {
        if (res.confirm) {
          const { cartList } = this.data
          const newList = cartList.filter(item => item.id !== id)
          this.setData({ cartList: newList })
          this.calculateTotal()
          this.checkAllSelected()
          this.saveCartList()
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  // 加载推荐商品
  loadRecommendProducts() {
    const recommendProducts = [
      {
        id: 'r1',
        name: '智能传感器套装',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80',
        price: 199.00
      },
      {
        id: 'r2',
        name: '编程入门教程',
        image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500&q=80',
        price: 99.00
      },
      {
        id: 'r3',
        name: '科技实验工具',
        image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=500&q=80',
        price: 159.00
      }
    ]
    
    this.setData({ recommendProducts })
  },

  // 查看更多推荐
  viewMoreRecommend() {
    wx.navigateTo({
      url: '/pages/allproducts/allproducts?category=recommend'
    })
  },

  // 添加推荐商品到购物车
  addRecommendToCart(e) {
    const { id } = e.currentTarget.dataset
    const { recommendProducts } = this.data
    const product = recommendProducts.find(item => item.id === id)
    
    if (product) {
      const cartItem = {
        id: `cart_${Date.now()}`,
        name: product.name,
        description: '推荐商品',
        image: product.image,
        price: product.price,
        originalPrice: product.price * 1.2,
        quantity: 1,
        checked: true,
        spec: '标准版'
      }
      
      const { cartList } = this.data
      cartList.push(cartItem)
      this.setData({ cartList })
      this.calculateTotal()
      this.checkAllSelected()
      this.saveCartList()
      
      wx.showToast({
        title: '已加入购物车',
        icon: 'success'
      })
    }
  },

  // 加载可用优惠券
  loadAvailableCoupons() {
    const availableCoupons = [
      {
        id: 'c1',
        name: '满200减30',
        desc: '全场通用',
        minAmount: 200,
        discount: 30
      },
      {
        id: 'c2',
        name: '满500减80',
        desc: '科技产品专用',
        minAmount: 500,
        discount: 80
      }
    ]
    
    this.setData({ availableCoupons })
  },

  // 选择优惠券
  selectCoupon() {
    const { availableCoupons, subtotalPrice } = this.data
    const itemList = availableCoupons
      .filter(coupon => subtotalPrice >= coupon.minAmount)
      .map(coupon => `${coupon.name} - ${coupon.desc}`)
    
    if (itemList.length === 0) {
      wx.showToast({
        title: '暂无可用优惠券',
        icon: 'none'
      })
      return
    }
    
    wx.showActionSheet({
      itemList: ['不使用优惠券', ...itemList],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.setData({ selectedCoupon: null })
        } else {
          const validCoupons = availableCoupons.filter(coupon => subtotalPrice >= coupon.minAmount)
          const selectedCoupon = validCoupons[res.tapIndex - 1]
          this.setData({ selectedCoupon })
        }
        this.calculateTotal()
      }
    })
  },

  // 计算总价和选中数量
  calculateTotal() {
    const { cartList, selectedCoupon } = this.data
    let subtotalPrice = 0
    let selectedCount = 0
    
    cartList.forEach(item => {
      if (item.checked) {
        subtotalPrice += item.price * item.quantity
        selectedCount += item.quantity
      }
    })
    
    // 计算优惠金额
    let discountAmount = 0
    if (selectedCoupon && subtotalPrice >= selectedCoupon.minAmount) {
      discountAmount = selectedCoupon.discount
    }
    
    const totalPrice = Math.max(0, subtotalPrice - discountAmount)
    
    this.setData({
      subtotalPrice: subtotalPrice.toFixed(2),
      discountAmount: discountAmount.toFixed(2),
      totalPrice: totalPrice.toFixed(2),
      selectedCount
    })
  },

  // 保存购物车数据到本地存储
  saveCartList() {
    wx.setStorageSync('cartList', this.data.cartList)
  },

  // 去结算
  checkout() {
    const { selectedCount, cartList, totalPrice, selectedCoupon } = this.data
    
    if (selectedCount === 0) {
      wx.showToast({
        title: '请选择商品',
        icon: 'none'
      })
      return
    }
    
    // 获取选中的商品
    const selectedItems = cartList.filter(item => item.checked)
    
    // 创建订单数据
    const orderData = {
      items: selectedItems,
      subtotalPrice: this.data.subtotalPrice,
      discountAmount: this.data.discountAmount,
      totalPrice: totalPrice,
      selectedCoupon: selectedCoupon,
      fromCart: true
    }
    
    // 保存订单数据
    wx.setStorageSync('tempOrder', orderData)
    
    // 跳转到结算页面
    wx.navigateTo({
      url: '/pages/checkout/checkout'
    })
  },

  // 去购物
  goShopping() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  // 分享给朋友
  onShareAppMessage() {
    return {
      title: '我的购物车有好货，快来看看！',
      path: '/pages/index/index',
      imageUrl: '/assets/share_cart.jpg'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '发现好物，分享给你！',
      imageUrl: '/assets/share_cart.jpg'
    }
  },

  onHide() {
    // 页面隐藏时保存数据
    this.saveCartList()
  },

  onUnload() {
    // 页面卸载时保存数据
    this.saveCartList()
  }
})