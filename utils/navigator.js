// utils/navigator.js - 页面跳转工具类

/**
 * 打开H5页面（通用webview页面）
 * @param {Object} options
 * @param {string} options.url - H5页面地址（完整URL或相对路径）
 * @param {string} options.title - 页面标题（可选）
 * @param {boolean} options.needLogin - 是否需要登录（可选，默认false）
 * @param {Object} options.params - 额外参数（可选）
 *
 * @example
 * // 打开完整URL
 * navigator.openH5({
 *   url: 'https://www.example.com/page.html',
 *   title: '页面标题'
 * })
 *
 * // 打开相对路径（自动拼接baseUrl）
 * navigator.openH5({
 *   url: '/h5/detail.html',
 *   title: '详情页面',
 *   needLogin: true,
 *   params: { id: 123 }
 * })
 */
function openH5(options) {
  const { url, title, needLogin, params } = options

  if (!url) {
    console.error('openH5: 缺少url参数')
    return
  }

  // 构建跳转URL
  const queryParams = []

  // 必需参数：H5页面地址
  queryParams.push(`url=${encodeURIComponent(url)}`)

  // 可选参数：页面标题
  if (title) {
    queryParams.push(`title=${encodeURIComponent(title)}`)
  }

  // 可选参数：是否需要登录
  if (needLogin) {
    queryParams.push('needLogin=1')
  }

  // 可选参数：额外参数
  if (params && typeof params === 'object') {
    queryParams.push(`params=${encodeURIComponent(JSON.stringify(params))}`)
  }

  // 跳转到通用webview页面
  const targetUrl = `/pages/webview/webview?${queryParams.join('&')}`

  wx.navigateTo({
    url: targetUrl,
    fail: (err) => {
      console.error('跳转失败', err)
      wx.showToast({
        title: '页面跳转失败',
        icon: 'none'
      })
    }
  })
}

/**
 * 打开H5页面（重定向方式）
 * 使用场景：需要关闭当前页面再打开H5
 */
function redirectToH5(options) {
  const { url, title, needLogin, params } = options

  if (!url) {
    console.error('redirectToH5: 缺少url参数')
    return
  }

  const queryParams = []
  queryParams.push(`url=${encodeURIComponent(url)}`)

  if (title) {
    queryParams.push(`title=${encodeURIComponent(title)}`)
  }

  if (needLogin) {
    queryParams.push('needLogin=1')
  }

  if (params && typeof params === 'object') {
    queryParams.push(`params=${encodeURIComponent(JSON.stringify(params))}`)
  }

  const targetUrl = `/pages/webview/webview?${queryParams.join('&')}`

  wx.redirectTo({
    url: targetUrl,
    fail: (err) => {
      console.error('重定向失败', err)
    }
  })
}

/**
 * 预设的H5页面配置
 * 可以在这里预先配置常用的H5页面
 */
const H5_PAGES = {
  // 详情页
  DETAIL: {
    url: '/h5/detail.html',
    title: '详情',
    needLogin: false
  },
  // 用户协议
  USER_AGREEMENT: {
    url: '/h5/agreement.html',
    title: '用户协议',
    needLogin: false
  },
  // 隐私政策
  PRIVACY_POLICY: {
    url: '/h5/privacy.html',
    title: '隐私政策',
    needLogin: false
  },
  // 帮助中心
  HELP_CENTER: {
    url: '/h5/help.html',
    title: '帮助中心',
    needLogin: false
  },
  // 个人资料
  PROFILE: {
    url: '/h5/profile.html',
    title: '个人资料',
    needLogin: true
  },
  // 订单详情
  ORDER_DETAIL: {
    url: '/h5/order-detail.html',
    title: '订单详情',
    needLogin: true
  },
  // 客服中心
  CUSTOMER_SERVICE: {
    url: '/h5/customer-service.html',
    title: '客服中心',
    needLogin: false
  },
  // 优惠券
  COUPON: {
    url: '/h5/coupon.html',
    title: '优惠券',
    needLogin: true
  },
  // 地址管理
  ADDRESS: {
    url: '/h5/address.html',
    title: '地址管理',
    needLogin: true
  },
  // 设置
  SETTINGS: {
    url: '/h5/settings.html',
    title: '设置',
    needLogin: true
  },
  // 关于我们
  ABOUT: {
    url: '/h5/about.html',
    title: '关于我们',
    needLogin: false
  }
}

/**
 * 通过预设配置打开H5页面
 * @param {string} pageName - 页面名称（H5_PAGES中的key）
 * @param {Object} params - 额外参数（可选）
 *
 * @example
 * navigator.openH5Page('DETAIL', { id: 123 })
 * navigator.openH5Page('USER_AGREEMENT')
 */
function openH5Page(pageName, params) {
  const config = H5_PAGES[pageName]

  if (!config) {
    console.error(`openH5Page: 未找到预设页面配置 ${pageName}`)
    return
  }

  openH5({
    ...config,
    params
  })
}

/**
 * 跳转到登录页
 */
function toLogin() {
  wx.navigateTo({
    url: '/pages/login/login'
  })
}

/**
 * 跳转到首页
 */
function toHome() {
  wx.switchTab({
    url: '/pages/home/home'
  })
}

/**
 * 跳转到资料页
 */
function toData() {
  wx.switchTab({
    url: '/pages/data/data'
  })
}

/**
 * 跳转到我的页面
 */
function toMine() {
  wx.switchTab({
    url: '/pages/mine/mine'
  })
}

/**
 * 返回上一页
 * @param {number} delta - 返回的页面数，默认1
 */
function back(delta = 1) {
  wx.navigateBack({
    delta: delta
  })
}

/**
 * 返回首页（关闭所有页面）
 */
function backToHome() {
  wx.reLaunch({
    url: '/pages/home/home'
  })
}

module.exports = {
  openH5,
  redirectToH5,
  openH5Page,
  H5_PAGES,
  toLogin,
  toHome,
  toData,
  toMine,
  back,
  backToHome
}
