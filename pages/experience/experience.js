// pages/experience/experience.js
Page({
  data: {
    currentStep: 0,
    experienceSteps: [
      {
        id: 1,
        title: '环境检测',
        desc: '智能检测当前环境污染状况',
        icon: '🔍',
        status: 'active'
      },
      {
        id: 2,
        title: '方案推荐',
        desc: '根据检测结果推荐最佳解决方案',
        icon: '💡',
        status: 'pending'
      },
      {
        id: 3,
        title: '效果预览',
        desc: '预览净化效果和预期改善',
        icon: '📊',
        status: 'pending'
      },
      {
        id: 4,
        title: '产品选择',
        desc: '选择适合的产品和服务',
        icon: '🛒',
        status: 'pending'
      }
    ],
    detectionData: {
      pm25: 0,
      pm10: 0,
      humidity: 0,
      temperature: 0,
      airQuality: '检测中...'
    },
    recommendedProducts: [],
    isDetecting: false,
    detectionComplete: false
  },

  onLoad() {
    wx.setNavigationBarTitle({
      title: '智能体验中心'
    })
  },

  // 开始环境检测
  startDetection() {
    this.setData({
      isDetecting: true,
      currentStep: 0
    })

    // 模拟检测过程
    this.simulateDetection()
  },

  // 模拟检测过程
  simulateDetection() {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 20
      
      // 模拟实时数据更新
      const pm25 = Math.floor(Math.random() * 100 + 20)
      const pm10 = Math.floor(Math.random() * 150 + 30)
      const humidity = Math.floor(Math.random() * 40 + 40)
      const temperature = Math.floor(Math.random() * 10 + 20)
      
      let airQuality = '检测中...'
      let airQualityLevel = ''
      
      if (progress >= 100) {
         const qualityData = this.getAirQualityLevel(pm25)
         airQuality = qualityData.text
         airQualityLevel = qualityData.level
       }
      
      this.setData({
        detectionData: {
          pm25: pm25,
          pm10: pm10,
          humidity: humidity,
          temperature: temperature,
          airQuality: airQuality,
          airQualityLevel: airQualityLevel
        }
      })

      if (progress >= 100) {
        clearInterval(interval)
        this.completeDetection()
      }
    }, 500)
  },

  // 完成检测
  completeDetection() {
    this.setData({
      isDetecting: false,
      detectionComplete: true,
      currentStep: 1
    })

    // 更新步骤状态
    this.updateStepStatus(0, 'completed')
    this.updateStepStatus(1, 'active')

    // 生成推荐方案
    this.generateRecommendations()
  },

  // 获取空气质量等级
  getAirQualityLevel(pm25) {
    if (pm25 <= 35) return { level: 'excellent', text: '优' }
    if (pm25 <= 75) return { level: 'good', text: '良' }
    if (pm25 <= 115) return { level: 'light-pollution', text: '轻度污染' }
    if (pm25 <= 150) return { level: 'moderate-pollution', text: '中度污染' }
    return { level: 'heavy-pollution', text: '重度污染' }
  },

  // 更新步骤状态
  updateStepStatus(stepIndex, status) {
    const steps = this.data.experienceSteps
    steps[stepIndex].status = status
    this.setData({
      experienceSteps: steps
    })
  },

  // 生成推荐方案
  generateRecommendations() {
    const pm25 = this.data.detectionData.pm25
    let products = []

    if (pm25 > 75) {
      products.push({
        id: 1,
        name: '复合菌剂',
        desc: '高效环保净化剂，适合重度污染环境',
        price: 1980,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=500&q=80',
        effectiveness: '95%'
      })
    }

    if (pm25 > 50) {
      products.push({
        id: 2,
        name: '智能设备',
        desc: 'AI智能净化系统，持续监控和净化',
        price: 4800,
        image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=500&q=80',
        effectiveness: '90%'
      })
    }

    products.push({
      id: 3,
      name: 'LiAir 100',
      desc: '小型智能净化器，适合日常维护',
      price: 1480,
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500&q=80',
      effectiveness: '85%'
    })

    this.setData({
      recommendedProducts: products
    })

    // 自动进入下一步
    setTimeout(() => {
      this.nextStep()
    }, 2000)
  },

  // 下一步
  nextStep() {
    const currentStep = this.data.currentStep
    if (currentStep < this.data.experienceSteps.length - 1) {
      this.updateStepStatus(currentStep, 'completed')
      this.updateStepStatus(currentStep + 1, 'active')
      this.setData({
        currentStep: currentStep + 1
      })
    }
  },

  // 上一步
  prevStep() {
    const currentStep = this.data.currentStep
    if (currentStep > 0) {
      this.updateStepStatus(currentStep, 'pending')
      this.updateStepStatus(currentStep - 1, 'active')
      this.setData({
        currentStep: currentStep - 1
      })
    }
  },

  // 查看产品详情
  viewProductDetail(e) {
    const productId = e.currentTarget.dataset.productId
    wx.navigateTo({
      url: `/pages/product/product?id=${productId}`
    })
  },

  // 立即购买
  buyNow(e) {
    const productId = e.currentTarget.dataset.productId
    wx.navigateTo({
      url: `/pages/product/product?id=${productId}&action=buy`
    })
  },

  // 重新检测
  restartDetection() {
    this.setData({
      currentStep: 0,
      detectionComplete: false,
      detectionData: {
        pm25: 0,
        pm10: 0,
        humidity: 0,
        temperature: 0,
        airQuality: '检测中...'
      },
      recommendedProducts: []
    })

    // 重置所有步骤状态
    const steps = this.data.experienceSteps
    steps.forEach((step, index) => {
      step.status = index === 0 ? 'active' : 'pending'
    })
    this.setData({
      experienceSteps: steps
    })
  },

  // 联系客服
  contactService() {
    wx.navigateTo({
      url: '/pages/contact/contact'
    })
  },

  // 页面分享
  onShareAppMessage() {
    return {
      title: '宋氏集团智能体验中心',
      path: '/pages/experience/experience',
      imageUrl: '/assets/logo.png'
    }
  }
})