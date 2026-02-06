import Taro from '@tarojs/taro'
import useUserStore from '../store/useUserStore'

const BASE_URL = 'https://www.wangjinfe.com'

/**
 * 网络请求封装
 * @param {Object} options
 */
function request(options) {
  return new Promise((resolve, reject) => {
    const { token } = useUserStore.getState()

    Taro.request({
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
          useUserStore.getState().clearLoginInfo()

          // 提示用户
          Taro.showToast({
            title: '请先登录',
            icon: 'none',
            duration: 2000
          })

          // 延迟跳转到登录页
          setTimeout(() => {
            Taro.redirectTo({
              url: '/pages/login/index'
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
          Taro.showToast({
            title: res.data.message || '请求失败',
            icon: 'none'
          })
          reject(res.data)
        }
      },
      fail: (err) => {
        Taro.showToast({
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
export function get(url, data, options = {}) {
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
export function post(url, data, options = {}) {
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
export function put(url, data, options = {}) {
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
export function del(url, data, options = {}) {
  return request({
    url,
    method: 'DELETE',
    data,
    ...options
  })
}

export { BASE_URL }
export default request
