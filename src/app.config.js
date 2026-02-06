export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/data/index',
    'pages/mine/index'
  ],
  subPackages: [
    {
      root: 'pages/login',
      pages: [
        'index'
      ]
    },
    {
      root: 'pages/webview',
      pages: [
        'index'
      ]
    }
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fff',
    navigationBarTitleText: '小程序',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#999999',
    selectedColor: '#1296db',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页',
        iconPath: 'assets/images/home.png',
        selectedIconPath: 'assets/images/home-active.png'
      },
      {
        pagePath: 'pages/data/index',
        text: '资料',
        iconPath: 'assets/images/data.png',
        selectedIconPath: 'assets/images/data-active.png'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的',
        iconPath: 'assets/images/mine.png',
        selectedIconPath: 'assets/images/mine-active.png'
      }
    ]
  },
  permission: {
    'scope.userLocation': {
      desc: '你的位置信息将用于提供更好的服务'
    },
    'scope.writePhotosAlbum': {
      desc: '需要保存图片到相册'
    },
    'scope.album': {
      desc: '需要访问相册'
    }
  },
  requiredPrivateInfos: [
    'getLocation',
    'chooseLocation',
    'chooseAddress',
    'choosePoi'
  ],
  lazyCodeLoading: 'requiredComponents'
})
