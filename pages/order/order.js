// pages/order/order.js
Page({
  data: {
    tabs: ['全部', '待付款', '待发货', '待收货', '退款/售后', '已完成'],
    currentTab: 0,
    allOrders: [ // 模拟的全部订单数据
      { 
        id: '2023001', 
        status: 'pending_payment', 
        statusText: '待付款', 
        statusClass: 'pending-payment', 
        productImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80', 
        productName: '复合菌剂', 
        productSpec: '标准装', 
        price: 1980, 
        quantity: 1, 
        total: 1980,
        createTime: '2023-12-01 14:30:00'
      },
      { 
        id: '2023002', 
        status: 'pending_shipping', 
        statusText: '待发货', 
        statusClass: 'pending-shipping', 
        productImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80', 
        productName: '智能设备', 
        productSpec: 'Pro版', 
        price: 4800, 
        quantity: 1, 
        total: 4800,
        createTime: '2023-12-02 09:15:00'
      },
      { 
        id: '2023003', 
        status: 'pending_receipt', 
        statusText: '待收货', 
        statusClass: 'pending-receipt', 
        productImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80', 
        productName: '复合菌剂', 
        productSpec: '家庭装', 
        price: 610, 
        quantity: 2, 
        total: 1220,
        createTime: '2023-12-03 16:45:00'
      },
      { 
        id: '2023004', 
        status: 'refund', 
        statusText: '退款中', 
        statusClass: 'refund', 
        productImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500&q=80', 
        productName: '智能设备', 
        productSpec: '基础版', 
        price: 1480, 
        quantity: 1, 
        total: 1480,
        createTime: '2023-12-04 11:20:00',
        refundReason: '商品质量问题'
      },
      { 
        id: '2023005', 
        status: 'completed', 
        statusText: '已完成', 
        statusClass: 'completed', 
        productImage: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=500&q=80', 
        productName: '复合菌剂', 
        productSpec: '标准装', 
        price: 1980, 
        quantity: 1, 
        total: 1980,
        createTime: '2023-11-28 10:30:00'
      },
    ],
    filteredOrders: []
  },

  onLoad(options) {
    console.log('订单页面加载，参数:', options);
    // 如果从其他页面传入状态参数，直接切换到对应tab
    if (options.status) {
      this.switchToStatusTab(options.status);
    }
    this.filterOrders(); // 初始加载时筛选一次订单
  },

  onShow() {
    console.log('订单页面显示');
    // 检查本地存储中是否有状态参数
    try {
      const orderStatus = wx.getStorageSync('orderStatus');
      if (orderStatus) {
        console.log('从本地存储获取状态:', orderStatus);
        this.switchToStatusTab(orderStatus);
        // 清除本地存储中的状态参数
        wx.removeStorageSync('orderStatus');
      }
    } catch (error) {
      console.error('读取本地存储失败:', error);
    }
  },

  // 切换到指定状态的tab
  switchToStatusTab(status) {
    const statusMap = {
      'pending_payment': 1,
      'pending_shipping': 2,
      'pending_receipt': 3,
      'after_sales': 4,  // 退款/售后对应第4个tab
      'refund': 4        // 退款状态也对应第4个tab
    };
    const tabIndex = statusMap[status] || 0;
    console.log('切换到tab:', tabIndex, '状态:', status);
    this.setData({ currentTab: tabIndex });
    this.filterOrders();
  },

  switchTab(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentTab: index
    });
    this.filterOrders();
  },

  filterOrders() {
    const { currentTab, allOrders } = this.data;
    if (currentTab === 0) {
      this.setData({ filteredOrders: allOrders });
      return;
    }
    
    // 修正状态映射：第4个tab（退款/售后）应该显示所有退款相关的订单
    const statusMap = ['all', 'pending_payment', 'pending_shipping', 'pending_receipt', 'refund', 'completed'];
    const currentStatus = statusMap[currentTab];
    
    let filtered;
    if (currentTab === 4) {
      // 退款/售后tab显示所有退款状态的订单
      filtered = allOrders.filter(order => order.status === 'refund');
    } else {
      filtered = allOrders.filter(order => order.status === currentStatus);
    }
    
    this.setData({ filteredOrders: filtered });
  },

  goToPayment(e) {
    const orderId = e.currentTarget.dataset.orderId;
    wx.navigateTo({
      url: `/pages/payment/payment?orderId=${orderId}`
    });
  },

  // 确认收货
  confirmReceipt(e) {
    const orderId = e.currentTarget.dataset.orderId;
    wx.showModal({
      title: '确认收货',
      content: '确认已收到商品吗？',
      success: (res) => {
        if (res.confirm) {
          // 更新订单状态
          const { allOrders } = this.data;
          const orderIndex = allOrders.findIndex(order => order.id === orderId);
          if (orderIndex !== -1) {
            allOrders[orderIndex].status = 'completed';
            allOrders[orderIndex].statusText = '已完成';
            allOrders[orderIndex].statusClass = 'completed';
            this.setData({ allOrders });
            this.filterOrders();
            wx.showToast({ title: '确认收货成功', icon: 'success' });
          }
        }
      }
    });
  },

  // 申请退款
  applyRefund(e) {
    const orderId = e.currentTarget.dataset.orderId;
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
              const { allOrders } = this.data;
              const orderIndex = allOrders.findIndex(order => order.id === orderId);
              if (orderIndex !== -1) {
                allOrders[orderIndex].status = 'refund';
                allOrders[orderIndex].statusText = '退款中';
                allOrders[orderIndex].statusClass = 'refund';
                allOrders[orderIndex].refundReason = reason;
                this.setData({ allOrders });
                this.filterOrders();
                wx.showToast({ title: '退款申请已提交', icon: 'success' });
              }
            }
          }
        });
      }
    });
  },

  // 再次购买
  buyAgain(e) {
    const orderId = e.currentTarget.dataset.orderId;
    const order = this.data.allOrders.find(item => item.id === orderId);
    if (order) {
      wx.navigateTo({
        url: `/pages/product/product?name=${encodeURIComponent(order.productName)}`
      });
    }
  },

  // 查看订单详情
  viewOrderDetail(e) {
    const orderId = e.currentTarget.dataset.orderId;
    const order = this.data.allOrders.find(item => item.id === orderId);
    
    if (order) {
      // 将订单详情保存到本地存储，然后跳转到详情页面
      wx.setStorageSync('orderDetail', order);
      wx.navigateTo({
        url: '/pages/order-detail/order-detail',
        success: () => {
          console.log('跳转到订单详情页面成功');
        },
        fail: (error) => {
          console.error('跳转到订单详情页面失败:', error);
          // 如果跳转失败，显示弹窗
          this.showOrderDetailModal(order);
        }
      });
    }
  },

  // 显示订单详情弹窗（备用方案）
  showOrderDetailModal(order) {
    const detailContent = `
订单号：${order.id}
订单状态：${order.statusText}
创建时间：${order.createTime}
商品名称：${order.productName}
商品规格：${order.productSpec}
单价：¥${order.price}
数量：${order.quantity}
总计：¥${order.total}
${order.refundReason ? `退款原因：${order.refundReason}` : ''}
    `.trim();

    wx.showModal({
      title: '订单详情',
      content: detailContent,
      showCancel: false,
      confirmText: '确定'
    });
  },

  // 刷新订单列表
  refreshOrders() {
    console.log('刷新订单列表');
    // 检查是否有更新的订单详情
    try {
      const updatedOrderDetail = wx.getStorageSync('orderDetail');
      if (updatedOrderDetail) {
        // 更新本地订单数据
        const { allOrders } = this.data;
        const orderIndex = allOrders.findIndex(order => order.id === updatedOrderDetail.id);
        if (orderIndex !== -1) {
          allOrders[orderIndex] = { ...allOrders[orderIndex], ...updatedOrderDetail };
          this.setData({ allOrders });
          this.filterOrders();
          console.log('订单状态已更新:', updatedOrderDetail.statusText);
        }
        // 清除本地存储中的订单详情
        wx.removeStorageSync('orderDetail');
      }
    } catch (error) {
      console.error('刷新订单列表失败:', error);
    }
  }
}); 