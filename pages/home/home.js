// pages/home/home.js
const app = getApp()
const auth = require('../../utils/auth.js')

Page({
  data: {
    showPrivacy: false,
    banners: [
      { id: 1, image: 'https://via.placeholder.com/750x360/1296db/ffffff?text=Banner1' },
      { id: 2, image: 'https://via.placeholder.com/750x360/07c160/ffffff?text=Banner2' },
      { id: 3, image: 'https://via.placeholder.com/750x360/ff6146/ffffff?text=Banner3' }
    ],
    functions: [
      { id: 1, name: '位置', icon: '📍', color: '#1296db', action: 'location' },
      { id: 2, name: '相册', icon: '📷', color: '#07c160', action: 'album' },
      { id: 3, name: '资料', icon: '📄', color: '#ff6146', action: 'data' },
      { id: 4, name: '我的', icon: '👤', color: '#ffc300', action: 'mine' },
      { id: 5, name: '扫一扫', icon: '📱', color: '#6467f0', action: 'scan' },
      { id: 6, name: '分享', icon: '↗️', color: '#ed7b2f', action: 'share' },
      { id: 7, name: '客服', icon: '💬', color: '#10aeff', action: 'service' },
      { id: 8, name: '更多', icon: '⚙️', color: '#c9c9c9', action: 'more' }
    ],
    contentList: [
      {
        id: 1,
        title: '欢迎使用小程序1111',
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
  },

  onLoad() {
    // 检查是否需要显示隐私协议
    if (!auth.checkPrivacyAgree()) {
      this.setData({
        showPrivacy: true
      })
    }
  },

  onShow() {
    console.log('首页显示')
  },

  // 同意隐私协议
  handlePrivacyAgree() {
    app.setPrivacyAgree()
    this.setData({
      showPrivacy: false
    })

    wx.showToast({
      title: '感谢您的信任',
      icon: 'success'
    })
  },

  // 拒绝隐私协议
  handlePrivacyReject() {
    console.log('用户拒绝隐私协议')
  },

  // 功能点击
  handleFunction(e) {
    const item = e.currentTarget.dataset.item

    switch (item.action) {
      case 'location':
        this.getLocation()
        break
      case 'album':
        this.chooseImage()
        break
      case 'data':
        wx.switchTab({
          url: '/pages/data/data'
        })
        break
      case 'mine':
        wx.switchTab({
          url: '/pages/mine/mine'
        })
        break
      case 'scan':
        this.scanCode()
        break
      case 'share':
        wx.showToast({
          title: '请点击右上角分享',
          icon: 'none'
        })
        break
      case 'service':
        wx.showToast({
          title: '客服功能',
          icon: 'none'
        })
        break
      case 'more':
        wx.showToast({
          title: '更多功能',
          icon: 'none'
        })
        break
    }
  },

  // 获取位置
  getLocation() {
    // 检查隐私协议
    if (!auth.checkPrivacyAgree()) {
      this.setData({ showPrivacy: true })
      return
    }

    const permission = require('../../utils/permission.js')

    wx.showLoading({
      title: '获取位置中...'
    })

    permission.getLocation()
      .then(location => {
        wx.hideLoading()
        wx.showModal({
          title: '位置信息',
          content: `经度: ${location.longitude}\n纬度: ${location.latitude}`,
          showCancel: false
        })
      })
      .catch(err => {
        wx.hideLoading()
        console.error('获取位置失败', err)
      })
  },

  // 选择图片
  chooseImage() {
    // 检查隐私协议
    if (!auth.checkPrivacyAgree()) {
      this.setData({ showPrivacy: true })
      return
    }

    const permission = require('../../utils/permission.js')

    permission.chooseImage({ count: 1 })
      .then(images => {
        wx.showModal({
          title: '选择成功',
          content: `已选择 ${images.length} 张图片`,
          showCancel: false
        })
      })
      .catch(err => {
        console.error('选择图片失败', err)
      })
  },

  // 扫码
  scanCode() {
    wx.scanCode({
      success: (res) => {
        wx.showModal({
          title: '扫码结果',
          content: res.result,
          showCancel: false
        })
      }
    })
  },

  // 查看更多
  viewMore() {
    wx.showToast({
      title: '查看更多内容',
      icon: 'none'
    })
  },

  // 查看内容详情
  viewContent(e) {
    const id = e.currentTarget.dataset.id
    wx.showToast({
      title: `查看内容 ${id}`,
      icon: 'none'
    })
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '欢迎使用小程序',
      path: '/pages/home/home'
    }
  }
})
