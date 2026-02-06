# Taro + React 重构说明

## 📋 项目概述

本项目已从原生微信小程序重构为基于 **Taro 3.6 + React 18** 的跨平台小程序项目。

### 技术栈

- **框架**: Taro 3.6.31
- **UI 层**: React 18.2
- **状态管理**: Zustand 4.4
- **构建工具**: Webpack 5
- **语言**: JavaScript (支持 TypeScript)
- **样式**: Sass

## 🏗 项目结构

```
wj-mini/
├── config/                    # Taro 配置文件
│   ├── index.js              # 主配置（包含分包配置）
│   ├── dev.js                # 开发环境配置
│   └── prod.js               # 生产环境配置
│
├── src/                       # 源代码目录
│   ├── app.config.js         # 小程序全局配置
│   ├── app.jsx               # 应用入口组件
│   ├── app.scss              # 全局样式
│   │
│   ├── pages/                # 页面目录
│   │   ├── home/            # 首页（主包）
│   │   ├── data/            # 资料页（主包，web-view）
│   │   ├── mine/            # 我的页面（主包）
│   │   ├── login/           # 登录页（分包）
│   │   └── webview/         # 通用 web-view 页（分包）
│   │
│   ├── components/          # 公共组件
│   │   └── PrivacyPopup/   # 隐私协议弹窗
│   │
│   ├── store/               # 状态管理
│   │   └── useUserStore.js # 用户状态 Store
│   │
│   ├── utils/               # 工具类
│   │   ├── request.js      # 网络请求封装
│   │   ├── permission.js   # 权限管理
│   │   └── bridge.js       # H5 通信桥接
│   │
│   ├── assets/              # 静态资源
│   │   └── images/         # 图片资源
│   │
│   └── h5/                  # H5 页面（用于 web-view）
│
├── dist/                     # 编译输出目录（.gitignore）
├── package.json             # 项目依赖
├── babel.config.js          # Babel 配置
├── tsconfig.json            # TypeScript 配置
├── .eslintrc.js             # ESLint 配置
└── project.config.json      # 微信开发者工具配置
```

## 🎯 主包与分包设计

### 主包 (Main Package)
包含应用的核心功能和 TabBar 页面：
- **home**: 首页
- **data**: 资料页（web-view 嵌入）
- **mine**: 我的页面

### 分包 (Sub Packages)

#### 1. login 分包
- **页面**: `/pages/login/index`
- **功能**: 用户登录、注册
- **加载时机**: 按需加载（用户点击登录时）

#### 2. webview 分包
- **页面**: `/pages/webview/index`
- **功能**: 通用 web-view 容器
- **加载时机**: 按需加载（需要打开外部链接时）

### 分包优势
1. **减小主包体积**: 主包只包含核心功能，首次加载更快
2. **按需加载**: 分包页面只在需要时才下载
3. **突破 2MB 限制**: 小程序主包不能超过 2MB，使用分包可以让整个小程序达到 20MB
4. **独立更新**: 分包可以独立更新，不影响主包

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
# 或
yarn install
```

### 2. 开发模式

```bash
# 微信小程序
npm run dev:weapp

# H5
npm run dev:h5
```

### 3. 生产构建

```bash
# 微信小程序
npm run build:weapp

# H5
npm run build:h5
```

### 4. 运行项目

1. 使用微信开发者工具打开项目根目录
2. 选择 `dist` 目录作为小程序目录
3. 确保已配置 AppID（在 `project.config.json` 中）
4. 点击"编译"运行

## 📦 核心功能模块

### 1. 状态管理 (Zustand)

```javascript
import useUserStore from '@/store/useUserStore'

function MyComponent() {
  const { userInfo, token, hasLogin, setLoginInfo, clearLoginInfo } = useUserStore()

  // 使用状态...
}
```

**优势**:
- 轻量级（相比 Redux）
- API 简单易用
- 完美的 TypeScript 支持
- 无需 Provider 包裹

### 2. 网络请求

```javascript
import { get, post, put, del } from '@/utils/request'

// GET 请求
const data = await get('/api/user/info')

// POST 请求
const result = await post('/api/auth/login', { phone, code })
```

**特性**:
- 自动添加 Authorization 头
- 401/4001 自动跳转登录
- 统一错误处理
- 支持请求拦截

### 3. 权限管理

```javascript
import * as permission from '@/utils/permission'

// 获取位置
const location = await permission.getLocation()

// 选择图片
const images = await permission.chooseImage({ count: 1 })

// 保存图片到相册
await permission.saveImageToAlbum(filePath)
```

### 4. H5 通信桥接

```javascript
import * as bridge from '@/utils/bridge'

// 向 H5 发送用户信息
bridge.sendUserInfoToH5(webviewContext)

// 处理 H5 请求
bridge.handleH5Request(message, context)
```

## 🔄 与原生小程序的差异

### API 调用方式

**原生:**
```javascript
wx.request({ ... })
wx.showToast({ ... })
```

**Taro:**
```javascript
import Taro from '@tarojs/taro'

Taro.request({ ... })
Taro.showToast({ ... })
```

### 组件引入

**原生 (WXML):**
```xml
<view class="container">
  <text>Hello</text>
</view>
```

**Taro (JSX):**
```jsx
import { View, Text } from '@tarojs/components'

<View className='container'>
  <Text>Hello</Text>
