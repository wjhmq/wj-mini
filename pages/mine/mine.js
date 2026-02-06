// pages/mine/mine.js
const app = getApp()
const auth = require('../../utils/auth.js')
const request = require('../../utils/request.js')

Page({
  data: {
    hasLogin: false,
    userInfo: null
  },

  onLoad() {
    this.checkLoginStatus()
  },

  onShow() {
    this.checkLoginStatus()

    // 如果已登录，加载用户数据
    if (app.globalData.hasLogin) {
      this.loadUserData()
    }
  },

  // 检查登录状态
  checkLoginStatus() {
    this.setData({
      hasLogin: app.globalData.hasLogin,
      userInfo: app.globalData.userInfo
    })
  },

  // 加载用户数据
  loadUserData() {
    wx.showLoading({
      title: '加载中...',
      mask: true
    })

    // 请求用户信息
    request.get('/api/user/info')
      .then(res => {
        wx.hideLoading()

        if (res.code === 200) {
          const userInfo = res.data

          // 更新全局用户信息
          app.globalData.userInfo = userInfo
          wx.setStorageSync('userInfo', userInfo)

          this.setData({
            userInfo: userInfo
          })
        }
      })
      .catch(err => {
        wx.hideLoading()
        console.error('加载用户数据失败', err)

        // 如果是4001错误，会在request中自动处理跳转登录
        // 其他错误只是打印日志，不影响页面显示
      })
  },

  // 去登录
  goLogin() {
    wx.navigateTo({
      url: '/pages/login/login'
    })
  },

  // 菜单项点击
  handleMenuItem(e) {
    const action = e.currentTarget.dataset.action

    // 需要登录的功能
    const needLoginActions = ['profile', 'order', 'favorite']

    if (needLoginActions.includes(action) && !auth.checkLogin()) {
      return
    }

    switch (action) {
      case 'profile':
        wx.showToast({
          title: '个人资料',
          icon: 'none'
        })
        break

      case 'order':
        wx.showToast({
          title: '我的订单',
          icon: 'none'
        })
        break

      case 'favorite':
        wx.showToast({
          title: '我的收藏',
          icon: 'none'
        })
        break

      case 'setting':
        wx.showToast({
          title: '设置',
          icon: 'none'
        })
        break

      case 'about':
        wx.showModal({
          title: '关于我们',
          content: '这是一个功能完整的小程序示例\n版本号: 1.0.0',
          showCancel: false
        })
        break
    }
  },

  // 退出登录
  handleLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除登录信息
          app.clearLoginInfo()

          // 更新页面状态
          this.setData({
            hasLogin: false,
            userInfo: null
          })

          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          })
        }
      }
    })
  }
})
