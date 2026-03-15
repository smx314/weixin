Page({
  data: {
    product: null,
    currentImageIndex: 0,
    selectedSpec: -1,
    isFavorite: false,
    reviews: [],
    recommendProducts: []
  },

  onLoad(options) {
    // 获取商品ID
    const { id } = options
    // 模拟获取商品数据
    this.getProductDetail(id)
    this.getReviews(id)
    this.getRecommendProducts()
    this.checkFavoriteStatus(id)
  },

  // 获取商品详情
  getProductDetail(id) {
    // 这里模拟商品数据，实际应该从服务器获取
    const product = {
      id: id,
      name: id === '1' ? '高效复合菌剂 Pro' : 'LiAir 智能检测设备',
      subtitle: id === '1' ? '新一代生物降解技术，快速净化水体' : '实时监测，精准分析，智能预警',
      price: id === '1' ? 299 : 1999,
      originalPrice: id === '1' ? 399 : 2499,
      discount: id === '1' ? 7.5 : 8.0,
      description: id === '1' ? '高效降解污染物的复合菌剂' : '智能水体检测设备',
      detail: id === '1' 
        ? '<p>复合菌剂是一种高效的水体污染物降解产品，采用多种有益菌种复合而成，能有效降解水体中的有机污染物，改善水质。</p><p>产品特点：</p><ul><li>高效降解有机污染物</li><li>环保无害，生物安全</li><li>适用范围广泛</li><li>使用简便，效果显著</li></ul>'
        : '<p>智能水体检测设备采用先进的传感器技术，可实时监测水质参数，包括pH值、溶解氧、浊度等指标，数据准确可靠。</p><p>技术规格：</p><ul><li>多参数同时检测</li><li>云端数据同步</li><li>智能预警系统</li><li>长续航设计</li></ul>',
      images: [
        id === '1' ? 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80' : 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80',
        id === '1' ? 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80' : 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80',
        id === '1' ? 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=500&q=80' : 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80'
      ],
      tags: id === '1' ? ['生物降解', '环保', '高效', '安全'] : ['智能监测', '实时数据', '云端同步', '精准分析'],
      sales: id === '1' ? 1256 : 892,
      rating: id === '1' ? 4.8 : 4.9,
      stock: id === '1' ? 999 : 156,
      specs: id === '1' ? [
        { name: '标准版 500ml', price: 0 },
        { name: '加强版 1L', price: 100 },
        { name: '专业版 2L', price: 200 }
      ] : [
        { name: '基础版', price: 0 },
        { name: '专业版', price: 500 },
        { name: '旗舰版', price: 1000 }
      ]
    }
    
    this.setData({ product })
  },

  // 获取用户评价
  getReviews(id) {
    const reviews = [
      {
        id: 1,
        username: '环保达人',
        avatar: '/assets/avatar1.jpg',
        rating: 5,
        date: '2024-01-15',
        content: '效果非常好，水质明显改善，值得推荐！'
      },
      {
        id: 2,
        username: '水质专家',
        avatar: '/assets/avatar2.jpg',
        rating: 5,
        date: '2024-01-10',
        content: '专业的产品，使用简单，效果显著。'
      },
      {
        id: 3,
        username: '技术爱好者',
        avatar: '/assets/avatar3.jpg',
        rating: 4,
        date: '2024-01-08',
        content: '性价比很高，推荐给有需要的朋友。'
      }
    ]
    this.setData({ reviews })
  },

  // 获取推荐商品
  getRecommendProducts() {
    const recommendProducts = [
      {
        id: '3',
        name: '水质检测试剂',
        price: 89,
        image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&q=80'
      },
      {
        id: '4',
        name: '便携式pH计',
        price: 199,
        image: 'https://images.unsplash.com/photo-1581093458791-9f3c3250bb8b?w=500&q=80'
      },
      {
        id: '5',
        name: '水体净化器',
        price: 599,
        image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=500&q=80'
      }
    ]
    this.setData({ recommendProducts })
  },

  // 检查收藏状态
  checkFavoriteStatus(id) {
    const favorites = wx.getStorageSync('favorites') || []
    const isFavorite = favorites.includes(id)
    this.setData({ isFavorite })
  },

  // 添加到购物车
  addToCart() {
    const { product, selectedSpec } = this.data
    
    if (!product) {
      wx.showToast({
        title: '商品信息错误',
        icon: 'none'
      })
      return
    }

    if (product.specs && product.specs.length > 0 && selectedSpec === -1) {
      wx.showToast({
        title: '请选择规格',
        icon: 'none'
      })
      return
    }

    // 检查库存
    if (product.stock <= 0) {
      wx.showToast({
        title: '商品已售罄',
        icon: 'none'
      })
      return
    }

    // 获取当前购物车数据
    let cartList = wx.getStorageSync('cartList') || []
    
    // 构建商品数据
    const cartItem = {
      id: product.id + '_' + selectedSpec,
      productId: product.id,
      name: product.name,
      description: product.subtitle || product.description,
      price: product.price + (selectedSpec >= 0 ? product.specs[selectedSpec].price : 0),
      originalPrice: product.originalPrice + (selectedSpec >= 0 ? product.specs[selectedSpec].price : 0),
      image: product.images[0],
      spec: selectedSpec >= 0 ? product.specs[selectedSpec].name : '默认规格',
      quantity: 1,
      checked: true,
      tags: product.tags || [],
      badge: product.discount ? `${product.discount}折` : ''
    }
    
    // 检查是否已存在相同商品
    const existIndex = cartList.findIndex(item => item.id === cartItem.id)
    if (existIndex >= 0) {
      cartList[existIndex].quantity += 1
      wx.showToast({
        title: `数量已增加至${cartList[existIndex].quantity}`,
        icon: 'success'
      })
    } else {
      cartList.push(cartItem)
      wx.showToast({
        title: '已加入购物车',
        icon: 'success'
      })
    }
    
    // 保存到本地存储
    wx.setStorageSync('cartList', cartList)
    
    // 更新购物车角标
    this.updateCartBadge(cartList)
  },

  // 更新购物车角标
  updateCartBadge(cartList) {
    const totalCount = cartList.reduce((sum, item) => sum + item.quantity, 0)
    if (totalCount > 0) {
      wx.setTabBarBadge({
        index: 1, // 购物车tab的索引
        text: totalCount.toString()
      })
    } else {
      wx.removeTabBarBadge({
        index: 1
      })
    }
  },

  // 立即购买
  buyNow() {
    const { product, selectedSpec } = this.data
    
    if (!product) {
      wx.showToast({
        title: '商品信息错误',
        icon: 'none'
      })
      return
    }

    if (product.specs && product.specs.length > 0 && selectedSpec === -1) {
      wx.showToast({
        title: '请选择规格',
        icon: 'none'
      })
      return
    }

    // 检查库存
    if (product.stock <= 0) {
      wx.showToast({
        title: '商品已售罄',
        icon: 'none'
      })
      return
    }

    // 构建订单数据
    const finalPrice = product.price + (selectedSpec >= 0 ? product.specs[selectedSpec].price : 0)
    const orderData = {
      items: [{
        id: product.id + '_' + selectedSpec,
        productId: product.id,
        name: product.name,
        description: product.subtitle || product.description,
        price: finalPrice,
        originalPrice: product.originalPrice + (selectedSpec >= 0 ? product.specs[selectedSpec].price : 0),
        image: product.images[0],
        spec: selectedSpec >= 0 ? product.specs[selectedSpec].name : '默认规格',
        quantity: 1,
        checked: true,
        tags: product.tags || [],
        badge: product.discount ? `${product.discount}折` : ''
      }],
      subtotalPrice: finalPrice.toFixed(2),
      discountAmount: '0.00',
      totalPrice: finalPrice.toFixed(2),
      selectedCoupon: null,
      fromCart: false
    }
    
    // 保存订单数据
    wx.setStorageSync('tempOrder', orderData)
    
    // 跳转到结算页面
    wx.navigateTo({
      url: '/pages/checkout/checkout'
    })
  },

  // 跳转到首页
  goHome() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  // 返回上一页
  goBack() {
    wx.navigateBack()
  },

  // 分享商品
  shareProduct() {
    wx.showShareMenu({
      withShareTicket: true
    })
  },

  // 跳转到购物车
  goToCart() {
    wx.navigateTo({
      url: '/pages/cart/cart'
    })
  },

  // 图片预览
  previewImage(e) {
    const { index } = e.currentTarget.dataset
    const { product } = this.data
    wx.previewImage({
      current: product.images[index],
      urls: product.images
    })
  },

  // 轮播图切换
  onSwiperChange(e) {
    this.setData({
      currentImageIndex: e.detail.current
    })
  },

  // 选择规格
  selectSpec(e) {
    const { index } = e.currentTarget.dataset
    this.setData({
      selectedSpec: index
    })
  },

  // 切换收藏状态
  toggleFavorite() {
    const { product, isFavorite } = this.data
    let favorites = wx.getStorageSync('favorites') || []
    
    if (isFavorite) {
      // 取消收藏
      favorites = favorites.filter(id => id !== product.id)
      wx.showToast({
        title: '已取消收藏',
        icon: 'none'
      })
    } else {
      // 添加收藏
      favorites.push(product.id)
      wx.showToast({
        title: '已添加收藏',
        icon: 'success'
      })
    }
    
    wx.setStorageSync('favorites', favorites)
    this.setData({
      isFavorite: !isFavorite
    })
  },

  // 联系客服
  contactService() {
    wx.showModal({
      title: '联系客服',
      content: '是否要联系在线客服？',
      success: (res) => {
        if (res.confirm) {
          wx.navigateTo({
            url: '/pages/contact/contact'
          })
        }
      }
    })
  },

  // 查看所有评价
  viewAllReviews() {
    wx.navigateTo({
      url: `/pages/reviews/reviews?id=${this.data.product.id}`
    })
  },

  // 跳转到商品详情
  goToProduct(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/product/product?id=${id}`
    })
  },

  // 分享给朋友
  onShareAppMessage() {
    const { product } = this.data
    return {
      title: product.name,
      desc: product.subtitle,
      path: `/pages/product/product?id=${product.id}`,
      imageUrl: product.images[0]
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    const { product } = this.data
    return {
      title: product.name,
      imageUrl: product.images[0]
    }
  },

  // 页面显示时
  onShow() {
    // 可以在这里刷新数据
  },

  // 页面隐藏时
  onHide() {
    // 可以在这里保存状态
  },

  // 页面卸载时
  onUnload() {
    // 清理资源
  }
})