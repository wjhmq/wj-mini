// components/privacy-popup/privacy-popup.js
Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    }
  },

  methods: {
    // 阻止穿透
    preventTouchMove() {},

    // 查看详细隐私政策
    viewDetail() {
      wx.showModal({
        title: '隐私政策',
        content: '这里可以展示完整的隐私政策内容，或者跳转到详细页面',
        showCancel: false
      })
    },

    // 不同意
    handleReject() {
      this.triggerEvent('reject')

      wx.showModal({
        title: '提示',
        content: '同意隐私政策后才能使用小程序功能',
        showCancel: false,
        confirmText: '我知道了'
      })
    },

    // 同意
    handleAgree() {
      this.triggerEvent('agree')
    }
  }
})
