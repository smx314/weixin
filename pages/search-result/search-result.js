// pages/search-result/search-result.js
Page({
  data: {
    keyword: '',
    searchResults: [],
    loading: false,
    noResult: false,
    allProducts: [
      {
        id: 1,
        name: '复合菌剂',
        desc: '高效环保净化剂',
        price: 1980,
        originalPrice: 2580,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
        badge: '热销',
        rating: 4.9,
        sales: 1200,
        category: '菌剂',
        tags: ['环保', '净化', '高效']
      },
      {
        id: 2,
        name: '智能设备',
        desc: 'AI智能净化系统',
        price: 4800,
        originalPrice: 5200,
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80',
        badge: '新品',
        rating: 4.8,
        sales: 856,
        category: '设备',
        tags: ['智能', 'AI', '净化']
      },
      {
        id: 3,
        name: 'LiAir 100',
        desc: '小型智能净化器',
        price: 1480,
        originalPrice: 1680,
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80',
        badge: '',
        rating: 4.7,
        sales: 432,
        category: 'LiAir',
        tags: ['小型', '智能', '净化器']
      },
      {
        id: 4,
        name: 'LiAir 200',
        desc: '中型智能净化器',
        price: 610,
        originalPrice: 780,
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80',
        badge: '特价',
        rating: 4.6,
        sales: 298,
        category: 'LiAir',
        tags: ['中型', '智能', '净化器']
      },
      {
        id: 5,
        name: '环保科技套装',
        desc: '全套环保解决方案',
        price: 8800,
        originalPrice: 9800,
        image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=500&q=80',
        badge: '套装',
        rating: 4.9,
        sales: 156,
        category: '套装',
        tags: ['环保', '科技', '套装']
      },
      {
        id: 6,
        name: '净化器滤芯',
        desc: '高效过滤滤芯',
        price: 280,
        originalPrice: 320,
        image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=500&q=80',
        badge: '配件',
        rating: 4.5,
        sales: 892,
        category: '配件',
        tags: ['滤芯', '过滤', '配件']
      }
    ]
  },

  onLoad(options) {
    const keyword = decodeURIComponent(options.keyword || '')
    this.setData({
      keyword: keyword
    })
    
    // 设置导航栏标题
    wx.setNavigationBarTitle({
      title: `搜索: ${keyword}`
    })
    
    // 执行搜索
    this.searchProducts(keyword)
  },

  // 搜索商品
  searchProducts(keyword) {
    if (!keyword) {
      this.setData({
        searchResults: [],
        noResult: true
      })
      return
    }

    this.setData({
      loading: true,
      noResult: false
    })

    // 模拟搜索延迟
    setTimeout(() => {
      const results = this.data.allProducts.filter(product => {
        const searchText = keyword.toLowerCase()
        return (
          product.name.toLowerCase().includes(searchText) ||
          product.desc.toLowerCase().includes(searchText) ||
          product.category.toLowerCase().includes(searchText) ||
          product.tags.some(tag => tag.toLowerCase().includes(searchText))
        )
      })

      this.setData({
        searchResults: results,
        loading: false,
        noResult: results.length === 0
      })
    }, 500)
  },

  // 跳转到商品详情
  goToProductDetail(e) {
    const productId = e.currentTarget.dataset.productId
    wx.navigateTo({
      url: `/pages/product-detail/product-detail?id=${productId}`
    })
  },

  // 添加到购物车
  addToCart(e) {
    const productId = e.currentTarget.dataset.productId
    const product = this.data.searchResults.find(p => p.id === productId)
    
    if (!product) return

    // 获取当前购物车
    let cart = wx.getStorageSync('cart') || []
    
    // 查找是否已存在该商品
    const existingItem = cart.find(item => item.id === productId)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      })
    }
    
    // 保存到本地存储
    wx.setStorageSync('cart', cart)
    
    wx.showToast({
      title: '已添加到购物车',
      icon: 'success'
    })
  },

  // 重新搜索
  onSearchAgain() {
    wx.navigateBack()
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: `搜索结果: ${this.data.keyword}`,
      path: `/pages/search-result/search-result?keyword=${encodeURIComponent(this.data.keyword)}`,
      imageUrl: '/assets/logo.png'
    }
  }
})