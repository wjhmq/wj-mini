// pages/login/login.js
const app = getApp()
const request = require('../../utils/request.js')

Page({
  data: {
    phone: '',
    code: '',
    countdown: 0,
    hasAgree: false
  },

  countdownTimer: null,

  onLoad(options) {
    // 可以从options中获取跳转来源等信息
    console.log('登录页面加载', options)
  },

  // 手机号输入
  handlePhoneInput(e) {
    this.setData({
      phone: e.detail.value
    })
  },

  // 验证码输入
  handleCodeInput(e) {
    this.setData({
      code: e.detail.value
    })
  },

  // 发送验证码
  sendCode() {
    const { phone, hasAgree } = this.data

    // 验证手机号
    if (!phone || phone.length !== 11) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    // 检查是否同意协议
    if (!hasAgree) {
      wx.showToast({
        title: '请先同意用户协议和隐私政策',
        icon: 'none'
      })
      return
    }

    wx.showLoading({
      title: '发送中...'
    })

    // 调用发送验证码接口
    request.post('/api/auth/send-code', { phone })
      .then(res => {
        wx.hideLoading()

        if (res.code === 200) {
          wx.showToast({
            title: '验证码已发送',
            icon: 'success'
          })

          // 开始倒计时
          this.startCountdown()
        } else {
          wx.showToast({
            title: res.message || '发送失败',
            icon: 'none'
          })
        }
      })
      .catch(err => {
        wx.hideLoading()
        console.error('发送验证码失败', err)
      })
  },

  // 开始倒计时
  startCountdown() {
    this.setData({
      countdown: 60
    })

    this.countdownTimer = setInterval(() => {
      const countdown = this.data.countdown - 1

      if (countdown <= 0) {
        clearInterval(this.countdownTimer)
        this.countdownTimer = null
      }

      this.setData({
        countdown: countdown
      })
    }, 1000)
  },

  // 登录
  handleLogin() {
    const { phone, code, hasAgree } = this.data

    // 验证
    if (!phone || phone.length !== 11) {
      wx.showToast({
        title: '请输入正确的手机号',
        icon: 'none'
      })
      return
    }

    if (!code || code.length < 4) {
      wx.showToast({
        title: '请输入验证码',
        icon: 'none'
      })
      return
    }

    if (!hasAgree) {
      wx.showToast({
        title: '请先同意用户协议和隐私政策',
        icon: 'none'
      })
      return
    }

    wx.showLoading({
      title: '登录中...'
    })

    // 调用登录接口
    request.post('/api/auth/login', { phone, code })
      .then(res => {
        wx.hideLoading()

        if (res.code === 200) {
          const { token, userInfo } = res.data

          // 保存登录信息
          app.setLoginInfo(token, userInfo)

          wx.showToast({
            title: '登录成功',
            icon: 'success'
          })

          // 延迟跳转
          setTimeout(() => {
            wx.navigateBack()
          }, 1500)
        } else {
          wx.showToast({
            title: res.message || '登录失败',
            icon: 'none'
          })
        }
      })
      .catch(err => {
        wx.hideLoading()
        console.error('登录失败', err)
      })
  },

  // 手机号快速登录
  handleQuickLogin(e) {
    const { hasAgree } = this.data

    if (!hasAgree) {
      wx.showToast({
        title: '请先同意用户协议和隐私政策',
        icon: 'none'
      })
      return
    }

    if (e.detail.errMsg === 'getPhoneNumber:ok') {
      const { code } = e.detail

      wx.showLoading({
        title: '登录中...'
      })

      // 调用快速登录接口
      request.post('/api/auth/quick-login', { code })
        .then(res => {
          wx.hideLoading()

          if (res.code === 200) {
            const { token, userInfo } = res.data

            // 保存登录信息
            app.setLoginInfo(token, userInfo)

            wx.showToast({
              title: '登录成功',
              icon: 'success'
            })

            setTimeout(() => {
              wx.navigateBack()
            }, 1500)
          } else {
            wx.showToast({
              title: res.message || '登录失败',
              icon: 'none'
            })
          }
        })
        .catch(err => {
          wx.hideLoading()
          console.error('快速登录失败', err)
        })
    } else {
      wx.showToast({
        title: '已取消授权',
        icon: 'none'
      })
    }
  },

  // 微信授权登录
  handleWechatLogin() {
    const { hasAgree } = this.data

    if (!hasAgree) {
      wx.showToast({
        title: '请先同意用户协议和隐私政策',
        icon: 'none'
      })
      return
    }

    wx.showLoading({
      title: '登录中...'
    })

    // 获取微信登录code
    wx.login({
      success: (res) => {
        if (res.code) {
          // 调用微信登录接口
          request.post('/api/auth/wechat-login', { code: res.code })
            .then(result => {
              wx.hideLoading()

              if (result.code === 200) {
                const { token, userInfo } = result.data

                // 保存登录信息
                app.setLoginInfo(token, userInfo)

                wx.showToast({
                  title: '登录成功',
                  icon: 'success'
                })

                setTimeout(() => {
                  wx.navigateBack()
                }, 1500)
              } else {
                wx.showToast({
                  title: result.message || '登录失败',
                  icon: 'none'
                })
              }
            })
            .catch(err => {
              wx.hideLoading()
              console.error('微信登录失败', err)
            })
        } else {
          wx.hideLoading()
          wx.showToast({
            title: '获取登录凭证失败',
            icon: 'none'
          })
        }
      },
      fail: () => {
        wx.hideLoading()
        wx.showToast({
          title: '登录失败',
          icon: 'none'
        })
      }
    })
  },

  // 协议勾选
  handleAgreeChange(e) {
    this.setData({
      hasAgree: e.detail.value.includes('agree')
    })
  },

  // 查看协议
  viewProtocol(e) {
    const type = e.currentTarget.dataset.type
    wx.showModal({
      title: type === 'user' ? '用户协议' : '隐私政策',
      content: '这里展示协议内容，实际使用时可以跳转到协议页面',
      showCancel: false
    })
  },

  onUnload() {
    // 清除倒计时
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
      this.countdownTimer = null
    }
  }
})
