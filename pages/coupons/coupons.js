// pages/coupons/coupons.js
Page({
  data: {
    tabs: ['全部', '可用', '已使用', '已过期'],
    currentTab: 0,
    allCoupons: [
      {
        id: 'coupon001',
        title: '新用户专享券',
        description: '新用户首次购买专享优惠',
        amount: 50,
        condition: 200,
        expireDate: '2024-01-31',
        status: 'available',
        statusText: '可用',
        statusClass: 'available'
      },
      {
        id: 'coupon002',
        title: '满减优惠券',
        description: '全场通用满减优惠',
        amount: 30,
        condition: 150,
        expireDate: '2024-01-15',
        status: 'available',
        statusText: '可用',
        statusClass: 'available'
      },
      {
        id: 'coupon003',
        title: '菌剂专享券',
        description: '复合菌剂产品专享优惠',
        amount: 100,
        condition: 500,
        expireDate: '2024-01-20',
        status: 'used',
        statusText: '已使用',
        statusClass: 'used'
      },
      {
        id: 'coupon004',
        title: '智能设备券',
        description: '智能设备产品专享优惠',
        amount: 200,
        condition: 1000,
        expireDate: '2023-12-31',
        status: 'expired',
        statusText: '已过期',
        statusClass: 'expired'
      },
      {
        id: 'coupon005',
        title: '年终大促券',
        description: '年终大促活动优惠券',
        amount: 80,
        condition: 300,
        expireDate: '2024-02-29',
        status: 'available',
        statusText: '可用',
        statusClass: 'available'
      }
    ],
    filteredCoupons: []
  },

  onLoad(options) {
    this.filterCoupons();
  },

  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentTab: index
    });
    this.filterCoupons();
  },

  filterCoupons() {
    const { currentTab, allCoupons } = this.data;
    if (currentTab === 0) {
      this.setData({ filteredCoupons: allCoupons });
      return;
    }
    const statusMap = ['all', 'available', 'used', 'expired'];
    const currentStatus = statusMap[currentTab];
    const filtered = allCoupons.filter(coupon => coupon.status === currentStatus);
    this.setData({ filteredCoupons: filtered });
  },

  useCoupon(e) {
    const couponId = e.currentTarget.dataset.couponId;
    const coupon = this.data.allCoupons.find(item => item.id === couponId);
    
    if (!coupon) {
      wx.showToast({
        title: '优惠券不存在',
        icon: 'none'
      });
      return;
    }

    if (coupon.status !== 'available') {
      wx.showToast({
        title: '优惠券不可用',
        icon: 'none'
      });
      return;
    }

    // 检查是否过期
    const now = new Date();
    const expireDate = new Date(coupon.expireDate);
    if (now > expireDate) {
      wx.showToast({
        title: '优惠券已过期',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '使用优惠券',
      content: `确定使用"${coupon.title}"吗？\n优惠金额：¥${coupon.amount}\n使用条件：满¥${coupon.condition}可用`,
      success: (res) => {
        if (res.confirm) {
          // 跳转到购物车页面使用优惠券
          wx.setStorageSync('selectedCoupon', coupon);
          wx.switchTab({
            url: '/pages/cart/cart',
            success: () => {
              wx.showToast({
                title: '已选择优惠券，请前往购物车结算',
                icon: 'success',
                duration: 2000
              });
            }
          });
        }
      }
    });
  },

  getMoreCoupons() {
    wx.showActionSheet({
      itemList: ['领取新人券', '领取满减券', '领取专享券', '查看活动券'],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.claimNewUserCoupon();
        } else if (res.tapIndex === 1) {
          this.claimDiscountCoupon();
        } else if (res.tapIndex === 2) {
          this.claimExclusiveCoupon();
        } else if (res.tapIndex === 3) {
          this.showActivityCoupons();
        }
      }
    });
  },

  claimNewUserCoupon() {
    // 检查是否已经领取过新人券
    const hasNewUserCoupon = this.data.allCoupons.some(coupon => 
      coupon.title.includes('新用户') && coupon.status === 'available'
    );

    if (hasNewUserCoupon) {
      wx.showToast({
        title: '您已领取过新人券',
        icon: 'none'
      });
      return;
    }

    const newCoupon = {
      id: 'coupon_new_' + Date.now(),
      title: '新用户专享券',
      description: '新用户首次购买专享优惠',
      amount: 30,
      condition: 100,
      expireDate: this.getExpireDate(30), // 30天后过期
      status: 'available',
      statusText: '可用',
      statusClass: 'available'
    };

    this.addCoupon(newCoupon, '新人券领取成功！');
  },

  claimDiscountCoupon() {
    const newCoupon = {
      id: 'coupon_discount_' + Date.now(),
      title: '满减优惠券',
      description: '全场通用满减优惠',
      amount: 20,
      condition: 120,
      expireDate: this.getExpireDate(15), // 15天后过期
      status: 'available',
      statusText: '可用',
      statusClass: 'available'
    };

    this.addCoupon(newCoupon, '满减券领取成功！');
  },

  claimExclusiveCoupon() {
    const newCoupon = {
      id: 'coupon_exclusive_' + Date.now(),
      title: 'VIP专享券',
      description: 'VIP会员专享优惠券',
      amount: 50,
      condition: 200,
      expireDate: this.getExpireDate(20), // 20天后过期
      status: 'available',
      statusText: '可用',
      statusClass: 'available'
    };

    this.addCoupon(newCoupon, 'VIP专享券领取成功！');
  },

  showActivityCoupons() {
    wx.showModal({
      title: '活动优惠券',
      content: '当前暂无活动优惠券\n请关注我们的最新活动',
      showCancel: false,
      confirmText: '我知道了'
    });
  },

  // 添加优惠券到列表
  addCoupon(coupon, message) {
    const allCoupons = [...this.data.allCoupons, coupon];
    this.setData({ allCoupons });
    this.filterCoupons();
    
    wx.showToast({
      title: message,
      icon: 'success',
      duration: 2000
    });
  },

  // 获取过期日期
  getExpireDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  }
});