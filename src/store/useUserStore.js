import { create } from 'zustand'
import Taro from '@tarojs/taro'

const useUserStore = create((set, get) => ({
  // 用户信息
  userInfo: null,
  token: null,
  hasLogin: false,
  hasAgreePrivacy: false,

  // 初始化：从本地存储加载数据
  init: () => {
    const token = Taro.getStorageSync('token')
    const userInfo = Taro.getStorageSync('userInfo')
    const hasAgreePrivacy = Taro.getStorageSync('hasAgreePrivacy')

    set({
      token: token || null,
      userInfo: userInfo || null,
      hasLogin: !!(token && userInfo),
      hasAgreePrivacy: hasAgreePrivacy || false
    })
  },

  // 设置登录信息
  setLoginInfo: (token, userInfo) => {
    set({
      token,
      userInfo,
      hasLogin: true
    })
    Taro.setStorageSync('token', token)
    Taro.setStorageSync('userInfo', userInfo)
  },

  // 清除登录信息
  clearLoginInfo: () => {
    set({
      token: null,
      userInfo: null,
      hasLogin: false
    })
    Taro.removeStorageSync('token')
    Taro.removeStorageSync('userInfo')
  },

  // 设置隐私协议同意状态
  setPrivacyAgree: () => {
    set({ hasAgreePrivacy: true })
    Taro.setStorageSync('hasAgreePrivacy', true)
  },

  // 更新用户信息
  updateUserInfo: (userInfo) => {
    set({ userInfo })
    Taro.setStorageSync('userInfo', userInfo)
  }
}))

export default useUserStore
