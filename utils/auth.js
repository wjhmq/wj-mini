// utils/auth.js
const app = getApp()

/**
 * 检查是否需要登录，如果未登录则跳转到登录页
 * @param {boolean} showToast 是否显示提示
 * @returns {boolean} 是否已登录
 */
function checkLogin(showToast = true) {
  if (!app.globalData.hasLogin) {
    if (showToast) {
      wx.showToast({
        title: '请先登录',
        icon: 'none',
        duration: 2000
      })
    }

    setTimeout(() => {
      wx.navigateTo({
        url: '/pages/login/login'
      })
    }, showToast ? 2000 : 0)

    return false
  }
  return true
}

/**
 * 获取用户信息
 */
function getUserInfo() {
  return app.globalData.userInfo
}

/**
 * 获取 token
 */
function getToken() {
  return app.globalData.token
}

/**
 * 检查是否已同意隐私协议
 */
function checkPrivacyAgree() {
  return app.globalData.hasAgreePrivacy
}

module.exports = {
  checkLogin,
  getUserInfo,
  getToken,
  checkPrivacyAgree
}
