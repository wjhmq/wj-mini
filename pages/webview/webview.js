// pages/webview/webview.js
const app = getApp()
const bridge = require('../../utils/bridge.js')
const auth = require('../../utils/auth.js')

Page({
  data: {
    h5Url: '',
    pageTitle: 'H5页面'
  },

  webviewContext: null,

  onLoad(options) {
    console.log('webview页面参数:', options)

    // 获取URL参数
    const { url, title, needLogin, params } = options

    // 检查是否需要登录
    if (needLogin === '1' || needLogin === 'true') {
      if (!auth.checkLogin()) {
        // 未登录，跳转到登录页
        return
      }
    }

    // 设置页面标题
    if (title) {
      this.setData({
        pageTitle: decodeURIComponent(title)
      })
      wx.setNavigationBarTitle({
        title: decodeURIComponent(title)
      })
    }

    // 构建完整的H5 URL
    if (url) {
      const h5Url = this.buildH5Url(decodeURIComponent(url), params)
      this.setData({
        h5Url: h5Url
      })
      console.log('加载H5页面:', h5Url)
    } else {
      wx.showModal({
        title: '错误',
        content: '缺少必要的URL参数',
        showCancel: false,
        success: () => {
          wx.navigateBack()
        }
      })
    }
  },

  onShow() {
    // 页面显示时，向H5发送用户信息
    if (this.webviewContext) {
      bridge.sendUserInfoToH5(this.webviewContext)
    }
  },

  /**
   * 构建H5页面URL
   * @param {string} url - H5页面地址
   * @param {string} params - 额外参数（JSON字符串）
   */
  buildH5Url(url, params) {
    // 判断URL是否是完整地址
    let fullUrl = url
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      // 相对路径，拼接基础URL
      const baseUrl = 'https://www.wangjinfe.com'
      fullUrl = baseUrl + (url.startsWith('/') ? url : '/' + url)
    }

    // 添加用户信息参数
    const urlParams = []

    // 添加token
    if (app.globalData.token) {
      urlParams.push(`token=${encodeURIComponent(app.globalData.token)}`)
    }

    // 添加登录状态
    if (app.globalData.hasLogin) {
      urlParams.push('hasLogin=1')
    }

    // 添加用户信息
    if (app.globalData.userInfo) {
      urlParams.push(`userInfo=${encodeURIComponent(JSON.stringify(app.globalData.userInfo))}`)
    }

    // 添加自定义参数
    if (params) {
      try {
        const customParams = JSON.parse(decodeURIComponent(params))
        Object.keys(customParams).forEach(key => {
          urlParams.push(`${key}=${encodeURIComponent(customParams[key])}`)
        })
      } catch (e) {
        console.error('解析自定义参数失败', e)
      }
    }

    // 拼接参数
    if (urlParams.length > 0) {
      const separator = fullUrl.includes('?') ? '&' : '?'
      fullUrl = fullUrl + separator + urlParams.join('&')
    }

    return fullUrl
  },

  /**
   * H5页面加载完成
   */
  handleLoad(e) {
    console.log('H5页面加载完成', e)

    // 获取webview实例用于通信
    this.webviewContext = this.selectComponent('#webview')

    // 向H5发送初始化数据
    bridge.sendUserInfoToH5(this.webviewContext)
  },

  /**
   * H5页面加载失败
   */
  handleError(e) {
    console.error('H5页面加载失败', e)
    wx.showModal({
      title: '加载失败',
      content: 'H5页面加载失败，请检查网络连接或联系客服',
      confirmText: '返回',
      showCancel: false,
      success: () => {
        wx.navigateBack()
      }
    })
  },

  /**
   * 接收H5消息
   */
  handleMessage(e) {
    console.log('接收到H5消息', e)

    bridge.onMessageFromH5(e, (message) => {
      // 处理来自H5的请求
      bridge.handleH5Request(message, this)
    })
  },

  /**
   * 页面分享
   */
  onShareAppMessage() {
    return {
      title: this.data.pageTitle,
      path: `/pages/webview/webview?url=${encodeURIComponent(this.data.h5Url)}`
    }
  },

  onUnload() {
    this.webviewContext = null
  }
})
