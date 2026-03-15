// pages/payment/payment.js
Page({
  data: {
    paymentInfo: {
      orderId: '',
      amount: 0,
      desc: '',
      productName: '',
      productSpec: '',
      quantity: 1
    },
    selectedMethod: 'wechat',
    userBalance: 1000,
    availableCoupons: [],
    selectedCoupon: { id: '' }, // 初始化为空对象，避免undefined错误
    showCouponModal: false,
    finalAmount: 0
  },

  onLoad(options) {
    console.log('支付页面加载，参数:', options);
    this.loadPaymentInfo(options);
    this.loadAvailableCoupons();
  },

  onShow() {
    console.log('支付页面显示');
  },

  // 加载支付信息
  loadPaymentInfo(options) {
    const orderId = options.orderId;
    if (orderId) {
      // 从本地存储获取订单信息
      const orderDetail = wx.getStorageSync('orderDetail');
      if (orderDetail) {
        const paymentInfo = {
          orderId: orderDetail.id,
          amount: orderDetail.total,
          desc: `订单${orderDetail.id}支付`,
          productName: orderDetail.productName,
          productSpec: orderDetail.productSpec,
          quantity: orderDetail.quantity
        };
        
        this.setData({ 
          paymentInfo,
          finalAmount: paymentInfo.amount
        });
      } else {
        // 模拟订单信息
        const paymentInfo = {
          orderId: orderId,
          amount: 1980,
          desc: `订单${orderId}支付`,
          productName: '复合菌剂',
          productSpec: '标准装',
          quantity: 1
        };
        
        this.setData({ 
          paymentInfo,
          finalAmount: paymentInfo.amount
        });
      }
    }
  },

  // 加载可用优惠券
  loadAvailableCoupons() {
    const coupons = [
      {
        id: 'coupon1',
        title: '新用户专享券',
        description: '新用户专享优惠券',
        amount: 50,
        condition: 100,
        type: 'discount'
      },
      {
        id: 'coupon2',
        title: '满减优惠券',
        description: '满1000减100',
        amount: 100,
        condition: 1000,
        type: 'discount'
      }
    ];

    // 过滤可用优惠券
    const availableCoupons = coupons.filter(coupon => 
      this.data.paymentInfo.amount >= coupon.condition
    );

    this.setData({ availableCoupons });
  },

  // 选择支付方式
  selectMethod(e) {
    const method = e.currentTarget.dataset.method;
    this.setData({ selectedMethod: method });
    
    // 如果选择余额支付，检查余额是否足够
    if (method === 'balance') {
      if (this.data.userBalance < this.data.finalAmount) {
        wx.showToast({
          title: '余额不足',
          icon: 'none'
        });
        return;
      }
    }
    this.setData({ selectedMethod: method });
  },

  // 显示优惠券选择器
  showCouponSelector() {
    this.setData({ showCouponModal: true });
  },

  // 关闭优惠券选择器
  closeCouponModal() {
    this.setData({ showCouponModal: false });
  },

  // 选择优惠券
  selectCoupon(e) {
    const coupon = e.currentTarget.dataset.coupon;
    this.setData({ selectedCoupon: coupon });
  },

  // 确认优惠券选择
  confirmCoupon() {
    const { selectedCoupon, paymentInfo } = this.data;
    if (selectedCoupon) {
      const finalAmount = Math.max(0, paymentInfo.amount - selectedCoupon.amount);
      this.setData({ 
        finalAmount,
        showCouponModal: false
      });
    }
  },

  // 确认支付
  confirmPayment() {
    const { selectedMethod, finalAmount, paymentInfo } = this.data;
    
    if (!selectedMethod) {
      wx.showToast({
        title: '请选择支付方式',
        icon: 'none'
      });
      return;
    }

    wx.showLoading({
      title: '支付中...',
      mask: true
    });

    // 模拟支付过程
    setTimeout(() => {
      wx.hideLoading();
      
      // 根据支付方式显示不同结果
      if (selectedMethod === 'balance') {
        if (this.data.userBalance < finalAmount) {
          wx.showModal({
            title: '余额不足',
            content: '您的余额不足，请选择其他支付方式',
            showCancel: false
          });
          return;
        }
      }

      // 支付成功
      wx.showModal({
        title: '支付成功',
        content: `订单${paymentInfo.orderId}支付成功！`,
        showCancel: false,
        success: () => {
          // 更新订单状态
          this.updateOrderStatus();
          
          // 返回订单页面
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
    }, 2000);
  },

  // 更新订单状态
  updateOrderStatus() {
    try {
      const orderDetail = wx.getStorageSync('orderDetail');
      if (orderDetail) {
        orderDetail.status = 'pending_shipping';
        orderDetail.statusText = '待发货';
        orderDetail.statusClass = 'pending-shipping';
        orderDetail.payTime = new Date().toLocaleString();
        
        wx.setStorageSync('orderDetail', orderDetail);
      }
    } catch (error) {
      console.error('更新订单状态失败:', error);
    }
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡
  }
});