</View>
```

### 样式绑定

**原生:**
```xml
<view class="box {{active ? 'active' : ''}}"></view>
```

**Taro:**
```jsx
<View className={`box ${active ? 'active' : ''}`}></View>
```

### 事件处理

**原生:**
```xml
<button bindtap="handleClick" data-id="{{id}}">Click</button>
```

**Taro:**
```jsx
<Button onClick={() => handleClick(id)}>Click</Button>
```

## 🎨 样式开发

### 使用 Sass

```scss
.home-page {
  background-color: #f5f5f5;

  .banner-section {
    height: 360rpx;

    .banner-image {
      width: 100%;
      height: 100%;
    }
  }
}
```

### 尺寸单位

Taro 会自动将 `rpx` 转换为对应平台的单位：
- 小程序: `rpx`
- H5: `rem`

## 🔧 配置说明

### 分包配置 (src/app.config.js)

```javascript
export default defineAppConfig({
  // 主包页面（TabBar 页面必须在主包）
  pages: [
    'pages/home/index',      // 首页 - TabBar 页面
    'pages/data/index',      // 资料页 - TabBar 页面
    'pages/mine/index'       // 我的页面 - TabBar 页面
  ],

  // 分包配置
  subPackages: [
    {
      root: 'pages/login',    // 登录分包根目录
      pages: [
        'index'               // 登录页面，完整路径: /pages/login/index
      ]
    },
    {
      root: 'pages/webview',  // webview 分包根目录
      pages: [
        'index'               // webview 页面，完整路径: /pages/webview/index
      ]
    }
  ],

  // TabBar 配置（只能使用主包页面）
  tabBar: {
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
  }
})
```

**配置说明：**
- `pages`: 主包页面列表，第一个页面为启动页
- `subPackages[].root`: 分包的根目录
- `subPackages[].pages`: 该分包下的页面列表（相对于 root）
- `tabBar.list[].pagePath`: 必须是主包中的页面路径

### 页面路由说明

#### 主包页面路径
```javascript
// 跳转到主包页面
Taro.navigateTo({
  url: '/pages/home/index'
})

// 切换 TabBar 页面（只能用 switchTab）
Taro.switchTab({
  url: '/pages/data/index'
})
```

#### 分包页面路径
```javascript
// 跳转到登录页（分包页面）
// 首次访问会自动下载 login 分包
Taro.navigateTo({
  url: '/pages/login/index'
})

// 跳转到 webview 页面（分包页面）
Taro.navigateTo({
  url: '/pages/webview/index?url=https://example.com'
})
```

**路径规则：**
- 主包页面：`/pages/{页面名}/index`
- 分包页面：`/{分包根目录}/index`
- 路径中**不包含** `.jsx` 或 `.js` 后缀
- TabBar 页面跳转必须使用 `Taro.switchTab()`

### 代码分割 (config/index.js)

```javascript
webpackChain(chain) {
  chain.merge({
    optimization: {
      splitChunks: {
        cacheGroups: {
          common: {
            name: 'common',
            minChunks: 2,
            priority: 1
          },
          vendors: {
            name: 'vendors',
            test: module => /[\\/]node_modules[\\/]/.test(module.resource),
            priority: 10
          }
        }
      }
    }
  })
}
```

## 📱 跨平台支持

虽然目前主要针对微信小程序，但基于 Taro 的架构，可以轻松扩展到：
- 支付宝小程序
- 百度小程序
- 字节跳动小程序
- QQ 小程序
- H5
- React Native

只需调整配置和平台特定代码即可。

## 🐛 常见问题

### 1. 如何使用分包？

**跳转到分包页面:**
```javascript
// 使用 navigateTo
Taro.navigateTo({
  url: '/pages/login/index'
})

// 分包页面会在首次访问时自动下载
```

### 2. 如何预加载分包？

```javascript
// app.config.js
export default {
  preloadRule: {
    'pages/home/index': {
      network: 'all',
      packages: ['login']
    }
  }
}
```

### 3. web-view 页面无法打开？

确保：
1. 域名已在微信小程序后台配置为**业务域名**
2. 域名支持 HTTPS
3. 域名已完成 ICP 备案

### 4. 如何查看包大小？

```bash
# 构建后查看
npm run build:weapp

# 查看 dist 目录大小
du -sh dist/
```

## 📈 性能优化建议

### 1. 图片优化
- 使用 WebP 格式
- 压缩图片大小
- 懒加载图片

### 2. 代码优化
- 按需加载组件
- 使用 React.memo 优化渲染
- 避免过深的组件嵌套

### 3. 分包策略
- 首页需要的功能放主包
- 低频功能放分包
- 独立功能模块放独立分包

### 4. 缓存策略
- 使用 Storage 缓存数据
- 合理设置 HTTP 缓存
- 使用 Zustand 持久化状态

## 🔗 相关链接

- [Taro 官方文档](https://docs.taro.zone/)
- [Zustand 文档](https://github.com/pmndrs/zustand)
- [微信小程序官方文档](https://developers.weixin.qq.com/miniprogram/dev/framework/)
- [React 官方文档](https://react.dev/)

## 📝 更新日志

### v2.0.0 (2024-01-01)
- ✅ 从原生小程序重构为 Taro + React
- ✅ 实现主包和分包架构
- ✅ 集成 Zustand 状态管理
- ✅ 迁移所有页面和组件
- ✅ 优化代码结构和性能

## 👥 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📄 License

MIT
