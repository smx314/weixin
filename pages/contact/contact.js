// pages/contact/contact.js
Page({
  data: {
    // 联系信息
    contactInfo: {
      phone: '400-888-8888',
      wechat: 'junjiexinwu_kefu',
      email: 'support@songshi.com',
      address: '北京市朝阳区科技园区',
      workTime: '7×24小时',
      website: 'https://www.songshi.com'
    },
    
    // FAQ列表
    faqList: [
      {
        q: '如何查询订单状态？',
        a: '您可以在"我的"-"我的订单"中查看订单的实时状态，包括待付款、待发货、待收货、已完成等状态。如有疑问，请联系客服。',
        helpful: null
      },
      {
        q: '商品质量有问题怎么办？',
        a: '如果收到的商品存在质量问题，请在收货后7天内联系客服，提供订单号和问题照片，我们将为您提供退换货服务。',
        helpful: null
      },
      {
        q: '支持哪些支付方式？',
        a: '目前支持微信支付、支付宝支付等多种支付方式，支付过程安全可靠，请放心使用。',
        helpful: null
      },
      {
        q: '如何申请退款？',
        a: '在订单详情页面点击"申请退款"，填写退款原因并提交。我们会在1-3个工作日内处理您的退款申请。',
        helpful: null
      },
      {
        q: '配送时间是多久？',
        a: '一般情况下，订单确认后1-2个工作日内发货，配送时间根据地区不同为2-7个工作日。偏远地区可能需要更长时间。',
        helpful: null
      },
      {
        q: '如何修改收货地址？',
        a: '在订单未发货前，您可以在订单详情页面修改收货地址。订单已发货后，请联系客服协助处理。',
        helpful: null
      }
    ],
    
    // 反馈相关
    selectedFeedbackType: '',
    feedbackContent: '',
    
    // 状态
    openedFaqIndex: -1,
    isOnline: true,
    loading: false
  },

  /**
   * 页面加载
   */
  onLoad(options) {
    this.initPage();
  },

  /**
   * 页面显示
   */
  onShow() {
    this.checkOnlineStatus();
  },

  /**
   * 初始化页面
   */
  initPage() {
    wx.showLoading({
      title: '加载中...'
    });
    
    setTimeout(() => {
      wx.hideLoading();
      this.setData({
        loading: false
      });
    }, 1000);
  },

  /**
   * 检查在线状态
   */
  checkOnlineStatus() {
    // 模拟检查在线状态
    this.setData({
      isOnline: true
    });
  },

  /**
   * 拨打电话
   */
  makePhoneCall() {
    const phoneNumbers = [
      { name: '客服热线', number: this.data.contactInfo.phone },
      { name: '技术支持', number: '400-888-8889' },
      { name: '投诉建议', number: '400-888-8890' }
    ];

    wx.showActionSheet({
      itemList: phoneNumbers.map(item => `${item.name}: ${item.number}`),
      success: (res) => {
        const selectedPhone = phoneNumbers[res.tapIndex];
        wx.makePhoneCall({
          phoneNumber: selectedPhone.number,
          fail: (err) => {
            console.error("拨打电话失败", err);
            wx.showToast({
              title: '拨打失败',
              icon: 'none'
            });
          }
        });
      }
    });
  },

  /**
   * 复制微信号
   */
  copyWeChat() {
    wx.setClipboardData({
      data: this.data.contactInfo.wechat,
      success: () => {
        wx.showToast({
          title: '微信号已复制',
          icon: 'success'
        });
      },
      fail: () => {
        wx.showToast({
          title: '复制失败',
          icon: 'none'
        });
      }
    });
  },

  /**
   * 发送邮件
   */
  sendEmail() {
    const emailTypes = [
      { name: '技术支持', email: 'support@songshi.com' },
      { name: '商务合作', email: 'business@songshi.com' },
      { name: '投诉建议', email: 'feedback@songshi.com' }
    ];

    wx.showActionSheet({
      itemList: emailTypes.map(item => `${item.name}: ${item.email}`),
      success: (res) => {
        const selectedEmail = emailTypes[res.tapIndex];
        wx.setClipboardData({
          data: selectedEmail.email,
          success: () => {
            wx.showToast({
              title: '邮箱地址已复制',
              icon: 'success'
            });
          }
        });
      }
    });
  },

  /**
   * 查看位置
   */
  viewLocation() {
    wx.showActionSheet({
      itemList: ['打开地图导航', '复制地址'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 打开地图
          wx.openLocation({
            latitude: 39.9042,
            longitude: 116.4074,
            name: '松石科技',
            address: this.data.contactInfo.address,
            fail: () => {
              wx.showToast({
                title: '打开地图失败',
                icon: 'none'
              });
            }
          });
        } else if (res.tapIndex === 1) {
          // 复制地址
          wx.setClipboardData({
            data: this.data.contactInfo.address,
            success: () => {
              wx.showToast({
                title: '地址已复制',
                icon: 'success'
              });
            }
          });
        }
      }
    });
  },

  /**
   * 打开在线客服
   */
  openOnlineChat() {
    // 这里可以集成第三方客服系统
    wx.showToast({
      title: '正在连接客服...',
      icon: 'loading',
      duration: 2000
    });
    
    setTimeout(() => {
      wx.showToast({
        title: '客服已连接',
        icon: 'success'
      });
    }, 2000);
  },

  /**
   * 展开/折叠FAQ
   */
  toggleFaq(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      openedFaqIndex: this.data.openedFaqIndex === index ? -1 : index
    });
  },

  /**
   * 标记FAQ是否有帮助
   */
  markHelpful(e) {
    const { index, helpful } = e.currentTarget.dataset;
    const faqList = this.data.faqList;
    faqList[index].helpful = helpful === 'true';
    
    this.setData({
      faqList
    });

    wx.showToast({
      title: helpful === 'true' ? '感谢您的反馈' : '我们会持续改进',
      icon: 'success'
    });
  },

  /**
   * 联系技术支持
   */
  contactSupport() {
    wx.showActionSheet({
      itemList: ['在线客服', '电话咨询', '邮件支持', '微信客服'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.openOnlineChat();
            break;
          case 1:
            this.makePhoneCall();
            break;
          case 2:
            this.sendEmail();
            break;
          case 3:
            this.copyWeChat();
            break;
        }
      }
    });
  },

  /**
   * 选择反馈类型
   */
  selectFeedbackType(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      selectedFeedbackType: type
    });
  },

  /**
   * 反馈内容输入
   */
  onFeedbackInput(e) {
    this.setData({
      feedbackContent: e.detail.value
    });
  },

  /**
   * 提交反馈
   */
  submitFeedback() {
    if (!this.data.selectedFeedbackType) {
      wx.showToast({
        title: '请选择反馈类型',
        icon: 'none'
      });
      return;
    }

    if (!this.data.feedbackContent.trim()) {
      wx.showToast({
        title: '请填写反馈内容',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '提交中...'
    });

    // 模拟提交反馈
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({
        title: '反馈提交成功',
        icon: 'success'
      });

      // 重置表单
      this.setData({
        selectedFeedbackType: '',
        feedbackContent: ''
      });
    }, 1500);
  },

  /**
   * 分享给好友
   */
  onShareAppMessage() {
    return {
      title: '松石科技 - 专业技术服务',
      path: '/pages/contact/contact',
      imageUrl: '/assets/share-contact.png'
    };
  },

  /**
   * 分享到朋友圈
   */
  onShareTimeline() {
    return {
      title: '松石科技 - 联系我们',
      imageUrl: '/assets/share-contact.png'
    };
  },

  /**
   * 页面隐藏
   */
  onHide() {
    // 页面隐藏时的处理
  },

  /**
   * 页面卸载
   */
  onUnload() {
    // 页面卸载时的处理
  }
});