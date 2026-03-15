// settings.js
Page({
  data: {
    userInfo: {
      nickName: '科技达人',
      avatarUrl: '/assets/contact_avatar.png',
      level: 'VIP钻石会员',
      phone: '138****8888',
      email: 'user@example.com'
    },
    settings: {
      pushNotification: true,
      emailNotification: false,
      smsNotification: true,
      soundNotification: true,
      privacyMode: false,
      locationEnabled: true,
      theme: '科技蓝',
      language: '简体中文'
    },
    cacheSize: '12.5MB',
    appVersion: '1.0.0',
    loading: false
  },

  onLoad(options) {
    this.initPage();
  },

  onShow() {
    this.refreshUserData();
  },

  // 初始化页面
  initPage() {
    this.loadUserInfo();
    this.loadSettings();
  },

  // 刷新用户数据
  refreshUserData() {
    this.loadUserInfo();
  },

  // 加载用户信息
  loadUserInfo() {
    // 从本地存储或服务器获取用户信息
    const userInfo = wx.getStorageSync('userInfo') || this.data.userInfo;
    this.setData({ userInfo });
  },

  // 加载设置信息
  loadSettings() {
    const settings = wx.getStorageSync('appSettings') || this.data.settings;
    this.setData({ settings });
  },

  // 保存设置
  saveSettings() {
    wx.setStorageSync('appSettings', this.data.settings);
  },

  // 返回上一页
  goBack() {
    wx.navigateBack();
  },

  // 搜索设置
  searchSettings() {
    wx.showModal({
      title: '搜索设置',
      content: '请输入要搜索的设置项',
      editable: true,
      placeholderText: '如：通知、隐私、缓存等',
      success: (res) => {
        if (res.confirm && res.content) {
          this.performSearch(res.content);
        }
      }
    });
  },

  // 执行搜索
  performSearch(keyword) {
    const searchResults = [
      { title: '推送通知', section: '通知与提醒' },
      { title: '隐私模式', section: '隐私与安全' },
      { title: '清除缓存', section: '应用设置' }
    ].filter(item => 
      item.title.includes(keyword) || item.section.includes(keyword)
    );

    if (searchResults.length > 0) {
      const resultText = searchResults.map(item => 
        `${item.title} (${item.section})`
      ).join('\n');
      
      wx.showModal({
        title: '搜索结果',
        content: resultText,
        showCancel: false
      });
    } else {
      wx.showToast({
        title: '未找到相关设置',
        icon: 'none'
      });
    }
  },

  // 编辑个人资料
  editProfile() {
    wx.showActionSheet({
      itemList: ['修改头像', '修改昵称', '修改个人信息'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.changeAvatar();
            break;
          case 1:
            this.changeNickname();
            break;
          case 2:
            this.editPersonalInfo();
            break;
        }
      }
    });
  },

  // 修改头像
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
        wx.showToast({
          title: '头像修改成功',
          icon: 'success'
        });
      }
    });
  },

  // 修改昵称
  changeNickname() {
    wx.showModal({
      title: '修改昵称',
      content: '请输入新的昵称',
      editable: true,
      placeholderText: this.data.userInfo.nickName,
      success: (res) => {
        if (res.confirm && res.content) {
          this.setData({
            'userInfo.nickName': res.content
          });
          wx.showToast({
            title: '昵称修改成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 编辑个人信息
  editPersonalInfo() {
    wx.showModal({
      title: '个人信息',
      content: '功能开发中，敬请期待完整的个人信息编辑页面...',
      showCancel: false
    });
  },

  // 修改密码
  changePassword() {
    wx.showModal({
      title: '修改密码',
      content: '为了您的账户安全，请前往安全中心修改密码',
      confirmText: '前往',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '功能开发中',
            icon: 'none'
          });
        }
      }
    });
  },

  // 绑定手机
  bindPhone() {
    if (this.data.userInfo.phone && this.data.userInfo.phone !== '未绑定') {
      wx.showActionSheet({
        itemList: ['更换手机号', '解绑手机号'],
        success: (res) => {
          if (res.tapIndex === 0) {
            this.changePhone();
          } else {
            this.unbindPhone();
          }
        }
      });
    } else {
      this.bindNewPhone();
    }
  },

  // 绑定新手机
  bindNewPhone() {
    wx.showModal({
      title: '绑定手机',
      content: '请输入手机号码',
      editable: true,
      placeholderText: '请输入11位手机号',
      success: (res) => {
        if (res.confirm && res.content) {
          if (this.validatePhone(res.content)) {
            this.setData({
              'userInfo.phone': res.content.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
            });
            wx.showToast({
              title: '手机绑定成功',
              icon: 'success'
            });
          } else {
            wx.showToast({
              title: '手机号格式错误',
              icon: 'none'
            });
          }
        }
      }
    });
  },

  // 更换手机号
  changePhone() {
    wx.showModal({
      title: '更换手机号',
      content: '功能开发中，敬请期待...',
      showCancel: false
    });
  },

  // 解绑手机号
  unbindPhone() {
    wx.showModal({
      title: '解绑手机号',
      content: '解绑后将无法通过手机号找回密码，确定要解绑吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            'userInfo.phone': '未绑定'
          });
          wx.showToast({
            title: '手机号已解绑',
            icon: 'success'
          });
        }
      }
    });
  },

  // 绑定邮箱
  bindEmail() {
    if (this.data.userInfo.email && this.data.userInfo.email !== '未绑定') {
      wx.showActionSheet({
        itemList: ['更换邮箱', '解绑邮箱'],
        success: (res) => {
          if (res.tapIndex === 0) {
            this.changeEmail();
          } else {
            this.unbindEmail();
          }
        }
      });
    } else {
      this.bindNewEmail();
    }
  },

  // 绑定新邮箱
  bindNewEmail() {
    wx.showModal({
      title: '绑定邮箱',
      content: '请输入邮箱地址',
      editable: true,
      placeholderText: 'example@email.com',
      success: (res) => {
        if (res.confirm && res.content) {
          if (this.validateEmail(res.content)) {
            this.setData({
              'userInfo.email': res.content
            });
            wx.showToast({
              title: '邮箱绑定成功',
              icon: 'success'
            });
          } else {
            wx.showToast({
              title: '邮箱格式错误',
              icon: 'none'
            });
          }
        }
      }
    });
  },

  // 更换邮箱
  changeEmail() {
    wx.showModal({
      title: '更换邮箱',
      content: '功能开发中，敬请期待...',
      showCancel: false
    });
  },

  // 解绑邮箱
  unbindEmail() {
    wx.showModal({
      title: '解绑邮箱',
      content: '确定要解绑邮箱吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            'userInfo.email': '未绑定'
          });
          wx.showToast({
            title: '邮箱已解绑',
            icon: 'success'
          });
        }
      }
    });
  },

  // 切换推送通知
  togglePushNotification(e) {
    const value = e.detail.value;
    this.setData({
      'settings.pushNotification': value
    });
    this.saveSettings();
    wx.showToast({
      title: value ? '已开启推送通知' : '已关闭推送通知',
      icon: 'success'
    });
  },

  // 切换邮件通知
  toggleEmailNotification(e) {
    const value = e.detail.value;
    this.setData({
      'settings.emailNotification': value
    });
    this.saveSettings();
    wx.showToast({
      title: value ? '已开启邮件通知' : '已关闭邮件通知',
      icon: 'success'
    });
  },

  // 切换短信通知
  toggleSmsNotification(e) {
    const value = e.detail.value;
    this.setData({
      'settings.smsNotification': value
    });
    this.saveSettings();
    wx.showToast({
      title: value ? '已开启短信通知' : '已关闭短信通知',
      icon: 'success'
    });
  },

  // 切换声音提醒
  toggleSoundNotification(e) {
    const value = e.detail.value;
    this.setData({
      'settings.soundNotification': value
    });
    this.saveSettings();
    wx.showToast({
      title: value ? '已开启声音提醒' : '已关闭声音提醒',
      icon: 'success'
    });
  },

  // 切换隐私模式
  togglePrivacyMode(e) {
    const value = e.detail.value;
    this.setData({
      'settings.privacyMode': value
    });
    this.saveSettings();
    wx.showToast({
      title: value ? '已开启隐私模式' : '已关闭隐私模式',
      icon: 'success'
    });
  },

  // 数据使用
  dataUsage() {
    wx.showModal({
      title: '数据使用情况',
      content: '本月已使用流量：156MB\n缓存数据：12.5MB\n图片缓存：8.2MB\n视频缓存：45.8MB\n\n建议在WiFi环境下使用以节省流量',
      showCancel: false
    });
  },

  // 位置服务设置
  locationSettings() {
    wx.showActionSheet({
      itemList: ['开启位置服务', '关闭位置服务', '查看位置权限'],
      success: (res) => {
        switch (res.tapIndex) {
          case 0:
            this.enableLocation();
            break;
          case 1:
            this.disableLocation();
            break;
          case 2:
            this.checkLocationPermission();
            break;
        }
      }
    });
  },

  // 开启位置服务
  enableLocation() {
    wx.getLocation({
      type: 'wgs84',
      success: () => {
        this.setData({
          'settings.locationEnabled': true
        });
        this.saveSettings();
        wx.showToast({
          title: '位置服务已开启',
          icon: 'success'
        });
      },
      fail: () => {
        wx.showModal({
          title: '位置权限',
          content: '需要获取您的位置权限，请在设置中开启',
          confirmText: '去设置',
          success: (res) => {
            if (res.confirm) {
              wx.openSetting();
            }
          }
        });
      }
    });
  },

  // 关闭位置服务
  disableLocation() {
    this.setData({
      'settings.locationEnabled': false
    });
    this.saveSettings();
    wx.showToast({
      title: '位置服务已关闭',
      icon: 'success'
    });
  },

  // 检查位置权限
  checkLocationPermission() {
    wx.getSetting({
      success: (res) => {
        const locationAuth = res.authSetting['scope.userLocation'];
        const status = locationAuth ? '已授权' : '未授权';
        wx.showModal({
          title: '位置权限状态',
          content: `当前位置权限状态：${status}`,
          showCancel: false
        });
      }
    });
  },

  // 主题设置
  themeSettings() {
    wx.showActionSheet({
      itemList: ['科技蓝', '深空灰', '极光绿', '星空紫', '日落橙'],
      success: (res) => {
        const themes = ['科技蓝', '深空灰', '极光绿', '星空紫', '日落橙'];
        const selectedTheme = themes[res.tapIndex];
        
        this.setData({
          'settings.theme': selectedTheme
        });
        this.saveSettings();
        
        wx.showToast({
          title: `已切换到${selectedTheme}主题`,
          icon: 'success'
        });
      }
    });
  },

  // 语言设置
  languageSettings() {
    wx.showActionSheet({
      itemList: ['简体中文', '繁体中文', 'English', '日本語'],
      success: (res) => {
        const languages = ['简体中文', '繁体中文', 'English', '日本語'];
        const selectedLanguage = languages[res.tapIndex];
        
        this.setData({
          'settings.language': selectedLanguage
        });
        this.saveSettings();
        
        wx.showToast({
          title: `语言已切换为${selectedLanguage}`,
          icon: 'success'
        });
      }
    });
  },

  // 清除缓存
  clearCache() {
    wx.showModal({
      title: '清除缓存',
      content: `当前缓存大小：${this.data.cacheSize}\n\n清除缓存可以释放存储空间，但可能会影响应用启动速度。确定要清除吗？`,
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '清除中...'
          });
          
          // 模拟清除缓存过程
          setTimeout(() => {
            this.setData({
              cacheSize: '0MB'
            });
            wx.hideLoading();
            wx.showToast({
              title: '缓存清除成功',
              icon: 'success'
            });
          }, 2000);
        }
      }
    });
  },

  // 检查更新
  checkUpdate() {
    wx.showLoading({
      title: '检查更新中...'
    });
    
    // 模拟检查更新过程
    setTimeout(() => {
      wx.hideLoading();
      
      // 随机决定是否有更新
      const hasUpdate = Math.random() > 0.7;
      
      if (hasUpdate) {
        wx.showModal({
          title: '发现新版本',
          content: '发现新版本 v1.1.0\n\n更新内容：\n- 优化用户体验\n- 修复已知问题\n- 新增功能特性',
          confirmText: '立即更新',
          success: (res) => {
            if (res.confirm) {
              this.performUpdate();
            }
          }
        });
      } else {
        wx.showModal({
          title: '检查更新',
          content: '当前已是最新版本',
          showCancel: false
        });
      }
    }, 2000);
  },

  // 执行更新
  performUpdate() {
    wx.showLoading({
      title: '更新中...'
    });
    
    setTimeout(() => {
      wx.hideLoading();
      this.setData({
        appVersion: '1.1.0'
      });
      wx.showToast({
        title: '更新完成',
        icon: 'success'
      });
    }, 3000);
  },

  // 帮助中心
  helpCenter() {
    wx.showActionSheet({
      itemList: ['常见问题', '使用指南', '功能介绍', '联系客服'],
      success: (res) => {
        const options = ['常见问题', '使用指南', '功能介绍', '联系客服'];
        const selected = options[res.tapIndex];
        
        if (selected === '联系客服') {
          this.contactService();
        } else {
          wx.showModal({
            title: selected,
            content: `${selected}功能开发中，敬请期待...`,
            showCancel: false
          });
        }
      }
    });
  },

  // 意见反馈
  feedback() {
    wx.showActionSheet({
      itemList: ['功能建议', '问题反馈', '界面优化', '性能问题', '其他'],
      success: (res) => {
        const types = ['功能建议', '问题反馈', '界面优化', '性能问题', '其他'];
        const type = types[res.tapIndex];
        
        wx.showModal({
          title: '意见反馈',
          content: `感谢您的${type}！\n\n我们会认真考虑您的建议，持续改进产品体验。`,
          showCancel: false
        });
      }
    });
  },

  // 联系客服
  contactService() {
    wx.showActionSheet({
      itemList: ['在线客服', '电话客服', '邮件客服', '微信客服'],
      success: (res) => {
        const services = [
          { name: '在线客服', desc: '7x24小时在线服务' },
          { name: '电话客服', desc: '400-123-4567' },
          { name: '邮件客服', desc: 'service@example.com' },
          { name: '微信客服', desc: '微信号：tech_service' }
        ];
        
        const selected = services[res.tapIndex];
        wx.showModal({
          title: selected.name,
          content: selected.desc,
          showCancel: false
        });
      }
    });
  },

  // 关于我们
  about() {
    wx.navigateTo({
      url: '/pages/about/about'
    });
  },

  // 隐私政策
  privacyPolicy() {
    wx.showModal({
      title: '隐私政策',
      content: '我们非常重视您的隐私保护和个人信息安全...\n\n点击确定查看完整隐私政策',
      confirmText: '查看详情',
      success: (res) => {
        if (res.confirm) {
          wx.showModal({
            title: '隐私政策详情',
            content: '功能开发中，敬请期待完整的隐私政策页面...',
            showCancel: false
          });
        }
      }
    });
  },

  // 用户协议
  userAgreement() {
    wx.showModal({
      title: '用户协议',
      content: '欢迎使用我们的小程序服务...\n\n点击确定查看完整用户协议',
      confirmText: '查看详情',
      success: (res) => {
        if (res.confirm) {
          wx.showModal({
            title: '用户协议详情',
            content: '功能开发中，敬请期待完整的用户协议页面...',
            showCancel: false
          });
        }
      }
    });
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？退出后需要重新登录才能使用完整功能。',
      confirmText: '确定退出',
      confirmColor: '#ff4757',
      success: (res) => {
        if (res.confirm) {
          wx.showLoading({
            title: '退出中...'
          });
          
          // 清除用户数据
          setTimeout(() => {
            wx.clearStorageSync();
            wx.hideLoading();
            
            wx.showToast({
              title: '已退出登录',
              icon: 'success'
            });
            
            // 跳转到登录页面
            setTimeout(() => {
              wx.reLaunch({
                url: '/pages/auth/auth'
              });
            }, 1500);
          }, 1000);
        }
      }
    });
  },

  // 验证手机号
  validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  },

  // 验证邮箱
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // 页面生命周期
  onHide() {
    // 页面隐藏时保存设置
    this.saveSettings();
  },

  onUnload() {
    // 页面卸载时保存设置
    this.saveSettings();
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: '科技风小程序设置',
      path: '/pages/settings/settings'
    };
  },

  onShareTimeline() {
    return {
      title: '科技风小程序设置'
    };
  }
});