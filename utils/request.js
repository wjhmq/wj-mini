// utils/request.js
const app = getApp()
const BASE_URL = 'https://www.wangjinfe.com'

/**
 * 网络请求封装
 * @param {Object} options
 */
function request(options) {
  return new Promise((resolve, reject) => {
    const token = app.globalData.token

    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      success: (res) => {
        // 状态码 4001 表示未登录或登录过期
        if (res.statusCode === 4001 || res.data.code === 4001) {
          // 清除登录信息
          app.clearLoginInfo()

          // 提示用户
          wx.showToast({
            title: '请先登录',
            icon: 'none',
            duration: 2000
          })

          // 延迟跳转到登录页
          setTimeout(() => {
            wx.redirectTo({
              url: '/pages/login/login'
            })
          }, 2000)

          reject({
            code: 4001,
            message: '未登录'
          })
          return
        }

        // 请求成功
        if (res.statusCode === 200) {
          resolve(res.data)
        } else {
          // 其他错误状态码
          wx.showToast({
            title: res.data.message || '请求失败',
            icon: 'none'
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        wx.showToast({
          title: '网络请求失败',
          icon: 'none'
        })
        reject(err)
      }
    })
  })
}

/**
 * GET 请求
 */
function get(url, data, options = {}) {
  return request({
    url,
    method: 'GET',
    data,
    ...options
  })
}

/**
 * POST 请求
 */
function post(url, data, options = {}) {
  return request({
    url,
    method: 'POST',
    data,
    ...options
  })
}

/**
 * PUT 请求
 */
function put(url, data, options = {}) {
  return request({
    url,
    method: 'PUT',
    data,
    ...options
  })
}

/**
 * DELETE 请求
 */
function del(url, data, options = {}) {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  })
}

module.exports = {
  request,
  get,
  post,
  put,
  del,
  BASE_URL
}
