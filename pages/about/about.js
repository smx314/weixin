// pages/about/about.js
Page({
  data: {
    appVersion: '2.1.0',
    updateTime: '2024-12-15',
    loading: false,
    companyInfo: {
      name: '智净环保',
      fullName: '宋氏集团环境科技有限公司',
      founded: '2009',
      employees: '500+',
      headquarters: '北京市朝阳区科技园区',
      website: 'www.songshi.com',
      email: 'service@songshi.com',
      phone: '400-888-8888'
    },
    stats: {
      experience: '15+',
      cases: '200+',
      patents: '50+'
    }
  },

  onLoad(options) {
    this.initPage();
  },

  onShow() {
    // 页面显示时刷新数据
    this.refreshData();
  },

  // 初始化页面
  initPage() {
    wx.showLoading({
      title: '加载中...'
    });

    // 模拟加载延迟
    setTimeout(() => {
      wx.hideLoading();
      this.setData({
        loading: false
      });
    }, 500);
  },

  // 刷新数据
  refreshData() {
    // 获取最新版本信息
    this.getVersionInfo();
  },

  // 获取版本信息
  getVersionInfo() {
    // 模拟获取版本信息
    const versionInfo = {
      version: '2.1.0',
      updateTime: '2024-12-15',
      features: ['优化用户体验', '修复已知问题', '新增功能模块']
    };

    this.setData({
      appVersion: versionInfo.version,
      updateTime: versionInfo.updateTime
    });
  },

  // 拨打电话
  callPhone() {
    wx.showActionSheet({
      itemList: ['拨打客服热线', '拨打技术支持', '拨打销售热线'],
      success: (res) => {
        const phones = ['400-888-8888', '400-888-8889', '400-888-8890'];
        const phoneNumber = phones[res.tapIndex];
        
        wx.makePhoneCall({
          phoneNumber: phoneNumber,
          success: () => {
            console.log('拨号成功');
          },
          fail: () => {
            wx.showToast({
              title: '拨号失败',
              icon: 'none'
            });
          }
        });
      }
    });
  },

  // 发送邮件
  sendEmail() {
    wx.showActionSheet({
      itemList: ['技术支持邮箱', '商务合作邮箱', '意见反馈邮箱'],
      success: (res) => {
        const emails = [
          'support@songshi.com',
          'business@songshi.com', 
          'feedback@songshi.com'
        ];
        const email = emails[res.tapIndex];
        
        wx.setClipboardData({
          data: email,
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

  // 查看地址
  viewAddress() {
    wx.showModal({
      title: '公司地址',
      content: '北京市朝阳区科技园区宋氏大厦\n\n是否打开地图导航？',
      confirmText: '导航',
      cancelText: '复制地址',
      success: (res) => {
        if (res.confirm) {
          // 打开地图导航
          wx.openLocation({
            latitude: 39.908823,
            longitude: 116.397470,
            name: '宋氏集团',
            address: '北京市朝阳区科技园区宋氏大厦',
            scale: 18,
            fail: () => {
              wx.showToast({
                title: '打开地图失败',
                icon: 'none'
              });
            }
          });
        } else if (res.cancel) {
          // 复制地址
          wx.setClipboardData({
            data: '北京市朝阳区科技园区宋氏大厦',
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

  // 访问网站
  viewWebsite() {
    wx.showModal({
      title: '访问官网',
      content: '即将跳转到官方网站 www.songshi.com',
      confirmText: '访问',
      cancelText: '复制链接',
      success: (res) => {
        if (res.confirm) {
          // 复制网站链接
          wx.setClipboardData({
            data: 'https://www.songshi.com',
            success: () => {
              wx.showToast({
                title: '网站链接已复制\n请在浏览器中打开',
                icon: 'none',
                duration: 2000
              });
            }
          });
        } else if (res.cancel) {
          wx.setClipboardData({
            data: 'https://www.songshi.com',
            success: () => {
              wx.showToast({
                title: '链接已复制',
                icon: 'success'
              });
            }
          });
        }
      }
    });
  },

  // 跳转到使用指南
  goToGuide() {
    wx.navigateTo({
      url: '/pages/guide/guide',
      fail: () => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
      }
    });
  },

  // 跳转到常见问题
  goToFAQ() {
    wx.showModal({
      title: '常见问题',
      content: '1. 如何使用菌剂产品？\n2. 设备如何维护？\n3. 如何联系技术支持？\n\n更多问题请联系客服',
      showCancel: false,
      confirmText: '联系客服',
      success: (res) => {
        if (res.confirm) {
          this.contactService();
        }
      }
    });
  },

  // 联系客服
  contactService() {
    wx.showActionSheet({
      itemList: ['在线客服', '电话客服', '邮件客服', '微信客服'],
      success: (res) => {
        switch(res.tapIndex) {
          case 0:
            wx.showToast({
              title: '正在连接在线客服...',
              icon: 'loading',
              duration: 2000
            });
            break;
          case 1:
            this.callPhone();
            break;
          case 2:
            this.sendEmail();
            break;
          case 3:
            wx.showToast({
              title: '请扫描二维码添加微信客服',
              icon: 'none',
              duration: 2000
            });
            break;
        }
      }
    });
  },

  // 检查更新
  checkUpdate() {
    wx.showLoading({
      title: '检查更新中...'
    });

    // 模拟检查更新
    setTimeout(() => {
      wx.hideLoading();
      wx.showModal({
        title: '版本信息',
        content: `当前版本：${this.data.appVersion}\n更新时间：${this.data.updateTime}\n\n已是最新版本`,
        showCancel: false
      });
    }, 1500);
  },

  // 分享应用
  onShareAppMessage() {
    return {
      title: '智净环保 - 环境治理专家',
      path: '/pages/index/index',
      imageUrl: '/assets/share-image.png'
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: '智净环保 - 科技改变生活，菌剂净化环境',
      imageUrl: '/assets/share-image.png'
    };
  },

  // 页面隐藏
  onHide() {
    // 清理定时器等资源
  },

  // 页面卸载
  onUnload() {
    // 清理资源
  }
});