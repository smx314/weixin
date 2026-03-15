// pages/review/review.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {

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
    // 模拟同步后端数据和重置表单
    setTimeout(() => {
      wx.hideLoading()
      wx.stopPullDownRefresh()
      wx.showToast({ title: '刷新成功', icon: 'success' })
      // 这里可以重置表单数据，例如 this.setData({ ... })
    }, 800)
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },

  goHome() {
    wx.switchTab({ url: '/pages/index/index' })
  },

  onRefresh() {
    wx.showLoading({ title: '刷新中...' })
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({ title: '刷新成功', icon: 'success' })
      this.onLoad && this.onLoad()
    }, 800)
  }
})