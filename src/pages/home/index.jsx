import { useState } from 'react'
import { View, Text, Swiper, SwiperItem, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import useUserStore from '../../store/useUserStore'
import * as permission from '../../utils/permission'
import PrivacyPopup from '../../components/PrivacyPopup'
import './index.scss'

const banners = [
  { id: 1, image: 'https://via.placeholder.com/750x360/1296db/ffffff?text=Banner1' },
  { id: 2, image: 'https://via.placeholder.com/750x360/07c160/ffffff?text=Banner2' },
  { id: 3, image: 'https://via.placeholder.com/750x360/ff6146/ffffff?text=Banner3' }
]

const functions = [
  { id: 1, name: '位置', icon: '📍', color: '#1296db', action: 'location' },
  { id: 2, name: '相册', icon: '📷', color: '#07c160', action: 'album' },
  { id: 3, name: '资料', icon: '📄', color: '#ff6146', action: 'data' },
  { id: 4, name: '我的', icon: '👤', color: '#ffc300', action: 'mine' },
  { id: 5, name: '扫一扫', icon: '📱', color: '#6467f0', action: 'scan' },
  { id: 6, name: '分享', icon: '↗️', color: '#ed7b2f', action: 'share' },
  { id: 7, name: '客服', icon: '💬', color: '#10aeff', action: 'service' },
  { id: 8, name: '更多', icon: '⚙️', color: '#c9c9c9', action: 'more' }
]

const contentList = [
  {
    id: 1,
    title: '欢迎使用小程序',
    desc: '这是一个功能完整的小程序示例',
    cover: 'https://via.placeholder.com/200x150/1296db/ffffff?text=1',
    author: '管理员',
    date: '2024-01-01'
  },
  {
    id: 2,
    title: '支持H5页面嵌入',
    desc: '可以在资料页面查看H5嵌入效果',
    cover: 'https://via.placeholder.com/200x150/07c160/ffffff?text=2',
    author: '开发者',
    date: '2024-01-02'
  },
  {
    id: 3,
    title: '完整的授权功能',
    desc: '包括位置、相册等隐私授权',
    cover: 'https://via.placeholder.com/200x150/ff6146/ffffff?text=3',
    author: '产品经理',
    date: '2024-01-03'
  }
]

function Home() {
  const [showPrivacy, setShowPrivacy] = useState(false)
  const { hasAgreePrivacy, setPrivacyAgree } = useUserStore()

  // 检查隐私协议
  const checkPrivacy = () => {
    if (!hasAgreePrivacy) {
      setShowPrivacy(true)
      return false
    }
    return true
  }

  // 同意隐私协议
  const handlePrivacyAgree = () => {
    setPrivacyAgree()
    setShowPrivacy(false)
    Taro.showToast({
      title: '感谢您的信任',
      icon: 'success'
    })
  }

  // 拒绝隐私协议
  const handlePrivacyReject = () => {
    console.log('用户拒绝隐私协议')
    setShowPrivacy(false)
  }

  // 功能点击
  const handleFunction = (item) => {
    switch (item.action) {
      case 'location':
        getLocation()
        break
      case 'album':
        chooseImage()
        break
      case 'data':
        Taro.switchTab({
          url: '/pages/data/index'
        })
        break
      case 'mine':
        Taro.switchTab({
          url: '/pages/mine/index'
        })
        break
      case 'scan':
        scanCode()
        break
      case 'share':
        Taro.showToast({
          title: '请点击右上角分享',
          icon: 'none'
        })
        break
      case 'service':
        Taro.showToast({
          title: '客服功能',
          icon: 'none'
        })
        break
      case 'more':
        Taro.showToast({
          title: '更多功能',
          icon: 'none'
        })
        break
    }
  }

  // 获取位置
  const getLocation = () => {
    if (!checkPrivacy()) return

    Taro.showLoading({
      title: '获取位置中...'
    })

    permission.getLocation()
      .then(location => {
        Taro.hideLoading()
        Taro.showModal({
          title: '位置信息',
          content: `经度: ${location.longitude}\n纬度: ${location.latitude}`,
          showCancel: false
        })
      })
      .catch(err => {
        Taro.hideLoading()
        console.error('获取位置失败', err)
      })
  }

  // 选择图片
  const chooseImage = () => {
    if (!checkPrivacy()) return

    permission.chooseImage({ count: 1 })
      .then(images => {
        Taro.showModal({
          title: '选择成功',
          content: `已选择 ${images.length} 张图片`,
          showCancel: false
        })
      })
      .catch(err => {
        console.error('选择图片失败', err)
      })
  }

  // 扫码
  const scanCode = () => {
    Taro.scanCode({
      success: (res) => {
        Taro.showModal({
          title: '扫码结果',
          content: res.result,
          showCancel: false
        })
      }
    })
  }

  // 查看内容详情
  const viewContent = (id) => {
    Taro.showToast({
      title: `查看内容 ${id}`,
      icon: 'none'
    })
  }

  return (
    <ScrollView scrollY className='home-page'>
      {/* 轮播图 */}
      <View className='banner-section'>
        <Swiper
          className='banner-swiper'
          indicatorDots
          autoplay
          interval={3000}
          circular
        >
          {banners.map(banner => (
            <SwiperItem key={banner.id}>
              <Image
                src={banner.image}
                className='banner-image'
                mode='aspectFill'
              />
            </SwiperItem>
          ))}
        </Swiper>
      </View>

      {/* 功能区 */}
      <View className='function-section'>
        <View className='function-grid'>
          {functions.map(item => (
            <View
              key={item.id}
              className='function-item'
              onClick={() => handleFunction(item)}
            >
              <View className='function-icon' style={{ backgroundColor: item.color }}>
                <Text className='icon-text'>{item.icon}</Text>
              </View>
              <Text className='function-name'>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 内容列表 */}
      <View className='content-section'>
        <View className='section-header'>
          <Text className='section-title'>推荐内容</Text>
          <Text className='section-more' onClick={() => Taro.showToast({ title: '查看更多', icon: 'none' })}>
            更多 →
          </Text>
        </View>
        <View className='content-list'>
          {contentList.map(item => (
            <View
              key={item.id}
              className='content-item'
              onClick={() => viewContent(item.id)}
            >
              <Image src={item.cover} className='content-cover' mode='aspectFill' />
              <View className='content-info'>
                <Text className='content-title'>{item.title}</Text>
                <Text className='content-desc'>{item.desc}</Text>
                <View className='content-meta'>
                  <Text className='meta-text'>{item.author}</Text>
                  <Text className='meta-text'>{item.date}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 隐私协议弹窗 */}
      {showPrivacy && (
        <PrivacyPopup
          onAgree={handlePrivacyAgree}
          onReject={handlePrivacyReject}
        />
      )}
    </ScrollView>
  )
}

Home.config = {
  navigationBarTitleText: '首页'
}

export default Home
