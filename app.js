// app.js
App({
  globalData: {
    userInfo: null,
    token: null,
    hasLogin: false,
    hasAgreePrivacy: false
  },

  onLaunch() {
    // 检查是否已同意隐私协议
    const hasAgree = wx.getStorageSync('hasAgreePrivacy')
    this.globalData.hasAgreePrivacy = hasAgree || false

    // 检查登录状态
    const token = wx.getStorageSync('token')
    const userInfo = wx.getStorageSync('userInfo')

    if (token && userInfo) {
      this.globalData.token = token
      this.globalData.userInfo = userInfo
      this.globalData.hasLogin = true
    }

    console.log('小程序启动')
  },

  onShow() {
    console.log('小程序显示')
  },

  onHide() {
    console.log('小程序隐藏')
  },

  // 设置登录信息
  setLoginInfo(token, userInfo) {
    this.globalData.token = token
    this.globalData.userInfo = userInfo
    this.globalData.hasLogin = true

    wx.setStorageSync('token', token)
    wx.setStorageSync('userInfo', userInfo)
  },

  // 清除登录信息
  clearLoginInfo() {
    this.globalData.token = null
    this.globalData.userInfo = null
    this.globalData.hasLogin = false

    wx.removeStorageSync('token')
    wx.removeStorageSync('userInfo')
  },

  // 设置隐私协议同意状态
  setPrivacyAgree() {
    this.globalData.hasAgreePrivacy = true
    wx.setStorageSync('hasAgreePrivacy', true)
  }
})
