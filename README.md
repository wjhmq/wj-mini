# 微信小程序项目 (Taro + React)

> 🎉 **项目已重构为 Taro + React 版本！**

这是一个基于 **Taro 3.6 + React 18** 的跨平台小程序项目，包含首页、资料（H5嵌入）、我的三个Tab页面，以及完整的登录、授权、隐私协议等功能。

## 🔄 版本说明

本项目有两个版本，通过 Git 分支管理：

- **`master` 分支**: 原生微信小程序版本（保留）
- **`taro-refactor` 分支**: Taro + React 重构版本（推荐使用）⭐

**查看当前分支**: `git branch`
**切换分支**: `git checkout taro-refactor` 或 `git checkout master`

## 📚 完整文档

- **[TARO_REFACTOR.md](./TARO_REFACTOR.md)**: Taro 重构详细技术文档 ⭐
- **[REFACTOR_SUMMARY.md](./REFACTOR_SUMMARY.md)**: 重构总结和对比分析
- **[H5_GUIDE.md](./H5_GUIDE.md)**: H5 页面打开方案
- **[API.md](./API.md)**: API 接口文档
- **[QUICK_START.md](./QUICK_START.md)**: 快速开始指南

## ✨ 重要特性：通用H5页面打开方案

本项目提供了一套完整的**原生页面打开H5页面**的解决方案，可以通过URL参数灵活打开任意H5页面，支持：
- 🎯 通过URL参数打开任意H5页面
- 🔐 自动登录检测和token注入
- 📡 小程序与H5双向通信
- 🎨 自定义页面标题和参数
- 📦 预设常用页面配置

**详细使用文档**: [H5_GUIDE.md](./H5_GUIDE.md)

## 项目结构

```
wj-mini/
├── app.js                      # 小程序入口文件
├── app.json                    # 小程序全局配置
├── app.wxss                    # 全局样式
├── project.config.json         # 项目配置
├── sitemap.json               # 站点地图配置
├── pages/                     # 页面目录
│   ├── home/                  # 首页（原生页面）
│   │   ├── home.js
│   │   ├── home.json
│   │   ├── home.wxml
│   │   └── home.wxss
│   ├── data/                  # 资料页面（H5嵌入）
│   │   ├── data.js
│   │   ├── data.json
│   │   ├── data.wxml
│   │   └── data.wxss
│   ├── mine/                  # 我的页面（原生页面）
│   │   ├── mine.js
│   │   ├── mine.json
│   │   ├── mine.wxml
│   │   └── mine.wxss
│   ├── login/                 # 登录页面
│   │   ├── login.js
│   │   ├── login.json
│   │   ├── login.wxml
│   │   └── login.wxss
│   └── webview/               # 通用H5页面容器
│       ├── webview.js
│       ├── webview.json
│       ├── webview.wxml
│       └── webview.wxss
├── components/                # 组件目录
│   └── privacy-popup/         # 隐私协议弹窗组件
│       ├── privacy-popup.js
│       ├── privacy-popup.json
│       ├── privacy-popup.wxml
│       └── privacy-popup.wxss
├── utils/                     # 工具类目录
│   ├── request.js            # 网络请求封装（含4001拦截）
│   ├── auth.js               # 登录鉴权工具
│   ├── permission.js         # 隐私权限工具（位置、相册等）
│   ├── bridge.js             # 小程序与H5通信桥接
│   └── navigator.js          # 页面跳转工具（含H5打开方法）
├── h5/                        # H5页面目录
│   └── data.html             # 资料H5页面（示例）
└── assets/                    # 资源文件目录
    └── images/               # 图片资源
        ├── home.png          # 首页图标
        ├── home-active.png   # 首页选中图标
        ├── data.png          # 资料图标
        ├── data-active.png   # 资料选中图标
        ├── mine.png          # 我的图标
        ├── mine-active.png   # 我的选中图标
        ├── logo.png          # Logo
        └── default-avatar.png # 默认头像
```

## 功能特性

