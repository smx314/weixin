// pages/address/address.js
Page({
  data: {
    addressList: [
      {
        id: 'addr001',
        name: '张三',
        phone: '13800138000',
        province: '北京市',
        city: '北京市',
        district: '朝阳区',
        detail: '三里屯SOHO 1号楼 1001室',
        isDefault: true
      },
      {
        id: 'addr002',
        name: '李四',
        phone: '13900139000',
        province: '上海市',
        city: '上海市',
        district: '浦东新区',
        detail: '陆家嘴金融中心 88号 2002室',
        isDefault: false
      },
      {
        id: 'addr003',
        name: '王五',
        phone: '13700137000',
        province: '广东省',
        city: '深圳市',
        district: '南山区',
        detail: '科技园南区 科技中一路 腾讯大厦',
        isDefault: false
      }
    ],
    showModal: false,
    editingAddress: null,
    formData: {
      name: '',
      phone: '',
      detail: '',
      isDefault: false
    },
    region: ['北京市', '北京市', '朝阳区']
  },

  onLoad(options) {
    // 页面加载时的初始化
  },

  // 选择地址
  selectAddress(e) {
    const addressId = e.currentTarget.dataset.addressId;
    const address = this.data.addressList.find(item => item.id === addressId);
    
    if (address) {
      wx.showModal({
        title: '选择地址',
        content: `确定选择"${address.name}"的地址吗？`,
        success: (res) => {
          if (res.confirm) {
            // 这里可以返回上一页并传递选中的地址
            wx.navigateBack({
              delta: 1
            });
          }
        }
      });
    }
  },

  // 添加地址
  addAddress() {
    this.setData({
      showModal: true,
      editingAddress: null,
      formData: {
        name: '',
        phone: '',
        detail: '',
        isDefault: false
      },
      region: ['北京市', '北京市', '朝阳区']
    });
  },

  // 编辑地址
  editAddress(e) {
    const addressId = e.currentTarget.dataset.addressId;
    const address = this.data.addressList.find(item => item.id === addressId);
    
    if (address) {
      this.setData({
        showModal: true,
        editingAddress: address,
        formData: {
          name: address.name,
          phone: address.phone,
          detail: address.detail,
          isDefault: address.isDefault
        },
        region: [address.province, address.city, address.district]
      });
    }
  },

  // 删除地址
  deleteAddress(e) {
    const addressId = e.currentTarget.dataset.addressId;
    const address = this.data.addressList.find(item => item.id === addressId);
    
    wx.showModal({
      title: '删除地址',
      content: `确定删除"${address.name}"的地址吗？`,
      success: (res) => {
        if (res.confirm) {
          const { addressList } = this.data;
          const newList = addressList.filter(item => item.id !== addressId);
          this.setData({ addressList: newList });
          wx.showToast({ title: '删除成功', icon: 'success' });
        }
      }
    });
  },

  // 设为默认地址
  setDefault(e) {
    const addressId = e.currentTarget.dataset.addressId;
    const { addressList } = this.data;
    
    // 取消其他默认地址
    addressList.forEach(item => {
      item.isDefault = item.id === addressId;
    });
    
    this.setData({ addressList });
    wx.showToast({ title: '设置成功', icon: 'success' });
  },

  // 关闭弹窗
  closeModal() {
    this.setData({ showModal: false });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡
  },

  // 输入框变化
  onInputChange(e) {
    const { field } = e.currentTarget.dataset;
    const { value } = e.detail;
    this.setData({
      [`formData.${field}`]: value
    });
  },

  // 地区选择变化
  onRegionChange(e) {
    this.setData({
      region: e.detail.value
    });
  },

  // 切换默认地址
  toggleDefault() {
    this.setData({
      'formData.isDefault': !this.data.formData.isDefault
    });
  },

  // 保存地址
  saveAddress() {
    const { formData, region, editingAddress, addressList } = this.data;
    
    // 表单验证
    if (!formData.name.trim()) {
      wx.showToast({ title: '请输入收货人姓名', icon: 'none' });
      return;
    }
    if (!formData.phone.trim()) {
      wx.showToast({ title: '请输入手机号码', icon: 'none' });
      return;
    }
    if (!formData.detail.trim()) {
      wx.showToast({ title: '请输入详细地址', icon: 'none' });
      return;
    }
    
    const newAddress = {
      id: editingAddress ? editingAddress.id : `addr${Date.now()}`,
      name: formData.name,
      phone: formData.phone,
      province: region[0],
      city: region[1],
      district: region[2],
      detail: formData.detail,
      isDefault: formData.isDefault
    };
    
    let newList = [];
    if (editingAddress) {
      // 编辑模式
      newList = addressList.map(item => 
        item.id === editingAddress.id ? newAddress : item
      );
    } else {
      // 添加模式
      newList = [...addressList, newAddress];
    }
    
    // 如果设为默认地址，需要取消其他默认地址
    if (formData.isDefault) {
      newList.forEach(item => {
        if (item.id !== newAddress.id) {
          item.isDefault = false;
        }
      });
    }
    
    this.setData({
      addressList: newList,
      showModal: false
    });
    
    wx.showToast({ 
      title: editingAddress ? '修改成功' : '添加成功', 
      icon: 'success' 
    });
  }
}); 