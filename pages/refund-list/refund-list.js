// pages/refund-list/refund-list.js
Page({
  data: {
    currentTab: 0,
    allRefunds: [],
    filteredRefunds: []
  },

  onLoad(options) {
    console.log('退款列表页面加载');
    this.loadRefundList();
  },

  onShow() {
    console.log('退款列表页面显示');
    this.loadRefundList();
  },

  onPullDownRefresh() {
    console.log('下拉刷新退款列表');
    this.loadRefundList();
    wx.stopPullDownRefresh();
  },

  // 加载退款列表
  loadRefundList() {
    try {
      const refunds = wx.getStorageSync('refundApplications') || [];
      this.setData({ allRefunds: refunds });
      this.filterRefunds();
      console.log('加载退款列表成功，共', refunds.length, '条记录');
    } catch (error) {
      console.error('加载退款列表失败:', error);
      wx.showToast({
        title: '加载失败',
        icon: 'none'
      });
    }
  },

  // 切换标签页
  switchTab(e) {
    const tab = parseInt(e.currentTarget.dataset.tab);
    this.setData({ currentTab: tab });
    this.filterRefunds();
  },

  // 筛选退款记录
  filterRefunds() {
    const { currentTab, allRefunds } = this.data;
    let filtered = [];

    switch (currentTab) {
      case 0: // 全部
        filtered = allRefunds;
        break;
      case 1: // 审核中
        filtered = allRefunds.filter(item => item.status === 'pending');
        break;
      case 2: // 已通过
        filtered = allRefunds.filter(item => item.status === 'approved');
        break;
      case 3: // 已拒绝
        filtered = allRefunds.filter(item => item.status === 'rejected');
        break;
    }

    // 按时间倒序排列
    filtered.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
    
    this.setData({ filteredRefunds: filtered });
  },

  // 查看退款详情
  viewRefundDetail(e) {
    const refund = e.currentTarget.dataset.refund;
    if (refund) {
      // 保存退款详情到本地存储
      wx.setStorageSync('refundDetail', refund);
      
      // 显示退款详情弹窗
      this.showRefundDetailModal(refund);
    }
  },

  // 显示退款详情弹窗
  showRefundDetailModal(refund) {
    const statusText = {
      'pending': '审核中',
      'approved': '已通过',
      'rejected': '已拒绝'
    };

    const detailContent = `
申请号：${refund.id}
订单号：${refund.orderId}
申请时间：${refund.createTime}
退款类型：${refund.refundType === 'refund' ? '仅退款' : '退款退货'}
退款金额：¥${refund.amount}
退款原因：${refund.reasonText}
申请状态：${statusText[refund.status]}
问题描述：${refund.description}
联系电话：${refund.contactPhone}
${refund.contactWechat ? `微信号：${refund.contactWechat}` : ''}
    `.trim();

    wx.showModal({
      title: '退款详情',
      content: detailContent,
      showCancel: false,
      confirmText: '确定'
    });
  },

  // 取消退款申请
  cancelRefund(e) {
    const refund = e.currentTarget.dataset.refund;
    
    wx.showModal({
      title: '确认取消',
      content: '确认取消此退款申请吗？',
      success: (res) => {
        if (res.confirm) {
          this.processCancelRefund(refund);
        }
      }
    });
  },

  // 处理取消退款申请
  processCancelRefund(refund) {
    wx.showLoading({
      title: '处理中...',
      mask: true
    });

    setTimeout(() => {
      wx.hideLoading();

      try {
        // 从退款列表中移除
        const allRefunds = this.data.allRefunds.filter(item => item.id !== refund.id);
        wx.setStorageSync('refundApplications', allRefunds);

        // 恢复订单状态
        this.restoreOrderStatus(refund.orderId);

        this.setData({ allRefunds });
        this.filterRefunds();

        wx.showToast({
          title: '取消成功',
          icon: 'success'
        });
      } catch (error) {
        console.error('取消退款申请失败:', error);
        wx.showToast({
          title: '取消失败',
          icon: 'none'
        });
      }
    }, 1000);
  },

  // 恢复订单状态
  restoreOrderStatus(orderId) {
    try {
      const orderDetail = wx.getStorageSync('orderDetail');
      if (orderDetail && orderDetail.id === orderId) {
        // 根据订单的原始状态恢复
        if (orderDetail.payTime) {
          orderDetail.status = 'pending_shipping';
          orderDetail.statusText = '待发货';
          orderDetail.statusClass = 'pending-shipping';
        } else {
          orderDetail.status = 'pending_payment';
          orderDetail.statusText = '待付款';
          orderDetail.statusClass = 'pending-payment';
        }
        
        // 清除退款相关信息
        delete orderDetail.refundReason;
        delete orderDetail.refundTime;
        
        wx.setStorageSync('orderDetail', orderDetail);
      }
    } catch (error) {
      console.error('恢复订单状态失败:', error);
    }
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡
  }
});








