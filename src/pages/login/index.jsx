import { useState } from 'react'
import { View, Text, Input, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import useUserStore from '../../store/useUserStore'
import { post } from '../../utils/request'
import './index.scss'

function Login() {
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [countdown, setCountdown] = useState(0)
  const { setLoginInfo } = useUserStore()

  // 发送验证码
  const sendCode = () => {
    if (!phone) {
      Taro.showToast({
        title: '请输入手机号',
        icon: 'none'
      })
      return
    }

    if (!/^1[3-9]\d{9}$/.test(phone)) {
      Taro.showToast({
        title: '手机号格式不正确',
        icon: 'none'
      })
      return
    }

    if (countdown > 0) {
      return
    }

    Taro.showLoading({
      title: '发送中...'
    })

    post('/api/auth/sendCode', { phone })
      .then(res => {
        Taro.hideLoading()

        if (res.code === 200) {
          Taro.showToast({
            title: '验证码已发送',
            icon: 'success'
          })

          // 开始倒计时
          setCountdown(60)
          const timer = setInterval(() => {
            setCountdown(prev => {
              if (prev <= 1) {
                clearInterval(timer)
                return 0
              }
              return prev - 1
            })
          }, 1000)
        } else {
          Taro.showToast({
            title: res.message || '发送失败',
            icon: 'none'
          })
        }
      })
      .catch(err => {
        Taro.hideLoading()
        console.error('发送验证码失败', err)
      })
  }

  // 登录
  const handleLogin = () => {
    if (!phone) {
      Taro.showToast({
        title: '请输入手机号',
        icon: 'none'
      })
      return
    }

    if (!code) {
      Taro.showToast({
        title: '请输入验证码',
        icon: 'none'
      })
      return
    }

    Taro.showLoading({
      title: '登录中...'
    })

    post('/api/auth/login', { phone, code })
      .then(res => {
        Taro.hideLoading()

        if (res.code === 200) {
          const { token, userInfo } = res.data

          // 保存登录信息
          setLoginInfo(token, userInfo)

          Taro.showToast({
            title: '登录成功',
            icon: 'success'
          })

          // 延迟返回
          setTimeout(() => {
            Taro.navigateBack()
          }, 1500)
        } else {
          Taro.showToast({
            title: res.message || '登录失败',
            icon: 'none'
          })
        }
      })
      .catch(err => {
        Taro.hideLoading()
        console.error('登录失败', err)
      })
  }

  // 微信快速登录
  const handleWxLogin = () => {
    Taro.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        console.log('获取用户信息成功', res)

        Taro.showLoading({
          title: '登录中...'
        })

        Taro.login({
          success: (loginRes) => {
            post('/api/auth/wxLogin', {
              code: loginRes.code,
              userInfo: res.userInfo
            })
              .then(loginResult => {
                Taro.hideLoading()

                if (loginResult.code === 200) {
                  const { token, userInfo } = loginResult.data

                  // 保存登录信息
                  setLoginInfo(token, userInfo)

                  Taro.showToast({
                    title: '登录成功',
                    icon: 'success'
                  })

                  // 延迟返回
                  setTimeout(() => {
                    Taro.navigateBack()
                  }, 1500)
                } else {
                  Taro.showToast({
                    title: loginResult.message || '登录失败',
                    icon: 'none'
                  })
                }
              })
              .catch(err => {
                Taro.hideLoading()
                console.error('微信登录失败', err)
              })
          },
          fail: () => {
            Taro.hideLoading()
            Taro.showToast({
              title: '获取登录凭证失败',
              icon: 'none'
            })
          }
        })
      },
      fail: () => {
        Taro.showToast({
          title: '您拒绝了授权',
          icon: 'none'
        })
      }
    })
  }

  return (
    <View className='login-page'>
      <View className='login-container'>
        <View className='login-header'>
          <Text className='login-title'>欢迎登录</Text>
          <Text className='login-subtitle'>请输入手机号登录</Text>
        </View>

        <View className='login-form'>
          {/* 手机号输入 */}
          <View className='form-item'>
            <Text className='form-label'>手机号</Text>
            <Input
              className='form-input'
              type='number'
              maxlength={11}
              placeholder='请输入手机号'
              value={phone}
              onInput={(e) => setPhone(e.detail.value)}
            />
          </View>

          {/* 验证码输入 */}
          <View className='form-item'>
            <Text className='form-label'>验证码</Text>
            <View className='code-input-wrapper'>
              <Input
                className='form-input'
                type='number'
                maxlength={6}
                placeholder='请输入验证码'
                value={code}
                onInput={(e) => setCode(e.detail.value)}
              />
              <View
                className={`code-btn ${countdown > 0 ? 'disabled' : ''}`}
                onClick={sendCode}
              >
                <Text className='code-btn-text'>
                  {countdown > 0 ? `${countdown}s` : '获取验证码'}
                </Text>
              </View>
            </View>
          </View>

          {/* 登录按钮 */}
          <Button className='login-btn' onClick={handleLogin}>
            登录
          </Button>

          {/* 分隔线 */}
          <View className='divider'>
            <View className='divider-line'></View>
            <Text className='divider-text'>或</Text>
            <View className='divider-line'></View>
          </View>

          {/* 微信登录 */}
          <Button className='wx-login-btn' onClick={handleWxLogin}>
            <Text className='wx-icon'>🔐</Text>
            <Text>微信快速登录</Text>
          </Button>
        </View>

        {/* 协议文本 */}
        <View className='agreement'>
          <Text className='agreement-text'>
            登录即表示同意
            <Text className='agreement-link'>《用户协议》</Text>
            和
            <Text className='agreement-link'>《隐私政策》</Text>
          </Text>
        </View>
      </View>
    </View>
  )
}

Login.config = {
  navigationBarTitleText: '登录'
}

export default Login
