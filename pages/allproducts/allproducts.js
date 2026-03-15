// 全部商品页面
Page({
  data: {
    // 搜索相关
    showSearch: false,
    searchKeyword: '',
    
    // 分类筛选
    selectedCategory: '',
    
    // 排序相关
    showSortMenu: false,
    sortType: 'default',
    sortText: '默认排序',
    
    // 视图模式
    viewMode: 'list', // list 或 grid
    
    // 商品数据
    allProducts: [],
    filteredProducts: [],
    
    // 分页相关
    currentPage: 1,
    pageSize: 10,
    hasMore: true,
    loading: false,
    
    // 收藏状态
    favoriteProducts: []
  },

  onLoad(options) {
    this.initPage();
    this.loadProducts();
    this.loadFavorites();
  },

  onShow() {
    // 页面显示时刷新收藏状态
    this.loadFavorites();
  },

  // 初始化页面
  initPage() {
    // 设置导航栏
    wx.setNavigationBarTitle({
      title: '全部商品'
    });
  },

  // 加载商品数据
  loadProducts() {
    this.setData({ loading: true });
    
    // 模拟API调用
    setTimeout(() => {
      const mockProducts = [
        {
          id: 1,
          name: '复合菌剂 Pro',
          subtitle: '高效污水处理专用菌剂',
          image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
          price: 1980,
          originalPrice: 2380,
          category: 'bacteria',
          badge: '热销',
          tags: ['高效', '环保', '专业'],
          rating: 4.8,
          sales: 1256,
          stock: 100,
          isFavorite: false
        },
        {
          id: 2,
          name: 'LiAir 智能监测设备',
          subtitle: '实时水质监测与数据分析',
          image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80',
          price: 4800,
          originalPrice: 5600,
          category: 'device',
          badge: '新品',
          tags: ['智能', '监测', '数据'],
          rating: 4.9,
          sales: 856,
          stock: 50,
          isFavorite: false
        },
        {
          id: 3,
          name: 'LiAir 100 便携式',
          subtitle: '小型污水处理解决方案',
          image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80',
          price: 1480,
          originalPrice: 1680,
          category: 'liair',
          badge: '推荐',
          tags: ['便携', '小型', '高效'],
          rating: 4.7,
          sales: 2156,
          stock: 80,
          isFavorite: false
        },
        {
          id: 4,
          name: 'LiAir 200 专业版',
          subtitle: '中型企业污水处理系统',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80',
          price: 6800,
          originalPrice: 7800,
          category: 'liair',
          badge: '专业',
          tags: ['专业', '中型', '系统'],
          rating: 4.9,
          sales: 456,
          stock: 30,
          isFavorite: false
        },
        {
          id: 5,
          name: '活性炭滤芯套装',
          subtitle: '高品质滤芯，延长设备寿命',
          image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=500&q=80',
          price: 280,
          originalPrice: 350,
          category: 'accessories',
          badge: '优惠',
          tags: ['滤芯', '耗材', '套装'],
          rating: 4.6,
          sales: 3256,
          stock: 200,
          isFavorite: false
        },
        {
          id: 6,
          name: '智能传感器模块',
          subtitle: '精准检测多项水质指标',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80',
          price: 890,
          originalPrice: 1090,
          category: 'accessories',
          badge: '精选',
          tags: ['传感器', '精准', '模块'],
          rating: 4.8,
          sales: 1856,
          stock: 120,
          isFavorite: false
        }
      ];

      this.setData({
        allProducts: mockProducts,
        loading: false
      });
      
      this.filterAndSortProducts();
    }, 1000);
  },

  // 加载收藏数据
  loadFavorites() {
    try {
      const favorites = wx.getStorageSync('favoriteProducts') || [];
      this.setData({ favoriteProducts: favorites });
      this.updateProductFavoriteStatus();
    } catch (error) {
      console.error('加载收藏数据失败:', error);
    }
  },

  // 更新商品收藏状态
  updateProductFavoriteStatus() {
    const { allProducts, favoriteProducts } = this.data;
    const updatedProducts = allProducts.map(product => ({
      ...product,
      isFavorite: favoriteProducts.includes(product.id)
    }));
    
    this.setData({ allProducts: updatedProducts });
    this.filterAndSortProducts();
  },

  // 筛选和排序商品
  filterAndSortProducts() {
    let { allProducts, selectedCategory, searchKeyword, sortType } = this.data;
    let filtered = [...allProducts];

    // 分类筛选
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // 搜索筛选
    if (searchKeyword.trim()) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(keyword) ||
        product.subtitle.toLowerCase().includes(keyword) ||
        product.tags.some(tag => tag.toLowerCase().includes(keyword))
      );
    }

    // 排序
    switch (sortType) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'sales':
        filtered.sort((a, b) => b.sales - a.sales);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 默认排序保持原有顺序
        break;
    }

    this.setData({ filteredProducts: filtered });
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 切换搜索栏显示
  toggleSearch() {
    this.setData({
      showSearch: !this.data.showSearch
    });
  },

  // 搜索输入
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
  },

  // 搜索确认
  onSearchConfirm() {
    this.filterAndSortProducts();
  },

  // 选择分类
  selectCategory(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      selectedCategory: category
    });
    this.filterAndSortProducts();
  },

  // 切换排序菜单
  toggleSortMenu() {
    this.setData({
      showSortMenu: !this.data.showSortMenu
    });
  },

  // 隐藏排序菜单
  hideSortMenu() {
    this.setData({
      showSortMenu: false
    });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡
  },

  // 选择排序方式
  selectSort(e) {
    const type = e.currentTarget.dataset.type;
    let sortText = '默认排序';
    
    switch (type) {
      case 'price-asc':
        sortText = '价格从低到高';
        break;
      case 'price-desc':
        sortText = '价格从高到低';
        break;
      case 'sales':
        sortText = '销量优先';
        break;
      case 'rating':
        sortText = '评分优先';
        break;
    }

    this.setData({
      sortType: type,
      sortText: sortText,
      showSortMenu: false
    });
    
    this.filterAndSortProducts();
  },

  // 切换价格筛选
  togglePriceFilter() {
    wx.showActionSheet({
      itemList: ['全部价格', '0-500元', '500-1000元', '1000-3000元', '3000-5000元', '5000元以上'],
      success: (res) => {
        if (res.tapIndex > 0) {
          // 实现价格筛选逻辑
          this.filterByPrice(res.tapIndex);
        }
      }
    });
  },

  // 按价格筛选
  filterByPrice(index) {
    let { allProducts } = this.data;
    let filtered = [...allProducts];
    
    switch (index) {
      case 1: // 0-500元
        filtered = filtered.filter(product => product.price <= 500);
        break;
      case 2: // 500-1000元
        filtered = filtered.filter(product => product.price > 500 && product.price <= 1000);
        break;
      case 3: // 1000-3000元
        filtered = filtered.filter(product => product.price > 1000 && product.price <= 3000);
        break;
      case 4: // 3000-5000元
        filtered = filtered.filter(product => product.price > 3000 && product.price <= 5000);
        break;
      case 5: // 5000元以上
        filtered = filtered.filter(product => product.price > 5000);
        break;
    }
    
    this.setData({ filteredProducts: filtered });
  },

  // 切换视图模式
  toggleViewMode() {
    const newMode = this.data.viewMode === 'list' ? 'grid' : 'list';
    this.setData({ viewMode: newMode });
  },

  // 商品详情
  onProductDetailTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/product/product?id=${id}`
    });
  },

  // 切换收藏状态
  toggleFavorite(e) {
    const id = e.currentTarget.dataset.id;
    let { favoriteProducts } = this.data;
    
    if (favoriteProducts.includes(id)) {
      favoriteProducts = favoriteProducts.filter(fid => fid !== id);
      wx.showToast({
        title: '已取消收藏',
        icon: 'none'
      });
    } else {
      favoriteProducts.push(id);
      wx.showToast({
        title: '已添加收藏',
        icon: 'success'
      });
    }
    
    // 保存到本地存储
    try {
      wx.setStorageSync('favoriteProducts', favoriteProducts);
      this.setData({ favoriteProducts });
      this.updateProductFavoriteStatus();
    } catch (error) {
      console.error('保存收藏状态失败:', error);
      wx.showToast({
        title: '操作失败',
        icon: 'none'
      });
    }
  },

  // 添加到购物车
  addToCart(e) {
    const id = e.currentTarget.dataset.id;
    const product = this.data.allProducts.find(p => p.id === id);
    
    if (!product) return;
    
    // 模拟添加到购物车
    wx.showToast({
      title: '已添加到购物车',
      icon: 'success'
    });
    
    // 这里可以调用实际的购物车API
    console.log('添加到购物车:', product);
  },

  // 立即购买
  buyNow(e) {
    const id = e.currentTarget.dataset.id;
    const product = this.data.allProducts.find(p => p.id === id);
    
    if (!product) return;
    
    // 跳转到订单确认页面
    wx.navigateTo({
      url: `/pages/checkout/checkout?productId=${id}&quantity=1`
    });
  },

  // 前往购物车
  goToCart() {
    wx.switchTab({
      url: '/pages/cart/cart'
    });
  },

  // 加载更多
  loadMore() {
    if (this.data.loading || !this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    // 模拟加载更多数据
    setTimeout(() => {
      this.setData({
        loading: false,
        hasMore: false // 模拟没有更多数据
      });
    }, 1000);
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      currentPage: 1,
      hasMore: true
    });
    
    this.loadProducts();
    
    setTimeout(() => {
      wx.stopPullDownRefresh();
    }, 1000);
  },

  // 触底加载
  onReachBottom() {
    this.loadMore();
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: '智净环保 - 专业污水处理解决方案',
      path: '/pages/allproducts/allproducts',
      imageUrl: '/assets/share-image.jpg'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '智净环保 - 专业污水处理解决方案',
      imageUrl: '/assets/share-image.jpg'
    };
  },

  onHide() {
    // 页面隐藏
  },

  onUnload() {
    // 页面卸载
  }
});