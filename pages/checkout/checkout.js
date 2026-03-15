// checkout.js
Page({
  data: {
    orderData: null,
    address: null,
    freight: 0,
    totalAmount: 0,
    remark: ''
  },

  onLoad() {
    // 获取订单数据
    const orderData = wx.getStorageSync('tempOrder')
    if (!orderData) {
      wx.showToast({
        title: '订单数据错误',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
      return
    }

    // 获取收货地址
    const address = wx.getStorageSync('address')
    
    // 计算运费和总金额
    const freight = this.calculateFreight(orderData)
    const totalAmount = orderData.totalPrice + freight

    this.setData({
      orderData,
      address,
      freight,
      totalAmount
    })
  },

  // 计算运费
  calculateFreight(orderData) {
    // 这里可以根据实际业务逻辑计算运费
    return 10
  },

  // 选择收货地址
  chooseAddress() {
    wx.chooseAddress({
      success: (res) => {
        const address = {
          name: res.userName,
          phone: res.telNumber,
          detail: `${res.provinceName}${res.cityName}${res.countyName}${res.detailInfo}`
        }
        
        this.setData({ address })
        wx.setStorageSync('address', address)
      }
    })
  },

  // 提交订单
  submitOrder() {
    const { address, orderData, remark, totalAmount } = this.data
    
    if (!address) {
      wx.showToast({
        title: '请选择收货地址',
        icon: 'none'
      })
      return
    }

    // 构建订单数据
    const order = {
      ...orderData,
      address,
      remark,
      totalAmount,
      orderTime: new Date().getTime(),
      orderStatus: '待付款'
    }

    // 保存订单
    const orders = wx.getStorageSync('orders') || []
    orders.unshift(order)
    wx.setStorageSync('orders', orders)

    // 清空购物车中已购买的商品
    if (orderData.fromCart) {
      let cartList = wx.getStorageSync('cartList') || []
      cartList = cartList.filter(item => !orderData.items.find(orderItem => orderItem.id === item.id))
      wx.setStorageSync('cartList', cartList)
    }

    // 清空临时订单数据
    wx.removeStorageSync('tempOrder')

    // 显示成功提示
    wx.showToast({
      title: '下单成功',
      icon: 'success',
      duration: 2000,
      success: () => {
        // 延迟跳转到订单列表
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/order/order'
          })
        }, 2000)
      }
    })
  }
}) 