### 1. 三个Tab页面
- **首页**：小程序原生页面，展示Banner、功能入口、推荐内容等
- **资料**：嵌入H5页面，支持与小程序双向通信
- **我的**：小程序原生页面，展示用户信息和功能菜单

### 2. 登录功能
- 验证码登录（手机号 + 验证码）
- 手机号快速登录（微信授权获取手机号）
- 微信授权登录
- 支持登录状态持久化

### 3. 隐私协议
- 首次使用弹出隐私协议
- 用户同意后才能使用隐私功能
- 协议状态持久化存储

### 4. 隐私授权功能
- **位置授权**：获取用户位置信息
- **相册授权**：选择图片、保存图片到相册
- 授权失败时引导用户打开设置页面

### 5. 网络请求
- 统一封装 `request.js`
- 自动添加 token 到请求头
- **4001 状态码拦截**：自动跳转登录页面
- 支持 GET、POST、PUT、DELETE 等方法

### 6. 小程序与H5通信
- 小程序向H5发送消息（用户信息、位置信息等）
- H5向小程序发送请求（获取用户信息、获取位置、跳转页面、显示提示等）
- 完整的通信桥接机制

### 7. 通用H5页面打开方案（⭐ 新特性）
- 通过URL参数灵活打开任意H5页面
- 自动注入登录信息（token、userInfo）
- 支持登录检测和自定义参数
- 预设常用页面配置，一行代码即可打开
- 详细文档：[H5_GUIDE.md](./H5_GUIDE.md)

**快速使用：**
```javascript
const navigator = require('../../utils/navigator.js')

// 打开预设页面
navigator.openH5Page('PROFILE')  // 个人资料
navigator.openH5Page('ORDER_DETAIL', { orderId: '123' })  // 订单详情

// 打开自定义H5页面
navigator.openH5({
  url: '/h5/custom.html',
  title: '自定义页面',
  needLogin: true,
  params: { id: 123 }
})
```

## 🚀 快速开始 (Taro 版本)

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

### 3. 使用微信开发者工具

1. 打开微信开发者工具
2. 选择项目根目录
3. 导入 `dist` 目录
4. 开始开发！

### 4. 生产构建

```bash
npm run build:weapp
```

详细说明请查看 **[TARO_REFACTOR.md](./TARO_REFACTOR.md)**

---

## 📖 原生版本使用说明

> 以下是原生小程序版本的说明（`master` 分支）

### 1. 配置小程序 AppID
打开 `project.config.json`，修改 `appid` 字段为你的小程序 AppID：

```json
{
  "appid": "你的小程序AppID"
}
```

### 2. 配置服务器地址
打开 `utils/request.js`，修改 `BASE_URL`：

```javascript
const BASE_URL = 'https://www.wangjinfe.com'
```

### 3. 配置H5页面地址
打开 `pages/data/data.js`，修改 H5 页面地址：

```javascript
const baseUrl = 'https://www.wangjinfe.com'
const h5Path = '/h5/data.html'
```

注意：
- H5页面必须部署到服务器上（HTTPS）
- 需要在小程序后台配置业务域名
- 本地开发时可以使用微信开发者工具的"不校验合法域名"选项

### 4. 准备图片资源
在 `assets/images/` 目录下准备以下图片：
- `home.png` / `home-active.png` - 首页Tab图标（建议尺寸：81x81px）
- `data.png` / `data-active.png` - 资料Tab图标
- `mine.png` / `mine-active.png` - 我的Tab图标
- `logo.png` - 应用Logo（建议尺寸：200x200px）
- `default-avatar.png` - 默认头像（建议尺寸：200x200px）

或者使用在线图片地址替代本地图片。

### 5. 服务端接口
需要实现以下接口：

#### 登录相关
```
POST /api/auth/send-code      # 发送验证码
POST /api/auth/login          # 验证码登录
POST /api/auth/quick-login    # 手机号快速登录
POST /api/auth/wechat-login   # 微信授权登录
```

