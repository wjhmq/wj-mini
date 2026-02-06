import { useState, useEffect } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import useUserStore from '../../store/useUserStore'
import { get } from '../../utils/request'
import './index.scss'

const menuList = [
  { id: 1, name: '个人资料', icon: '👤', action: 'profile', needLogin: true },
  { id: 2, name: '我的订单', icon: '📦', action: 'order', needLogin: true },
  { id: 3, name: '我的收藏', icon: '⭐', action: 'favorite', needLogin: true },
  { id: 4, name: '设置', icon: '⚙️', action: 'setting', needLogin: false },
  { id: 5, name: '关于我们', icon: 'ℹ️', action: 'about', needLogin: false }
]

function Mine() {
  const { hasLogin, userInfo, clearLoginInfo, updateUserInfo } = useUserStore()

  useDidShow(() => {
    // 如果已登录，加载用户数据
    if (hasLogin) {
      loadUserData()
    }
  })

  // 加载用户数据
  const loadUserData = () => {
    Taro.showLoading({
      title: '加载中...',
      mask: true
    })

    get('/api/user/info')
      .then(res => {
        Taro.hideLoading()

        if (res.code === 200) {
          updateUserInfo(res.data)
        }
      })
      .catch(err => {
        Taro.hideLoading()
        console.error('加载用户数据失败', err)
      })
  }

  // 去登录
  const goLogin = () => {
    Taro.navigateTo({
      url: '/pages/login/index'
    })
  }

  // 菜单项点击
  const handleMenuItem = (item) => {
    // 需要登录的功能
    if (item.needLogin && !hasLogin) {
      Taro.showModal({
        title: '提示',
        content: '请先登录',
        confirmText: '去登录',
        success: (res) => {
          if (res.confirm) {
            goLogin()
          }
        }
      })
      return
    }

    switch (item.action) {
      case 'profile':
        Taro.showToast({
          title: '个人资料',
          icon: 'none'
        })
        break

      case 'order':
        Taro.showToast({
          title: '我的订单',
          icon: 'none'
        })
        break

      case 'favorite':
        Taro.showToast({
          title: '我的收藏',
          icon: 'none'
        })
        break

      case 'setting':
        Taro.showToast({
          title: '设置',
          icon: 'none'
        })
        break

      case 'about':
        Taro.showModal({
          title: '关于我们',
          content: '这是一个基于 Taro + React 的小程序\n版本号: 2.0.0',
          showCancel: false
        })
        break
    }
  }

  // 退出登录
  const handleLogout = () => {
    Taro.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          clearLoginInfo()
          Taro.showToast({
            title: '已退出登录',
            icon: 'success'
          })
        }
      }
    })
  }

  return (
    <ScrollView scrollY className='mine-page'>
      {/* 用户信息区域 */}
      <View className='user-section'>
        {hasLogin ? (
          <View className='user-info'>
            <Image
              src={userInfo?.avatar || 'https://via.placeholder.com/150/1296db/ffffff?text=User'}
              className='user-avatar'
              mode='aspectFill'
            />
            <View className='user-details'>
              <Text className='user-name'>{userInfo?.nickname || '用户'}</Text>
              <Text className='user-phone'>{userInfo?.phone || '未绑定手机号'}</Text>
            </View>
          </View>
        ) : (
          <View className='user-info user-info-guest' onClick={goLogin}>
            <Image
              src='https://via.placeholder.com/150/cccccc/ffffff?text=Guest'
              className='user-avatar'
              mode='aspectFill'
            />
            <View className='user-details'>
              <Text className='user-name'>点击登录</Text>
              <Text className='user-phone'>登录后享受更多服务</Text>
            </View>
            <Text className='login-arrow'>→</Text>
          </View>
        )}
      </View>

      {/* 菜单列表 */}
      <View className='menu-section'>
        {menuList.map(item => (
          <View
            key={item.id}
            className='menu-item'
            onClick={() => handleMenuItem(item)}
          >
            <View className='menu-left'>
              <Text className='menu-icon'>{item.icon}</Text>
              <Text className='menu-name'>{item.name}</Text>
            </View>
            <Text className='menu-arrow'>→</Text>
          </View>
        ))}
      </View>

      {/* 退出登录按钮 */}
      {hasLogin && (
        <View className='logout-section'>
          <View className='logout-btn' onClick={handleLogout}>
            <Text className='logout-text'>退出登录</Text>
          </View>
        </View>
      )}
    </ScrollView>
  )
}

Mine.config = {
  navigationBarTitleText: '我的'
}

export default Mine
