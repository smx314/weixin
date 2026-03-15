// mine.js
Page({
  data: {
    userInfo: {
      avatarUrl: '/assets/contact_avatar.png',
      nickName: '微信用户',
      level: 'VIP会员',
      levelBadge: 'LV5',
      userId: '123456789',
      isVip: true
    },
    userStats: {
      orderCount: 12,
      couponCount: 5,
      balance: 1280,
      points: 2580
    },
    orderCounts: {
      unpaid: 2,
      unshipped: 1,
      shipped: 3
    },
    privileges: [
      { id: 1, icon: '🎁', name: '专属礼品' },
      { id: 2, icon: '🚚', name: '免费配送' },
      { id: 3, icon: '⚡', name: '优先发货' },
      { id: 4, icon: '💎', name: '专属客服' },
      { id: 5, icon: '🎯', name: '专享折扣' }
    ],
    loading: false
  },

  onLoad(options) {
    console.log('用户中心页面加载');
    this.initPage();
  },

  onShow() {
    console.log('用户中心页面显示');
    this.refreshUserData();
  },

  // 初始化页面
  initPage() {
    this.setData({ loading: true });
    
    // 模拟加载用户数据
    setTimeout(() => {
      this.loadUserInfo();
      this.loadUserStats();
      this.loadOrderCounts();
      this.setData({ loading: false });
    }, 500);
  },

  // 刷新用户数据
  refreshUserData() {
    this.loadUserStats();
    this.loadOrderCounts();
  },

  // 加载用户信息
  loadUserInfo() {
    // 尝试从微信获取用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        'userInfo.avatarUrl': userInfo.avatarUrl || '/assets/contact_avatar.png',
        'userInfo.nickName': userInfo.nickName || '微信用户'
      });
    }
  },

  // 加载用户统计数据
  loadUserStats() {
    // 模拟从服务器获取用户统计数据
    const mockStats = {
      orderCount: Math.floor(Math.random() * 50) + 10,
      couponCount: Math.floor(Math.random() * 20) + 1,
      balance: Math.floor(Math.random() * 5000) + 500,
      points: Math.floor(Math.random() * 10000) + 1000
    };
    
    this.setData({ userStats: mockStats });
  },

  // 加载订单数量统计
  loadOrderCounts() {
    // 模拟从服务器获取订单数量
    const mockCounts = {
      unpaid: Math.floor(Math.random() * 5),
      unshipped: Math.floor(Math.random() * 3),
      shipped: Math.floor(Math.random() * 8)
    };
    
    this.setData({ orderCounts: mockCounts });
  },

  // 编辑个人资料
  editProfile() {
    wx.showActionSheet({
      itemList: ['更换头像', '修改昵称', '查看个人信息'],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.changeAvatar();
        } else if (res.tapIndex === 1) {
          this.changeNickname();
        } else if (res.tapIndex === 2) {
          this.showUserInfo();
        }
      }
    });
  },

  // 显示用户详细信息
  showUserInfo() {
    const { userInfo, userStats } = this.data;
    wx.showModal({
      title: '个人信息',
      content: `用户ID: ${userInfo.userId}\n昵称: ${userInfo.nickName}\n等级: ${userInfo.level}\n余额: ¥${userStats.balance}\n积分: ${userStats.points}`,
      showCancel: false,
      confirmText: '确定'
    });
  },

  // 更换头像
  changeAvatar() {
    wx.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePath = res.tempFilePaths[0];
        this.setData({
          'userInfo.avatarUrl': tempFilePath
        });
        
        // 这里可以上传到服务器
        wx.showToast({
          title: '头像更新成功',
          icon: 'success'
        });
      }
    });
  },

  // 修改昵称
  changeNickname() {
    wx.showModal({
      title: '修改昵称',
      editable: true,
      placeholderText: '请输入新昵称',
      success: (res) => {
        if (res.confirm && res.content) {
          this.setData({
            'userInfo.nickName': res.content
          });
          
          wx.showToast({
            title: '昵称更新成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 显示二维码
  showQRCode() {
    wx.showModal({
      title: '个人二维码',
      content: '功能开发中，敬请期待',
      showCancel: false
    });
  },

  // 跳转到设置页面
  goToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    });
  },

  // 跳转到订单页面
  goToOrders(e) {
    const tab = e?.currentTarget?.dataset?.tab || 0;
    wx.switchTab({
      url: '/pages/orders/orders'
    });
    
    // 保存要显示的tab到本地存储
    wx.setStorageSync('orderTab', tab);
  },

  // 跳转到全部订单
  goToAllOrders() {
    wx.switchTab({
      url: '/pages/orders/orders'
    });
  },

  // 跳转到优惠券页面
  goToCoupons() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 我的钱包
  goToWallet() {
    const { userStats } = this.data;
    wx.showActionSheet({
      itemList: ['查看余额', '充值', '提现', '交易记录'],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.showBalance();
        } else if (res.tapIndex === 1) {
          this.recharge();
        } else if (res.tapIndex === 2) {
          this.withdraw();
        } else if (res.tapIndex === 3) {
          this.showTransactionHistory();
        }
      }
    });
  },

  // 显示余额
  showBalance() {
    const { userStats } = this.data;
    wx.showModal({
      title: '账户余额',
      content: `当前余额: ¥${userStats.balance.toFixed(2)}`,
      showCancel: false,
      confirmText: '确定'
    });
  },

  // 充值
  recharge() {
    wx.showActionSheet({
      itemList: ['充值 ¥50', '充值 ¥100', '充值 ¥200', '充值 ¥500'],
      success: (res) => {
        const amounts = [50, 100, 200, 500];
        const amount = amounts[res.tapIndex];
        
        wx.showModal({
          title: '确认充值',
          content: `确认充值 ¥${amount} 吗？`,
          success: (modalRes) => {
            if (modalRes.confirm) {
              this.processRecharge(amount);
            }
          }
        });
      }
    });
  },

  // 处理充值
  processRecharge(amount) {
    wx.showLoading({ title: '充值中...' });
    
    // 模拟充值过程
    setTimeout(() => {
      const newBalance = this.data.userStats.balance + amount;
      this.setData({
        'userStats.balance': newBalance
      });
      
      wx.hideLoading();
      wx.showToast({
        title: `充值成功！余额: ¥${newBalance}`,
        icon: 'success',
        duration: 2000
      });
    }, 1500);
  },

  // 提现
  withdraw() {
    const { userStats } = this.data;
    if (userStats.balance < 10) {
      wx.showToast({
        title: '余额不足，最低提现金额为¥10',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '提现',
      content: `当前余额: ¥${userStats.balance}\n请输入提现金额`,
      editable: true,
      placeholderText: '请输入金额',
      success: (res) => {
        if (res.confirm && res.content) {
          const amount = parseFloat(res.content);
          if (amount > 0 && amount <= userStats.balance) {
            this.processWithdraw(amount);
          } else {
            wx.showToast({
              title: '提现金额无效',
              icon: 'none'
            });
          }
        }
      }
    });
  },

  // 处理提现
  processWithdraw(amount) {
    wx.showLoading({ title: '提现中...' });
    
    // 模拟提现过程
    setTimeout(() => {
      const newBalance = this.data.userStats.balance - amount;
      this.setData({
        'userStats.balance': newBalance
      });
      
      wx.hideLoading();
      wx.showToast({
        title: `提现成功！余额: ¥${newBalance}`,
        icon: 'success',
        duration: 2000
      });
    }, 1500);
  },

  // 显示交易记录
  showTransactionHistory() {
    wx.showToast({
      title: '交易记录功能开发中',
      icon: 'none'
    });
  },

  // 我的积分
  goToPoints() {
    const { userStats } = this.data;
    wx.showActionSheet({
      itemList: ['查看积分', '积分兑换', '积分记录', '积分规则'],
      success: (res) => {
        if (res.tapIndex === 0) {
          this.showPoints();
        } else if (res.tapIndex === 1) {
          this.exchangePoints();
        } else if (res.tapIndex === 2) {
          this.showPointsHistory();
        } else if (res.tapIndex === 3) {
          this.showPointsRules();
        }
      }
    });
  },

  // 显示积分
  showPoints() {
    const { userStats } = this.data;
    wx.showModal({
      title: '我的积分',
      content: `当前积分: ${userStats.points}分\n可兑换优惠券或商品`,
      showCancel: false,
      confirmText: '确定'
    });
  },

  // 积分兑换
  exchangePoints() {
    const { userStats } = this.data;
    wx.showActionSheet({
      itemList: ['兑换5元优惠券 (500积分)', '兑换10元优惠券 (1000积分)', '兑换20元优惠券 (2000积分)'],
      success: (res) => {
        const exchanges = [
          { points: 500, coupon: 5 },
          { points: 1000, coupon: 10 },
          { points: 2000, coupon: 20 }
        ];
        
        const exchange = exchanges[res.tapIndex];
        
        if (userStats.points < exchange.points) {
          wx.showToast({
            title: '积分不足',
            icon: 'none'
          });
          return;
        }

        wx.showModal({
          title: '确认兑换',
          content: `确认用${exchange.points}积分兑换${exchange.coupon}元优惠券吗？`,
          success: (modalRes) => {
            if (modalRes.confirm) {
              this.processPointsExchange(exchange);
            }
          }
        });
      }
    });
  },

  // 处理积分兑换
  processPointsExchange(exchange) {
    wx.showLoading({ title: '兑换中...' });
    
    // 模拟兑换过程
    setTimeout(() => {
      const newPoints = this.data.userStats.points - exchange.points;
      const newCouponCount = this.data.userStats.couponCount + 1;
      
      this.setData({
        'userStats.points': newPoints,
        'userStats.couponCount': newCouponCount
      });
      
      wx.hideLoading();
      wx.showToast({
        title: `兑换成功！获得${exchange.coupon}元优惠券`,
        icon: 'success',
        duration: 2000
      });
    }, 1500);
  },

  // 显示积分记录
  showPointsHistory() {
    wx.showToast({
      title: '积分记录功能开发中',
      icon: 'none'
    });
  },

  // 显示积分规则
  showPointsRules() {
    wx.showModal({
      title: '积分规则',
      content: '1. 每消费1元获得1积分\n2. 每日签到获得10积分\n3. 分享商品获得5积分\n4. 积分可兑换优惠券\n5. 积分永久有效',
      showCancel: false,
      confirmText: '我知道了'
    });
  },

  // 跳转到收货地址
  goToAddress() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 跳转到收藏页面
  goToFavorites() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 跳转到浏览历史
  goToHistory() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 邀请好友
  goToInvite() {
    wx.showModal({
      title: '邀请好友',
      content: '邀请好友注册可获得积分奖励',
      confirmText: '立即邀请',
      success: (res) => {
        if (res.confirm) {
          wx.showShareMenu({
            withShareTicket: true
          });
        }
      }
    });
  },

  // 帮助中心
  goToHelp() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 联系客服
  contactService() {
    wx.switchTab({
      url: '/pages/contact/contact'
    });
  },

  // 意见反馈
  goToFeedback() {
    wx.showModal({
      title: '意见反馈',
      content: '感谢您的宝贵意见，我们会认真对待每一条反馈',
      showCancel: false
    });
  },

  // 关于我们
  goToAbout() {
    wx.navigateTo({
      url: '/pages/about/about'
    });
  },

  // 分享给好友
  onShareAppMessage() {
    return {
      title: '发现一个超棒的购物小程序',
      path: '/pages/index/index',
      imageUrl: '/assets/share_image.png'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '科技购物小程序',
      query: 'from=timeline',
      imageUrl: '/assets/share_image.png'
    };
  },

  // 页面隐藏
  onHide() {
    console.log('用户中心页面隐藏');
  },

  // 页面卸载
  onUnload() {
    console.log('用户中心页面卸载');
  }
});