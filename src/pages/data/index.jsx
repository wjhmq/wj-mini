import { useState, useRef, useEffect } from 'react'
import { View, WebView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import useUserStore from '../../store/useUserStore'
import * as bridge from '../../utils/bridge'
import './index.scss'

function Data() {
  const [h5Url, setH5Url] = useState('')
  const webviewRef = useRef(null)
  const { token, hasLogin, userInfo } = useUserStore()

  useEffect(() => {
    // 构建H5页面URL
    const url = buildH5Url()
    setH5Url(url)
    console.log('加载资料页面:', url)

    // 显示加载提示
    Taro.showLoading({
      title: '加载中...',
      mask: true
    })
  }, [])

  // 构建H5页面URL
  const buildH5Url = () => {
    const baseUrl = 'https://www.wangjinfe.com'
    const h5Path = ''

    // 添加用户信息参数
    const params = []

    if (token) {
      params.push(`token=${encodeURIComponent(token)}`)
    }

    if (hasLogin) {
      params.push('hasLogin=1')
    }

    if (userInfo) {
      params.push(`userInfo=${encodeURIComponent(JSON.stringify(userInfo))}`)
    }

    const url = `${baseUrl}${h5Path}${params.length > 0 ? '?' + params.join('&') : ''}`
    return url
  }

  // H5页面加载完成
  const handleLoad = (e) => {
    console.log('H5页面加载完成', e)
    Taro.hideLoading()

    // 向H5发送用户信息
    if (webviewRef.current) {
      bridge.sendUserInfoToH5(webviewRef.current)
    }
  }

  // H5页面加载失败
  const handleError = (e) => {
    console.error('H5页面加载失败', e)
    Taro.hideLoading()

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

    Taro.showModal({
      title: '无法打开页面',
      content: errorMsg,
      showCancel: true,
      cancelText: '返回',
      confirmText: '重试',
      success: (res) => {
        if (res.confirm) {
          // 重新加载
          setH5Url('')
          setTimeout(() => {
            setH5Url(buildH5Url())
          }, 100)
        } else {
          // 返回首页
          Taro.switchTab({
            url: '/pages/home/index'
          })
        }
      }
    })
  }

  // 接收H5消息
  const handleMessage = (e) => {
    console.log('接收到H5消息', e)
    bridge.onMessageFromH5(e, (message) => {
      bridge.handleH5Request(message, {
        webviewContext: webviewRef.current
      })
    })
  }

  return (
    <View className='data-page'>
      {h5Url && (
        <WebView
          ref={webviewRef}
          src={h5Url}
          onMessage={handleMessage}
          onLoad={handleLoad}
          onError={handleError}
        />
      )}
    </View>
  )
}

Data.config = {
  navigationBarTitleText: '资料'
}

export default Data
