// index.js
const app = getApp()

Page({
  data: {
    motto: '欢迎使用微信小程序',
    userInfo: {},
    hasUserInfo: false,
    canIUseOpenData: wx.canIUse('open-data.type.userAvatarUrl'),
    // 搜索相关数据
    searchValue: '',
    searchSuggestions: [],
    showSuggestions: false,
    searchHistory: [],
    hotSearchKeywords: ['复合菌剂', '智能设备', 'LiAir', '净化器', '环保科技'],
    // Banner轮播数据
    bannerList: [
      {
        id: 1,
        title: '宋氏集团',
        subtitle: '科技引领未来',
        desc: '专业的环保科技解决方案',
        image: '/assets/banner_bg.jpg',
        action: 'experience'
      },
      {
        id: 2,
        title: '智能设备',
        subtitle: '高效净化',
        desc: '先进的智能净化技术',
        image: '/assets/banner_bg.png',
        action: 'learn'
      }
    ],
    // 热门商品数据
    hotProducts: [
      {
        id: 1,
        name: '复合菌剂',
        desc: '高效环保净化剂',
        price: 1980,
        originalPrice: 2580,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
        badge: '热销',
        rating: 4.9,
        sales: 1200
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
        sales: 856
      }
    ],
    // LiAir系列产品
    liairProducts: [
      {
        id: 3,
        name: 'LiAir 100',
        price: 1480,
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80'
      },
      {
        id: 4,
        name: 'LiAir 200',
        price: 610,
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80'
      }
    ]
  },
  
  onLoad() {
    this.initPage()
  },

  // 初始化页面
  initPage() {
    if (app.globalData.userInfo) {
      this.setData({
        userInfo: app.globalData.userInfo,
        hasUserInfo: true
      })
    }
    
    // 加载搜索历史
    const searchHistory = wx.getStorageSync('searchHistory') || []
    this.setData({
      searchHistory: searchHistory
    })
    
    // 设置页面标题
    wx.setNavigationBarTitle({
      title: '宋氏集团商城'
    })
  },

  // 跳转到购物车
  goToCart() {
    wx.navigateTo({
      url: '/pages/cart/cart'
    })
  },

  // 跳转到全部商品
  goToAllProducts() {
    wx.navigateTo({
      url: '/pages/allproducts/allproducts'
    })
  },

  // 跳转到定制设计
  goToDesign() {
    wx.navigateTo({
      url: '/pages/design/design'
    })
  },

  // 跳转到使用指南
  goToGuide() {
    wx.navigateTo({
      url: '/pages/guide/guide'
    })
  },

  // 跳转到联系客服
  goToContact() {
    wx.navigateTo({
      url: '/pages/contact/contact'
    })
  },

  // Banner按钮点击
  onBannerBtnTap(e) {
    const action = e.currentTarget.dataset.action
    if (action === 'experience') {
      // 跳转到体验页面
      wx.navigateTo({
        url: '/pages/experience/experience'
      })
    } else if (action === 'learn') {
      // 跳转到智能设备详情页
      wx.navigateTo({
        url: '/pages/product/product?id=2'
      })
    }
  },

  // 商品详情点击
  onProductDetailTap(e) {
    const productId = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/product/product?id=${productId}`
    })
  },

  // 搜索功能
  onSearchInput(e) {
    const value = e.detail.value
    this.setData({
      searchValue: value
    })
    
    if (value.trim()) {
      // 生成搜索建议
      this.generateSearchSuggestions(value)
    } else {
      this.setData({
        showSuggestions: false,
        searchSuggestions: []
      })
    }
  },

  // 生成搜索建议
  generateSearchSuggestions(keyword) {
    const allProducts = [
      ...this.data.hotProducts,
      ...this.data.liairProducts
    ]
    
    const suggestions = []
    
    // 从商品名称中匹配
    allProducts.forEach(product => {
      if (product.name.toLowerCase().includes(keyword.toLowerCase())) {
        suggestions.push({
          type: 'product',
          text: product.name,
          id: product.id
        })
      }
    })
    
    // 从热门搜索中匹配
    this.data.hotSearchKeywords.forEach(hotKeyword => {
      if (hotKeyword.toLowerCase().includes(keyword.toLowerCase()) && 
          !suggestions.find(s => s.text === hotKeyword)) {
        suggestions.push({
          type: 'keyword',
          text: hotKeyword
        })
      }
    })
    
    this.setData({
      searchSuggestions: suggestions.slice(0, 5), // 最多显示5个建议
      showSuggestions: suggestions.length > 0
    })
  },

  // 执行搜索
  performSearch(keyword) {
    if (!keyword || !keyword.trim()) {
      wx.showToast({
        title: '请输入搜索关键词',
        icon: 'none'
      })
      return
    }

    // 添加到搜索历史
    this.addToSearchHistory(keyword.trim())
    
    // 跳转到搜索结果页面
    wx.navigateTo({
      url: `/pages/search-result/search-result?keyword=${encodeURIComponent(keyword.trim())}`
    })
    
    // 隐藏搜索建议
    this.setData({
      showSuggestions: false,
      searchValue: ''
    })
  },

  // 添加到搜索历史
  addToSearchHistory(keyword) {
    let history = this.data.searchHistory
    
    // 移除重复项
    history = history.filter(item => item !== keyword)
    
    // 添加到开头
    history.unshift(keyword)
    
    // 最多保存10条历史记录
    if (history.length > 10) {
      history = history.slice(0, 10)
    }
    
    this.setData({
      searchHistory: history
    })
    
    // 保存到本地存储
    wx.setStorageSync('searchHistory', history)
  },

  // 点击搜索建议
  onSuggestionTap(e) {
    const suggestion = e.currentTarget.dataset.suggestion
    if (suggestion.type === 'product') {
      // 跳转到商品详情
      this.onProductDetailTap({
        currentTarget: {
          dataset: {
            productId: suggestion.id
          }
        }
      })
    } else {
      // 执行搜索
      this.performSearch(suggestion.text)
    }
  },

  // 搜索确认
  onSearchConfirm(e) {
    const value = e.detail.value || this.data.searchValue
    this.performSearch(value)
  },

  // 清除搜索历史
  clearSearchHistory() {
    this.setData({
      searchHistory: []
    })
    wx.removeStorageSync('searchHistory')
    wx.showToast({
      title: '已清除搜索历史',
      icon: 'success'
    })
  },

  // 语音搜索
  onVoiceSearch() {
    wx.showModal({
      title: '语音搜索',
      content: '语音搜索功能正在开发中，敬请期待！',
      showCancel: false,
      confirmText: '知道了'
    })
  },

  // 通知点击
  onNotificationTap() {
    wx.showToast({
      title: '暂无新通知',
      icon: 'none'
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    // 模拟刷新数据
    setTimeout(() => {
      wx.stopPullDownRefresh()
      wx.showToast({
        title: '刷新成功',
        icon: 'success'
      })
    }, 1000)
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: '宋氏集团商城 - 科技引领未来',
      path: '/pages/index/index',
      imageUrl: '/assets/logo.png'
    }
  },

  // 页面显示时
  onShow() {
    // 可以在这里更新购物车数量等信息
  },

  // 页面隐藏时
  onHide() {
    // 页面隐藏时的处理
  },

  // 页面卸载时
  onUnload() {
    // 页面卸载时的处理
  }
})