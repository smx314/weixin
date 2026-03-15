// pages/order-detail/order-detail.js
Page({
  data: {
    orderDetail: {}
  },

  onLoad(options) {
    console.log('订单详情页面加载');
    this.loadOrderDetail();
  },

  onShow() {
    console.log('订单详情页面显示');
  },

  // 加载订单详情
  loadOrderDetail() {
    try {
      const orderDetail = wx.getStorageSync('orderDetail');
      if (orderDetail) {
        // 确保orderDetail对象完整，添加默认值
        const completeOrderDetail = {
          ...orderDetail,
          address: {
            name: '张三',
            phone: '138****8888',
            fullAddress: '北京市朝阳区某某街道某某小区1号楼1单元101室'
          }
        };
        
        this.setData({ orderDetail: completeOrderDetail });
        console.log('加载订单详情成功:', completeOrderDetail);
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

  // 获取状态图标
  getStatusIcon(status) {
    const iconMap = {
      'pending_payment': '💰',
      'pending_shipping': '📦',
      'pending_receipt': '🚚',
      'refund': '🔄',
      'completed': '✅'
    };
    return iconMap[status] || '📋';
  },

  // 获取状态描述
  getStatusDesc(status) {
    const descMap = {
      'pending_payment': '请尽快完成支付',
      'pending_shipping': '商家正在准备发货',
      'pending_receipt': '商品正在配送中',
      'refund': '退款申请处理中',
      'completed': '订单已完成'
    };
    return descMap[status] || '订单处理中';
  },

  // 复制订单号
  copyOrderId() {
    wx.setClipboardData({
      data: this.data.orderDetail.id,
      success: () => {
        wx.showToast({
          title: '订单号已复制',
          icon: 'success'
        });
      }
    });
  },

  // 去支付
  goToPayment() {
    wx.navigateTo({
      url: `/pages/payment/payment?orderId=${this.data.orderDetail.id}`
    });
  },

  // 确认收货
  confirmReceipt() {
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品吗？',
      success: (res) => {
        if (res.confirm) {
          // 更新订单状态
          const orderDetail = { ...this.data.orderDetail };
          orderDetail.status = 'completed';
          orderDetail.statusText = '已完成';
          orderDetail.statusClass = 'completed';
          orderDetail.completeTime = new Date().toLocaleString();
          
          this.setData({ orderDetail });
          
          wx.showToast({
            title: '确认收货成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 申请退款
  applyRefund() {
    // 跳转到退款申请页面
    wx.navigateTo({
      url: '/pages/refund/refund',
      success: () => {
        console.log('跳转到退款申请页面成功');
      },
      fail: (error) => {
        console.error('跳转到退款申请页面失败:', error);
        // 如果跳转失败，显示原来的弹窗
        this.showRefundModal();
      }
    });
  },

  // 显示退款申请弹窗（备用方案）
  showRefundModal() {
    wx.showActionSheet({
      itemList: ['商品质量问题', '商品与描述不符', '收到商品损坏', '其他原因'],
      success: (res) => {
        const reasons = ['商品质量问题', '商品与描述不符', '收到商品损坏', '其他原因'];
        const reason = reasons[res.tapIndex];
        
        wx.showModal({
          title: '申请退款',
          content: `退款原因：${reason}\n确认申请退款吗？`,
          success: (modalRes) => {
            if (modalRes.confirm) {
              // 更新订单状态
              const orderDetail = { ...this.data.orderDetail };
              orderDetail.status = 'refund';
              orderDetail.statusText = '退款中';
              orderDetail.statusClass = 'refund';
              orderDetail.refundReason = reason;
              
              this.setData({ orderDetail });
              
              wx.showToast({
                title: '退款申请已提交',
                icon: 'success'
              });
            }
          }
        });
      }
    });
  },

  // 再次购买
  buyAgain() {
    wx.navigateTo({
      url: `/pages/product/product?name=${encodeURIComponent(this.data.orderDetail.productName)}`
    });
  }
});