#### 用户相关
```
GET /api/user/info            # 获取用户信息（需要登录）
```

#### 响应格式
```json
{
  "code": 200,
  "message": "成功",
  "data": {
    "token": "xxxxx",
    "userInfo": {
      "id": 1,
      "nickname": "用户昵称",
      "avatar": "头像URL"
    }
  }
}
```

#### 4001 状态码
当接口返回状态码 `4001` 时，小程序会自动跳转到登录页面。

### 6. 小程序配置
在微信公众平台小程序后台配置：

1. **服务器域名**：
   - request合法域名：`https://www.wangjinfe.com`
   - uploadFile合法域名：`https://www.wangjinfe.com`
   - downloadFile合法域名：`https://www.wangjinfe.com`

2. **业务域名**：
   - 将H5页面的域名配置为业务域名

3. **隐私设置**：
   - 勾选需要使用的隐私接口（位置信息、相册等）

## 核心功能说明

### 1. 隐私协议弹框
首次打开首页时会弹出隐私协议，用户同意后才能使用隐私功能（位置、相册等）。

```javascript
// 使用方式
<privacy-popup show="{{showPrivacy}}" bind:agree="handlePrivacyAgree" bind:reject="handlePrivacyReject" />
```

### 2. 登录检查
在需要登录的功能中使用：

```javascript
const auth = require('../../utils/auth.js')

// 检查是否已登录
if (!auth.checkLogin()) {
  return // 未登录会自动跳转到登录页
}

// 已登录，继续执行业务逻辑
```

### 3. 网络请求
```javascript
const request = require('../../utils/request.js')

// GET 请求
request.get('/api/user/info').then(res => {
  console.log(res)
})

// POST 请求
request.post('/api/auth/login', {
  phone: '13800138000',
  code: '123456'
}).then(res => {
  console.log(res)
})
```

### 4. 隐私授权
```javascript
const permission = require('../../utils/permission.js')

// 获取位置
permission.getLocation().then(location => {
  console.log(location.latitude, location.longitude)
})

// 选择图片
permission.chooseImage({ count: 1 }).then(images => {
  console.log(images)
})

// 保存图片到相册
permission.saveImageToAlbum(filePath).then(() => {
  console.log('保存成功')
})
```

### 5. 小程序与H5通信
在小程序中：

```javascript
const bridge = require('../../utils/bridge.js')

// 发送用户信息到H5
bridge.sendUserInfoToH5(this.webviewContext)

// 发送位置信息到H5
bridge.sendLocationToH5(this.webviewContext, location)

// 监听来自H5的消息
handleMessage(e) {
  bridge.onMessageFromH5(e, (message) => {
    bridge.handleH5Request(message, this)
  })
}
```

在H5页面中：

```javascript
// 向小程序发送消息
wx.miniProgram.postMessage({
  data: {
    action: 'getUserInfo'
  }
})

// 监听来自小程序的消息
window.addEventListener('message', function(event) {
  console.log(event.data)
})
```

## 注意事项

1. **H5页面跨域**：H5页面需要部署到HTTPS服务器，并在小程序后台配置业务域名
2. **图片资源**：需要准备Tab图标和其他必要图片，或使用在线图片
3. **服务端接口**：需要实现对应的服务端接口
4. **AppID配置**：需要配置真实的小程序AppID
5. **开发调试**：开发时可以勾选"不校验合法域名"选项
6. **隐私接口**：使用隐私接口前需要在小程序后台配置并通过审核

## 开发调试

1. 使用微信开发者工具打开项目
2. 在"详情 > 本地设置"中勾选：
   - 不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书
   - ES6 转 ES5
   - 增强编译
3. 点击"编译"即可预览

## 部署上线

1. 准备好所有图片资源
2. 部署H5页面到HTTPS服务器
3. 配置小程序后台的服务器域名和业务域名
4. 完成隐私接口配置
5. 在微信开发者工具中点击"上传"
6. 在小程序后台提交审核

## 技术支持

如有问题，请联系开发者。
