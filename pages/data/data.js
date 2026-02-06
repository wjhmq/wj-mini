// pages/data/data.js
const app = getApp()
const bridge = require('../../utils/bridge.js')

Page({
  data: {
    // H5页面地址 - 资料页面
    h5Url: ''
  },

  webviewContext: null,

  onLoad() {
    // 构建资料页面的H5 URL
    const h5Url = this.buildH5Url()
    this.setData({
      h5Url: h5Url
    })
    console.log('加载资料页面:', h5Url)

    // 显示加载提示
    wx.showLoading({
      title: '加载中...',
      mask: true
    })
  },

  onShow() {
    // 页面显示时，向H5发送用户信息
    if (this.webviewContext) {
      bridge.sendUserInfoToH5(this.webviewContext)
    }
  },

  /**
   * 构建H5页面URL
   */
  buildH5Url() {
    const baseUrl = 'https://www.wangjinfe.com'
    const h5Path = ''

    // 添加用户信息参数
    const params = []

    if (app.globalData.token) {
      params.push(`token=${encodeURIComponent(app.globalData.token)}`)
    }

    if (app.globalData.hasLogin) {
      params.push('hasLogin=1')
    }

    if (app.globalData.userInfo) {
      params.push(`userInfo=${encodeURIComponent(JSON.stringify(app.globalData.userInfo))}`)
    }

    const url = `${baseUrl}${h5Path}${params.length > 0 ? '?' + params.join('&') : ''}`
    return url
  },

  /**
   * H5页面加载完成
   */
  handleLoad(e) {
    console.log('H5页面加载完成', e)
    wx.hideLoading()
    this.webviewContext = this.selectComponent('#webview')
    bridge.sendUserInfoToH5(this.webviewContext)
  },

  /**
   * H5页面加载失败
   */
  handleError(e) {
    console.error('H5页面加载失败', e)
    wx.hideLoading()

    const h5Url = this.data.h5Url
    let errorMsg = 'H5页面加载失败\n\n'

    // 根据不同情况给出提示
    if (!h5Url) {
      errorMsg += '错误：页面地址为空'
    } else if (!h5Url.startsWith('https://')) {
      errorMsg += '错误：必须使用HTTPS协议'
    } else {
      errorMsg += '可能原因：\n'
      errorMsg += '1. 网络连接问题\n'
      errorMsg += '2. 域名未在小程序后台配置\n'
      errorMsg += '3. H5页面不存在\n\n'
      errorMsg += `当前地址：${h5Url}`
    }

    wx.showModal({
      title: '无法打开页面',
      content: errorMsg,
      showCancel: true,
      cancelText: '返回',
      confirmText: '重试',
      success: (res) => {
        if (res.confirm) {
          // 重新加载
          this.setData({
            h5Url: ''
          }, () => {
            setTimeout(() => {
              this.setData({
                h5Url: h5Url
              })
            }, 100)
          })
        } else {
          // 返回上一页
          wx.switchTab({
            url: '/pages/home/home'
          })
        }
      }
    })
  },

  /**
   * 接收H5消息
   */
  handleMessage(e) {
    console.log('接收到H5消息', e)
    bridge.onMessageFromH5(e, (message) => {
      bridge.handleH5Request(message, this)
    })
  },

  onUnload() {
    this.webviewContext = null
  }
})
