// utils/bridge.js - 小程序与H5通信桥接

/**
 * 小程序向 H5 发送消息
 * @param {Object} webviewContext - web-view 组件实例
 * @param {Object} data - 要发送的数据
 */
function postMessageToH5(webviewContext, data) {
  if (!webviewContext) {
    console.error('webview context is null')
    return
  }

  webviewContext.postMessage({
    data: {
      type: 'miniprogram',
      timestamp: Date.now(),
      ...data
    }
  })
  console.log('发送消息到H5:', data)
}

/**
 * 监听来自 H5 的消息
 * @param {Object} event - bindmessage 事件对象
 * @param {Function} callback - 回调函数
 */
function onMessageFromH5(event, callback) {
  const { detail } = event
  console.log('收到H5消息:', detail)

  if (detail && detail.data && Array.isArray(detail.data)) {
    // 微信小程序的 web-view message 事件会把消息放在数组中
    detail.data.forEach(msg => {
      if (typeof callback === 'function') {
        callback(msg)
      }
    })
  }
}

/**
 * 向 H5 发送用户信息
 * @param {Object} webviewContext
 */
function sendUserInfoToH5(webviewContext) {
  const app = getApp()
  postMessageToH5(webviewContext, {
    action: 'userInfo',
    userInfo: app.globalData.userInfo,
    token: app.globalData.token,
    hasLogin: app.globalData.hasLogin
  })
}

/**
 * 向 H5 发送位置信息
 * @param {Object} webviewContext
 * @param {Object} location
 */
function sendLocationToH5(webviewContext, location) {
  postMessageToH5(webviewContext, {
    action: 'location',
    location: location
  })
}

/**
 * 通知 H5 登录状态变化
 * @param {Object} webviewContext
 * @param {boolean} hasLogin
 */
function notifyLoginStatusToH5(webviewContext, hasLogin) {
  postMessageToH5(webviewContext, {
    action: 'loginStatusChange',
    hasLogin: hasLogin
  })
}

/**
 * 处理来自 H5 的请求
 * @param {Object} message - H5 发送的消息
 * @param {Object} context - 页面上下文
 */
function handleH5Request(message, context) {
  const { action, data } = message

  switch (action) {
    case 'getUserInfo':
      // H5 请求获取用户信息
      if (context.webviewContext) {
        sendUserInfoToH5(context.webviewContext)
      }
      break

    case 'getLocation':
      // H5 请求获取位置信息
      const permission = require('./permission.js')
      permission.getLocation()
        .then(location => {
          if (context.webviewContext) {
            sendLocationToH5(context.webviewContext, location)
          }
        })
        .catch(err => {
          console.error('获取位置失败', err)
        })
      break

    case 'navigateTo':
      // H5 请求跳转页面
      if (data && data.url) {
        wx.navigateTo({
          url: data.url
        })
      }
      break

    case 'navigateBack':
      // H5 请求返回上一页
      wx.navigateBack()
      break

    case 'showToast':
      // H5 请求显示提示
      if (data && data.title) {
        wx.showToast({
          title: data.title,
          icon: data.icon || 'none',
          duration: data.duration || 2000
        })
      }
      break

    case 'showModal':
      // H5 请求显示弹窗
      if (data) {
        wx.showModal({
          title: data.title || '提示',
          content: data.content || '',
          success: (res) => {
            if (context.webviewContext) {
              postMessageToH5(context.webviewContext, {
                action: 'modalResult',
                confirm: res.confirm
              })
            }
          }
        })
      }
      break

    case 'chooseImage':
      // H5 请求选择图片
      const permissionUtil = require('./permission.js')
      permissionUtil.chooseImage(data || {})
        .then(images => {
          if (context.webviewContext) {
            postMessageToH5(context.webviewContext, {
              action: 'imageSelected',
              images: images
            })
          }
        })
        .catch(err => {
          console.error('选择图片失败', err)
        })
      break

    default:
      console.log('未知的 H5 请求:', action)
  }
}

module.exports = {
  postMessageToH5,
  onMessageFromH5,
  sendUserInfoToH5,
  sendLocationToH5,
  notifyLoginStatusToH5,
  handleH5Request
}
