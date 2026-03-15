// pages/guide/guide.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    // 搜索关键词
    searchKeyword: '',
    
    // 当前展开的操作分类
    expandedCategory: -1,
    
    // 设备安装步骤
    installationSteps: [
      {
        title: '设备开箱检查',
        description: '检查设备外观是否完好，配件是否齐全，包括主机、传感器、电源线、说明书等。',
        tips: '请在干燥环境下开箱，避免潮湿环境影响设备性能。',
        hasVideo: true,
        videoId: 'unboxing_guide'
      },
      {
        title: '选择安装位置',
        description: '选择合适的安装位置，确保设备能够正常工作且便于维护。',
        tips: '安装位置应避免阳光直射，距离水源1-2米为宜。',
        hasVideo: true,
        videoId: 'location_guide'
      },
      {
        title: '设备固定安装',
        description: '使用提供的安装支架将设备固定在选定位置，确保稳固可靠。',
        tips: '安装时请确保设备水平，倾斜角度不超过5度。',
        hasVideo: true,
        videoId: 'installation_guide'
      },
      {
        title: '电源连接',
        description: '连接电源线，确保电压稳定，建议使用UPS不间断电源。',
        tips: '首次通电前请检查所有连接线路，确保接触良好。',
        hasVideo: false
      },
      {
        title: '网络配置',
        description: '配置设备网络连接，支持WiFi和有线网络两种方式。',
        tips: '建议使用有线网络以确保数据传输稳定性。',
        hasVideo: true,
        videoId: 'network_config'
      },
      {
        title: '系统初始化',
        description: '完成设备初始化设置，包括时间校准、参数配置等。',
        tips: '初始化过程约需5-10分钟，请耐心等待。',
        hasVideo: false
      }
    ],
    
    // 操作分类
    operationCategories: [
      {
        icon: '💧',
        title: '水质检测',
        description: '水质参数检测与数据分析',
        operations: [
          {
            id: 'water_ph',
            name: 'pH值检测',
            description: '检测水体酸碱度，正常范围6.5-8.5',
            difficulty: 'easy',
            difficultyText: '简单',
            hasDemo: true,
            demoId: 'ph_demo'
          },
          {
            id: 'water_do',
            name: '溶解氧检测',
            description: '检测水中溶解氧含量，评估水体健康状况',
            difficulty: 'medium',
            difficultyText: '中等',
            hasDemo: true,
            demoId: 'do_demo'
          },
          {
            id: 'water_turbidity',
            name: '浊度检测',
            description: '检测水体透明度，反映水质清洁程度',
            difficulty: 'easy',
            difficultyText: '简单',
            hasDemo: false
          }
        ]
      },
      {
        icon: '⚙️',
        title: '设备操作',
        description: '设备日常操作与维护',
        operations: [
          {
            id: 'device_calibration',
            name: '设备校准',
            description: '定期校准传感器，确保检测精度',
            difficulty: 'hard',
            difficultyText: '困难',
            hasDemo: true,
            demoId: 'calibration_demo'
          },
          {
            id: 'data_export',
            name: '数据导出',
            description: '导出历史检测数据，支持多种格式',
            difficulty: 'medium',
            difficultyText: '中等',
            hasDemo: true,
            demoId: 'export_demo'
          },
          {
            id: 'remote_control',
            name: '远程控制',
            description: '通过手机APP远程控制设备',
            difficulty: 'easy',
            difficultyText: '简单',
            hasDemo: true,
            demoId: 'remote_demo'
          }
        ]
      },
      {
        icon: '📊',
        title: '数据分析',
        description: '检测数据分析与报告生成',
        operations: [
          {
            id: 'trend_analysis',
            name: '趋势分析',
            description: '分析水质变化趋势，预测发展方向',
            difficulty: 'medium',
            difficultyText: '中等',
            hasDemo: true,
            demoId: 'trend_demo'
          },
          {
            id: 'report_generation',
            name: '报告生成',
            description: '自动生成专业的水质检测报告',
            difficulty: 'easy',
            difficultyText: '简单',
            hasDemo: false
          }
        ]
      }
    ],
    
    // 维护保养计划
    maintenanceSchedule: [
      {
        id: 'daily_check',
        period: '每日',
        task: '设备状态检查',
        description: '检查设备运行状态，确认指示灯正常',
        urgency: 'low',
        tags: ['日常', '检查']
      },
      {
        id: 'weekly_clean',
        period: '每周',
        task: '传感器清洁',
        description: '清洁传感器表面，去除附着物',
        urgency: 'medium',
        tags: ['清洁', '传感器']
      },
      {
        id: 'monthly_calibration',
        period: '每月',
        task: '精度校准',
        description: '使用标准溶液校准传感器精度',
        urgency: 'high',
        tags: ['校准', '精度']
      },
      {
        id: 'quarterly_maintenance',
        period: '每季度',
        task: '全面维护',
        description: '全面检查设备，更换易损件',
        urgency: 'high',
        tags: ['维护', '更换']
      }
    ],
    
    // 问题分类
    problemCategories: [
      {
        category: '设备故障',
        problems: [
          {
            id: 'device_no_power',
            title: '设备无法开机',
            description: '设备指示灯不亮，无法正常启动',
            severity: 'high',
            severityText: '严重'
          },
          {
            id: 'sensor_error',
            title: '传感器读数异常',
            description: '传感器显示数值明显偏离正常范围',
            severity: 'medium',
            severityText: '中等'
          },
          {
            id: 'network_disconnect',
            title: '网络连接中断',
            description: '设备无法连接到网络，数据无法上传',
            severity: 'medium',
            severityText: '中等'
          }
        ]
      },
      {
        category: '操作问题',
        problems: [
          {
            id: 'calibration_failed',
            title: '校准失败',
            description: '设备校准过程中出现错误',
            severity: 'medium',
            severityText: '中等'
          },
          {
            id: 'data_sync_error',
            title: '数据同步失败',
            description: '本地数据无法同步到云端',
            severity: 'low',
            severityText: '轻微'
          }
        ]
      },
      {
        category: '软件问题',
        problems: [
          {
            id: 'app_crash',
            title: 'APP闪退',
            description: '手机应用程序意外关闭',
            severity: 'medium',
            severityText: '中等'
          },
          {
            id: 'login_failed',
            title: '登录失败',
            description: '无法正常登录账户',
            severity: 'low',
            severityText: '轻微'
          }
        ]
      }
    ],
    
    // 常用工具
    commonTools: [
      {
        id: 'calculator',
        name: '浓度计算器',
        description: '快速计算溶液浓度',
        icon: '🧮'
      },
      {
        id: 'unit_converter',
        name: '单位转换器',
        description: '各种单位快速转换',
        icon: '🔄'
      },
      {
        id: 'qr_scanner',
        name: '二维码扫描',
        description: '扫描设备二维码',
        icon: '📱'
      },
      {
        id: 'timer',
        name: '检测计时器',
        description: '检测过程计时工具',
        icon: '⏱️'
      }
    ]
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.initPage()
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    // 重置搜索状态
    this.setData({
      searchKeyword: '',
      expandedCategory: -1
    })
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    wx.showLoading({ title: '刷新中...' })
    
    // 模拟刷新数据
    setTimeout(() => {
      wx.hideLoading()
      wx.stopPullDownRefresh()
      wx.showToast({ 
        title: '内容已更新', 
        icon: 'success',
        duration: 1500
      })
    }, 1500)
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    // 可以在这里加载更多内容
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '水质检测设备使用指南',
      path: '/pages/guide/guide',
      imageUrl: '/images/share_guide.png'
    }
  },

  /**
   * 分享到朋友圈
   */
  onShareTimeline() {
    return {
      title: '水质检测设备使用指南 - 专业技术支持',
      imageUrl: '/images/share_guide.png'
    }
  },

  /**
   * 初始化页面
   */
  initPage() {
    wx.showLoading({ title: '加载中...' })
    
    // 模拟加载过程
    setTimeout(() => {
      wx.hideLoading()
    }, 800)
  },

  /**
   * 返回首页
   */
  goHome() {
    wx.switchTab({ 
      url: '/pages/index/index' 
    })
  },

  /**
   * 刷新页面
   */
  onRefresh() {
    wx.showLoading({ title: '刷新中...' })
    
    // 重新加载数据
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ 
        title: '刷新完成', 
        icon: 'success',
        duration: 1500
      })
    }, 1000)
  },

  /**
   * 滚动到指定章节
   */
  scrollToSection(e) {
    const section = e.currentTarget.dataset.section
    const query = wx.createSelectorQuery()
    
    query.select(`#${section}`).boundingClientRect()
    query.selectViewport().scrollOffset()
    query.exec((res) => {
      if (res[0]) {
        wx.pageScrollTo({
          scrollTop: res[1].scrollTop + res[0].top - 100,
          duration: 500
        })
      }
    })
  },

  /**
   * 播放视频
   */
  playVideo(e) {
    const videoId = e.currentTarget.dataset.video
    
    wx.showModal({
      title: '视频教程',
      content: `即将播放${videoId}相关的视频教程，是否继续？`,
      confirmText: '播放',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          // 这里可以跳转到视频播放页面或打开视频
          wx.showToast({
            title: '正在加载视频...',
            icon: 'loading',
            duration: 2000
          })
        }
      }
    })
  },

  /**
   * 切换操作分类展开状态
   */
  toggleCategory(e) {
    const index = e.currentTarget.dataset.index
    const currentExpanded = this.data.expandedCategory
    
    this.setData({
      expandedCategory: currentExpanded === index ? -1 : index
    })
  },

  /**
   * 查看操作详情
   */
  viewDetails(e) {
    const operationId = e.currentTarget.dataset.operation
    
    wx.showModal({
      title: '操作详情',
      content: `即将查看${operationId}的详细操作步骤，是否继续？`,
      confirmText: '查看',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          // 这里可以跳转到详细步骤页面
          wx.showToast({
            title: '正在加载详情...',
            icon: 'loading',
            duration: 2000
          })
        }
      }
    })
  },

  /**
   * 查看演示
   */
  viewDemo(e) {
    const demoId = e.currentTarget.dataset.demo
    
    wx.showModal({
      title: '操作演示',
      content: `即将播放${demoId}的操作演示，是否继续？`,
      confirmText: '播放',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '正在加载演示...',
            icon: 'loading',
            duration: 2000
          })
        }
      }
    })
  },

  /**
   * 下载保养计划表
   */
  downloadSchedule() {
    wx.showLoading({ title: '生成中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showModal({
        title: '下载成功',
        content: '保养计划表已生成，是否立即查看？',
        confirmText: '查看',
        cancelText: '稍后',
        success: (res) => {
          if (res.confirm) {
            wx.showToast({
              title: '正在打开文件...',
              icon: 'loading',
              duration: 2000
            })
          }
        }
      })
    }, 1500)
  },

  /**
   * 标记任务完成
   */
  markCompleted(e) {
    const taskId = e.currentTarget.dataset.task
    
    wx.showModal({
      title: '确认完成',
      content: '确认已完成此项保养任务？',
      confirmText: '确认',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '已标记完成',
            icon: 'success',
            duration: 1500
          })
          
          // 这里可以更新任务状态
          console.log('Task completed:', taskId)
        }
      }
    })
  },

  /**
   * 搜索输入
   */
  onSearchInput(e) {
    this.setData({
      searchKeyword: e.detail.value
    })
  },

  /**
   * 搜索问题
   */
  searchProblems() {
    const keyword = this.data.searchKeyword.trim()
    
    if (!keyword) {
      wx.showToast({
        title: '请输入搜索关键词',
        icon: 'none',
        duration: 1500
      })
      return
    }
    
    wx.showLoading({ title: '搜索中...' })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: `找到${Math.floor(Math.random() * 10) + 1}个相关结果`,
        icon: 'success',
        duration: 2000
      })
    }, 1000)
  },

  /**
   * 查看解决方案
   */
  viewSolution(e) {
    const problemId = e.currentTarget.dataset.problem
    
    wx.navigateTo({
      url: `/pages/solution/solution?id=${problemId}`
    }).catch(() => {
      // 如果页面不存在，显示模拟内容
      wx.showModal({
        title: '解决方案',
        content: '正在为您查找最佳解决方案，请稍候...',
        showCancel: false,
        confirmText: '知道了'
      })
    })
  },

  /**
   * 使用工具
   */
  useTool(e) {
    const toolId = e.currentTarget.dataset.tool
    const tools = this.data.commonTools
    const tool = tools.find(t => t.id === toolId)
    
    if (tool) {
      wx.showModal({
        title: tool.name,
        content: `即将打开${tool.description}，是否继续？`,
        confirmText: '打开',
        cancelText: '取消',
        success: (res) => {
          if (res.confirm) {
            wx.showToast({
              title: '正在启动工具...',
              icon: 'loading',
              duration: 2000
            })
          }
        }
      })
    }
  },

  /**
   * 联系技术支持
   */
  contactSupport() {
    wx.navigateTo({
      url: '/pages/contact/contact'
    }).catch(() => {
      wx.showModal({
        title: '联系技术支持',
        content: '客服热线：400-123-4567\n工作时间：9:00-18:00',
        showCancel: false,
        confirmText: '知道了'
      })
    })
  },

  /**
   * 查看常见问题
   */
  viewFAQ() {
    wx.showModal({
      title: '常见问题',
      content: '即将跳转到常见问题页面，为您提供快速解答。',
      confirmText: '前往',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({
            title: '正在加载...',
            icon: 'loading',
            duration: 2000
          })
        }
      }
    })
  },

  /**
   * 提交反馈
   */
  submitFeedback() {
    wx.showModal({
      title: '意见反馈',
      content: '感谢您的宝贵意见！请通过客服热线或邮箱联系我们。',
      showCancel: false,
      confirmText: '知道了'
    })
  }
})