// pages/refund/refund.js
Page({
  data: {
    orderDetail: {},
    selectedReason: '', // 显示的退款原因文本
    selectedReasonValue: '', // 退款原因值
    refundQuantity: 1, // 退款份数
    maxRefundQuantity: 3, // 最大退款份数
    refundAmount: 0, // 退款金额
    description: '', // 退款说明
    showReasonModal: false, // 是否显示退款原因弹窗
    canSubmit: false, // 是否可以提交
    refundReasons: [
      { value: 'quality_issue', label: '商品质量问题' },
      { value: 'description_mismatch', label: '商品与描述不符' },
      { value: 'damaged_received', label: '收到商品损坏' },
      { value: 'wrong_item', label: '收到商品与订单不符' },
      { value: 'size_issue', label: '尺寸不合适' },
      { value: 'color_issue', label: '颜色不喜欢' },
      { value: 'delivery_issue', label: '配送问题' },
      { value: 'other', label: '其他原因' }
    ]
  },

  onLoad(options) {
    console.log('退款页面加载，参数:', options);
    this.loadOrderDetail();
  },

  onShow() {
    console.log('退款页面显示');
  },

  // 加载订单详情
  loadOrderDetail() {
    try {
      // 模拟数据，实际应从服务器获取
      const orderDetail = {
        id: 'ORD' + Date.now(),
        productName: '【达人专享】爆款比萨6选1/3次DY',
        productImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
        price: 59,
        total: 59,
        createTime: '2023-06-15 14:30:22'
      };

      this.setData({
        orderDetail,
        refundAmount: orderDetail.total,
        maxRefundQuantity: 3 // 从订单中获取最大可退款份数
      });

      console.log('加载订单详情成功:', orderDetail);
    } catch (error) {
      console.error('加载订单详情失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 返回上一页
  navigateBack() {
    wx.navigateBack();
  },

  // 打开退款原因选择弹窗
  openReasonSelector() {
    this.setData({
      showReasonModal: true
    });
  },

  // 关闭退款原因选择弹窗
  closeReasonModal() {
    this.setData({
      showReasonModal: false
    });
  },

  // 选择退款原因
  selectReason(e) {
    const reasonValue = e.currentTarget.dataset.reason;
    const reasonLabel = e.currentTarget.dataset.label;

    this.setData({
      selectedReason: reasonLabel,
      selectedReasonValue: reasonValue,
      showReasonModal: false
    });

    this.checkCanSubmit();
  },

  // 减少退款份数
  decreaseQuantity() {
    if (this.data.refundQuantity > 1) {
      const newQuantity = this.data.refundQuantity - 1;
      this.setData({
        refundQuantity: newQuantity,
        refundAmount: newQuantity * this.data.orderDetail.price
      });
    }
  },

  // 增加退款份数
  increaseQuantity() {
    if (this.data.refundQuantity < this.data.maxRefundQuantity) {
      const newQuantity = this.data.refundQuantity + 1;
      this.setData({
        refundQuantity: newQuantity,
        refundAmount: newQuantity * this.data.orderDetail.price
      });
    }
  },

  // 赠送好友
  giftToFriend() {
    wx.showToast({
      title: '赠送好友功能暂未开放',
      icon: 'none'
    });
  },

  // 查看金额计算
  showAmountCalculation() {
    wx.showModal({
      title: '金额计算',
      content: `单价: ¥${this.data.orderDetail.price}\n数量: ${this.data.refundQuantity}\n总计: ¥${this.data.refundAmount}`,
      showCancel: false
    });
  },

  // 退款说明输入
  onDescriptionInput(e) {
    this.setData({
      description: e.detail.value
    });
    this.checkCanSubmit();
  },

  // 检查是否可以提交
  checkCanSubmit() {
    const { selectedReason, description } = this.data;
    const canSubmit = !!selectedReason && description.trim().length > 0;
    this.setData({
      canSubmit
    });
  },

  // 提交退款申请
  submitRefund() {
    if (!this.data.canSubmit) {
      wx.showToast({
        title: '请完善必填信息',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '确认提交',
      content: '申请退款后不可取消，钱款预期1-3个自然日到账',
      success: (res) => {
        if (res.confirm) {
          this.processRefundApplication();
        }
      }
    });
  },

  // 处理退款申请
  processRefundApplication() {
    wx.showLoading({
      title: '提交中...',
      mask: true
    });

    // 模拟提交过程
    setTimeout(() => {
      wx.hideLoading();

      // 构建退款申请数据
      const refundApplication = {
        id: 'RF' + Date.now(),
        orderId: this.data.orderDetail.id,
        reason: this.data.selectedReasonValue,
        reasonText: this.data.selectedReason,
        quantity: this.data.refundQuantity,
        amount: this.data.refundAmount,
        description: this.data.description,
        status: 'pending',
        statusText: '审核中',
        createTime: new Date().toLocaleString(),
        orderDetail: this.data.orderDetail
      };

      // 模拟提交成功
      wx.showToast({
        title: '退款申请提交成功',
        icon: 'success'
      });

      // 存储退款申请数据
      try {
        let refundList = wx.getStorageSync('refundList') || [];
        refundList.unshift(refundApplication);
        wx.setStorageSync('refundList', refundList);
      } catch (error) {
        console.error('存储退款申请失败:', error);
      }

      // 跳转到退款列表页
      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/refund-list/refund-list'
        });
      }, 1500);
    }, 2000);
  },

  onLoad(options) {
    console.log('退款页面加载，参数:', options);
    this.loadOrderDetail();
  },

  onShow() {
    console.log('退款页面显示');
  },

  // 加载订单详情
  loadOrderDetail() {
    try {
      const orderDetail = wx.getStorageSync('orderDetail');
      if (orderDetail) {
        this.setData({ 
          orderDetail,
          refundAmount: orderDetail.total
        });
        console.log('加载订单详情成功:', orderDetail);
      } else {
        wx.showToast({
          title: '订单信息不存在',
          icon: 'none'
        });
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    } catch (error) {
      console.error('加载订单详情失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 选择退款类型
  selectRefundType(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({ refundType: type });
    this.checkCanSubmit();
  },

  // 选择退款原因
  selectReason(e) {
    const reason = e.currentTarget.dataset.reason;
    this.setData({ selectedReason: reason });
    this.checkCanSubmit();
  },

  // 问题描述输入
  onDescriptionInput(e) {
    this.setData({ description: e.detail.value });
    this.checkCanSubmit();
  },

  // 选择图片
  chooseImage() {
    const that = this;
    wx.chooseImage({
      count: 3 - that.data.uploadedImages.length,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        console.log('选择图片成功:', res);
        const newImages = that.data.uploadedImages.concat(res.tempFilePaths);
        that.setData({ uploadedImages: newImages });
      },
      fail: (error) => {
        console.error('选择图片失败:', error);
        wx.showToast({
          title: '选择图片失败',
          icon: 'none'
        });
      }
    });
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.uploadedImages;
    images.splice(index, 1);
    this.setData({ uploadedImages: images });
  },

  // 联系电话输入
  onPhoneInput(e) {
    this.setData({ contactPhone: e.detail.value });
    this.checkCanSubmit();
  },

  // 微信号输入
  onWechatInput(e) {
    this.setData({ contactWechat: e.detail.value });
  },

  // 检查是否可以提交
  checkCanSubmit() {
    const { refundType, selectedReason, description, contactPhone } = this.data;
    const canSubmit = refundType && selectedReason && description.trim() && contactPhone.trim();
    this.setData({ canSubmit });
  },

  // 提交退款申请
  submitRefund() {
    const { 
      orderDetail, 
      refundType, 
      selectedReason, 
      refundAmount, 
      description, 
      uploadedImages, 
      contactPhone, 
      contactWechat 
    } = this.data;

    if (!this.data.canSubmit) {
      wx.showToast({
        title: '请完善必填信息',
        icon: 'none'
      });
      return;
    }

    // 验证手机号
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(contactPhone)) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      });
      return;
    }

    wx.showModal({
      title: '确认提交',
      content: '确认提交退款申请吗？',
      success: (res) => {
        if (res.confirm) {
          this.processRefundApplication();
        }
      }
    });
  },

  // 处理退款申请
  processRefundApplication() {
    wx.showLoading({
      title: '提交中...',
      mask: true
    });

    // 模拟提交过程
    setTimeout(() => {
      wx.hideLoading();

      // 构建退款申请数据
      const refundApplication = {
        id: 'RF' + Date.now(),
        orderId: this.data.orderDetail.id,
        refundType: this.data.refundType,
        reason: this.data.selectedReason,
        reasonText: this.getReasonText(this.data.selectedReason),
        amount: this.data.refundAmount,
        description: this.data.description,
        images: this.data.uploadedImages,
        contactPhone: this.data.contactPhone,
        contactWechat: this.data.contactWechat,
        status: 'pending',
        statusText: '审核中',
        createTime: new Date().toLocaleString(),
        orderDetail: this.data.orderDetail
      };

      // 保存退款申请到本地存储
      try {
        const existingRefunds = wx.getStorageSync('refundApplications') || [];
        existingRefunds.push(refundApplication);
        wx.setStorageSync('refundApplications', existingRefunds);

        // 更新订单状态
        this.updateOrderStatus();

        wx.showModal({
          title: '提交成功',
          content: `退款申请已提交，申请号：${refundApplication.id}\n我们将在1-3个工作日内处理您的申请。`,
          showCancel: false,
          success: () => {
            // 返回订单详情页面
            wx.navigateBack({
              success: () => {
                // 通知订单页面刷新
                const pages = getCurrentPages();
                const orderPage = pages.find(page => page.route === 'pages/order/order');
                if (orderPage) {
                  orderPage.refreshOrders();
                }
              }
            });
          }
        });
      } catch (error) {
        console.error('保存退款申请失败:', error);
        wx.showToast({
          title: '提交失败，请重试',
          icon: 'none'
        });
      }
    }, 2000);
  },

  // 获取原因文本
  getReasonText(reason) {
    const reasonMap = {
      'quality_issue': '商品质量问题',
      'description_mismatch': '商品与描述不符',
      'damaged_received': '收到商品损坏',
      'wrong_item': '收到商品与订单不符',
      'size_issue': '尺寸不合适',
      'color_issue': '颜色不喜欢',
      'delivery_issue': '配送问题',
      'other': '其他原因'
    };
    return reasonMap[reason] || '未知原因';
  },

  // 更新订单状态
  updateOrderStatus() {
    try {
      const orderDetail = wx.getStorageSync('orderDetail');
      if (orderDetail) {
        orderDetail.status = 'refund';
        orderDetail.statusText = '退款中';
        orderDetail.statusClass = 'refund';
        orderDetail.refundReason = this.getReasonText(this.data.selectedReason);
        orderDetail.refundTime = new Date().toLocaleString();
        
        wx.setStorageSync('orderDetail', orderDetail);
      }
    } catch (error) {
      console.error('更新订单状态失败:', error);
    }
  }
});








