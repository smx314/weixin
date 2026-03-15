Page({
  data: {
    isLoginMode: true, // true for login, false for register
    username: '',
    password: '',
    confirmPassword: '',
  },

  onLoad() {
    // 可以根据需求在加载时设置默认模式
  },

  // 切换登录/注册模式
  switchMode(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({
      isLoginMode: mode === 'login',
      // 清空表单数据，防止模式切换时残留
      username: '',
      password: '',
      confirmPassword: '',
    });
  },

  // 输入框内容改变时更新数据
  onInputChange(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({
      [field]: e.detail.value,
    });
  },

  // 登录逻辑
  login() {
    const { username, password } = this.data;

    if (!username || !password) {
      wx.showToast({
        title: '请输入手机号/用户名和密码',
        icon: 'none',
      });
      return;
    }

    // 模拟登录请求
    console.log('登录请求：', { username, password });
    wx.showToast({
      title: '登录成功 (模拟)',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          // 登录成功后跳转到首页或其他页面
          wx.switchTab({
            url: '/pages/index/index',
          });
        }, 1500);
      },
    });
  },

  // 注册逻辑
  register() {
    const { username, password, confirmPassword } = this.data;

    if (!username || !password || !confirmPassword) {
      wx.showToast({
        title: '请填写所有注册信息',
        icon: 'none',
      });
      return;
    }

    if (password !== confirmPassword) {
      wx.showToast({
        title: '两次密码不一致',
        icon: 'none',
      });
      return;
    }

    // 模拟注册请求
    console.log('注册请求：', { username, password });
    wx.showToast({
      title: '注册成功 (模拟)',
      icon: 'success',
      duration: 1500,
      success: () => {
        setTimeout(() => {
          // 注册成功后可以自动登录并跳转
          wx.switchTab({
            url: '/pages/index/index',
          });
        }, 1500);
      },
    });
  },

  // 忘记密码逻辑 (待实现)
  // forgotPassword() {
  //   wx.showToast({ title: '忘记密码功能待实现', icon: 'none' });
  // },
}); 