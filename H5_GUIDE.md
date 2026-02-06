# H5页面打开方案指南

## 方案概述

本项目提供了一套完整的原生小程序打开H5页面的解决方案，支持通过URL参数灵活地打开任意H5页面，实现了小程序与H5的无缝集成。

## 核心特性

1. **通用webview页面**：统一的H5页面容器
2. **灵活的参数传递**：支持URL、标题、登录状态、自定义参数
3. **双向通信**：小程序与H5页面可以互相通信
4. **自动登录检测**：支持设置页面是否需要登录
5. **便捷的工具类**：封装了常用的跳转方法

## 架构设计

```
原生小程序页面
    ↓
调用 navigator.openH5()
    ↓
跳转到 pages/webview/webview
    ↓
解析URL参数
    ↓
加载H5页面 + 自动注入用户信息
    ↓
建立双向通信
```

## 使用方法

### 1. 基础用法 - 直接调用

```javascript
const navigator = require('../../utils/navigator.js')

// 打开完整URL的H5页面
navigator.openH5({
  url: 'https://www.example.com/page.html',
  title: '页面标题'
})

// 打开相对路径的H5页面（会自动拼接baseUrl）
navigator.openH5({
  url: '/h5/detail.html',
  title: '详情页'
})

// 打开需要登录的H5页面
navigator.openH5({
  url: '/h5/profile.html',
  title: '个人资料',
  needLogin: true
})

// 传递自定义参数
navigator.openH5({
  url: '/h5/detail.html',
  title: '商品详情',
  params: {
    id: 123,
    type: 'product'
  }
})
```

### 2. 预设页面配置

在 `utils/navigator.js` 中已经预设了常用页面配置：

```javascript
const H5_PAGES = {
  DETAIL: {
    url: '/h5/detail.html',
    title: '详情',
    needLogin: false
  },
  PROFILE: {
    url: '/h5/profile.html',
    title: '个人资料',
    needLogin: true
  },
  // ... 更多预设页面
}
```

使用预设页面：

```javascript
const navigator = require('../../utils/navigator.js')

// 打开预设页面
navigator.openH5Page('DETAIL', { id: 123 })
navigator.openH5Page('PROFILE')
navigator.openH5Page('ORDER_DETAIL', { orderId: 'ORD123' })
```

### 3. 在页面中的完整示例

```javascript
// pages/mine/mine.js
const navigator = require('../../utils/navigator.js')

Page({
  // 打开个人资料
  openProfile() {
    navigator.openH5Page('PROFILE')
  },

  // 打开订单详情
  openOrderDetail(orderId) {
    navigator.openH5Page('ORDER_DETAIL', { orderId: orderId })
  },

  // 打开自定义H5页面
  openCustomPage() {
    navigator.openH5({
      url: 'https://www.example.com/custom.html',
      title: '自定义页面',
      needLogin: true,
      params: {
        source: 'miniprogram',
        userId: this.data.userId
      }
    })
  }
})
```

### 4. WXML中调用示例

```xml
<!-- pages/mine/mine.wxml -->
<view class="menu-item" bindtap="openProfile">
  <text>个人资料</text>
</view>

<view class="menu-item" bindtap="openOrderList">
  <text>我的订单</text>
</view>
```

## 参数说明

### openH5(options)

| 参数 | 类型 | 必填 | 说明 |
|-----|------|-----|------|
| url | String | 是 | H5页面地址（完整URL或相对路径） |
| title | String | 否 | 页面标题 |
| needLogin | Boolean | 否 | 是否需要登录，默认false |
| params | Object | 否 | 自定义参数对象 |

### H5页面接收参数

H5页面可以通过URL参数接收以下信息：

**自动注入的参数：**
- `token`: 用户登录token
- `hasLogin`: 登录状态（0或1）
- `userInfo`: 用户信息（JSON字符串）

**自定义参数：**
- 通过 `params` 传递的所有参数都会添加到URL中

**示例URL：**
```
https://www.wangjinfe.com/h5/detail.html?
  token=xxx&
  hasLogin=1&
  userInfo=%7B%22id%22%3A1%7D&
  id=123&
  type=product
```

## H5页面通信

### H5接收小程序消息

```javascript
// H5页面代码
window.addEventListener('message', function(event) {
  const data = event.data

  if (data.action === 'userInfo') {
    console.log('收到用户信息:', data.userInfo)
    console.log('Token:', data.token)
  }
})
```

### H5向小程序发送消息

```javascript
// H5页面代码
// 需要引入微信 JS-SDK
wx.miniProgram.postMessage({
  data: {
    action: 'getUserInfo'  // 请求获取用户信息
  }
})

wx.miniProgram.postMessage({
  data: {
    action: 'getLocation'  // 请求获取位置
  }
})

wx.miniProgram.postMessage({
  data: {
    action: 'navigateTo',
    data: {
      url: '/pages/home/home'  // 跳转到小程序页面
    }
  }
})

wx.miniProgram.postMessage({
  data: {
    action: 'showToast',
    data: {
      title: 'Hello',
      icon: 'success'
    }
  }
})
```

## 完整的实际应用示例

### 示例1：订单列表跳转订单详情

```javascript
// pages/order/order.js
const navigator = require('../../utils/navigator.js')

Page({
  data: {
    orderList: []
  },

  // 查看订单详情
  viewOrderDetail(e) {
    const orderId = e.currentTarget.dataset.id

    navigator.openH5({
      url: '/h5/order-detail.html',
      title: '订单详情',
      needLogin: true,
      params: {
        orderId: orderId
      }
    })
  }
})
```

```xml
<!-- pages/order/order.wxml -->
<view wx:for="{{orderList}}" wx:key="id"
      bindtap="viewOrderDetail"
      data-id="{{item.id}}">
  <text>订单号：{{item.orderNo}}</text>
</view>
```

### 示例2：我的页面菜单

```javascript
// pages/mine/mine.js
const navigator = require('../../utils/navigator.js')

Page({
  // 菜单项点击
  handleMenuItem(e) {
    const action = e.currentTarget.dataset.action

    switch (action) {
      case 'profile':
        navigator.openH5Page('PROFILE')
        break

      case 'order':
        navigator.openH5Page('ORDER_LIST')
        break

      case 'address':
        navigator.openH5Page('ADDRESS')
        break

      case 'coupon':
        navigator.openH5Page('COUPON')
        break

      case 'help':
        navigator.openH5Page('HELP_CENTER')
        break

      case 'about':
        navigator.openH5Page('ABOUT')
        break
    }
  }
})
```

### 示例3：文章详情页

```javascript
// pages/article/article.js
const navigator = require('../../utils/navigator.js')

Page({
  // 查看文章详情
  viewArticle(articleId) {
    navigator.openH5({
      url: '/h5/article.html',
      title: '文章详情',
      needLogin: false,
      params: {
        id: articleId,
        source: 'list'
      }
    })
  }
})
```

## 预设页面列表

以下是已预设的H5页面配置，可以直接使用：

| 页面名称 | 页面Key | 是否需要登录 | 用途 |
|---------|---------|------------|------|
| 详情页 | DETAIL | ❌ | 通用详情页 |
| 用户协议 | USER_AGREEMENT | ❌ | 注册/登录时查看 |
| 隐私政策 | PRIVACY_POLICY | ❌ | 隐私声明 |
| 帮助中心 | HELP_CENTER | ❌ | 帮助文档 |
| 个人资料 | PROFILE | ✅ | 用户信息编辑 |
| 订单详情 | ORDER_DETAIL | ✅ | 订单详细信息 |
| 客服中心 | CUSTOMER_SERVICE | ❌ | 在线客服 |
| 优惠券 | COUPON | ✅ | 优惠券列表 |
| 地址管理 | ADDRESS | ✅ | 收货地址 |
| 设置 | SETTINGS | ✅ | 系统设置 |
| 关于我们 | ABOUT | ❌ | 公司介绍 |

## 添加新的预设页面

在 `utils/navigator.js` 中添加：

```javascript
const H5_PAGES = {
  // 现有配置...

  // 新增配置
  MY_NEW_PAGE: {
    url: '/h5/my-new-page.html',
    title: '新页面',
    needLogin: true  // 是否需要登录
  }
}
```

使用：
```javascript
navigator.openH5Page('MY_NEW_PAGE', { id: 123 })
```

## 注意事项

### 1. H5页面域名配置

H5页面必须部署到HTTPS服务器，并在小程序后台配置业务域名：

1. 登录小程序后台
2. 开发 > 开发管理 > 开发设置 > 业务域名
3. 添加你的H5域名：`https://www.wangjinfe.com`
4. 下载校验文件并上传到服务器根目录

### 2. 开发调试

开发时可以在微信开发者工具中勾选：
- "不校验合法域名、web-view（业务域名）、TLS版本以及HTTPS证书"

### 3. URL编码

传递的URL和参数会自动进行编码，不需要手动处理。

### 4. 登录检测

设置 `needLogin: true` 后，如果用户未登录会自动跳转到登录页。

### 5. 页面栈限制

小程序页面栈最多10层，超过会跳转失败。如果已经有很多页面，可以使用 `redirectToH5` 替代 `openH5`：

```javascript
navigator.redirectToH5({
  url: '/h5/page.html',
  title: '页面'
})
```

### 6. TabBar页面

TabBar页面无法使用 `navigateTo`，只能使用 `switchTab`。资料页作为TabBar页面，已经单独处理。

## 最佳实践

### 1. 统一使用 navigator 工具类

```javascript
// ✅ 推荐
const navigator = require('../../utils/navigator.js')
navigator.openH5Page('DETAIL', { id: 123 })

// ❌ 不推荐
wx.navigateTo({
  url: '/pages/webview/webview?url=...'
})
```

### 2. 使用预设配置

对于常用页面，建议添加到预设配置中，便于维护：

```javascript
// ✅ 推荐
navigator.openH5Page('PROFILE')

// ❌ 不推荐（每次都要写完整配置）
navigator.openH5({
  url: '/h5/profile.html',
  title: '个人资料',
  needLogin: true
})
```

### 3. 参数校验

传递参数前进行校验：

```javascript
viewDetail(id) {
  if (!id) {
    wx.showToast({
      title: '参数错误',
      icon: 'none'
    })
    return
  }

  navigator.openH5Page('DETAIL', { id: id })
}
```

### 4. 错误处理

```javascript
try {
  navigator.openH5({
    url: someUrl,
    title: someTitle
  })
} catch (error) {
  console.error('打开H5页面失败', error)
  wx.showToast({
    title: '页面打开失败',
    icon: 'none'
  })
}
```

## 完整的H5页面模板

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>页面标题</title>
  <script src="https://res.wx.qq.com/open/js/jweixin-1.6.0.js"></script>
</head>
<body>
  <div id="app">
    <!-- 页面内容 -->
  </div>

  <script>
    // 解析URL参数
    function getUrlParams() {
      const params = {}
      const search = window.location.search.substring(1)
      if (search) {
        search.split('&').forEach(param => {
          const [key, value] = param.split('=')
          params[key] = decodeURIComponent(value)
        })
      }
      return params
    }

    // 获取参数
    const params = getUrlParams()
    const token = params.token
    const hasLogin = params.hasLogin === '1'
    const userInfo = params.userInfo ? JSON.parse(params.userInfo) : null
    const customId = params.id  // 自定义参数

    console.log('Token:', token)
    console.log('登录状态:', hasLogin)
    console.log('用户信息:', userInfo)
    console.log('自定义ID:', customId)

    // 监听来自小程序的消息
    window.addEventListener('message', function(event) {
      const data = event.data
      console.log('收到小程序消息:', data)

      if (data.action === 'userInfo') {
        // 更新用户信息
      }
    })

    // 向小程序发送消息
    function sendMessage(action, data) {
      wx.miniProgram.postMessage({
        data: {
          action: action,
          data: data
        }
      })
    }

    // 示例：请求获取用户信息
    sendMessage('getUserInfo')

    // 示例：请求跳转页面
    sendMessage('navigateTo', { url: '/pages/home/home' })
  </script>
</body>
</html>
```

## 常见问题

### Q1: H5页面显示空白？
A: 检查以下几点：
1. H5页面是否部署到HTTPS服务器
2. 是否配置了业务域名
3. 开发时是否勾选"不校验业务域名"
4. 检查H5页面是否有JavaScript错误

### Q2: 无法接收到小程序传递的参数？
A: 在H5页面中使用 `getUrlParams()` 解析URL参数，注意参数需要 `decodeURIComponent` 解码。

### Q3: 小程序与H5无法通信？
A: 确保H5页面引入了微信JS-SDK，并正确使用 `wx.miniProgram.postMessage` 发送消息。

### Q4: 页面跳转失败？
A: 检查页面栈层数是否超过10层，如果是可以使用 `redirectToH5` 或 `backToHome` 先清空页面栈。

## 总结

这套H5打开方案具有以下优势：

1. **统一管理**：所有H5页面通过统一的webview页面打开
2. **灵活配置**：支持完整URL和相对路径
3. **参数传递**：自动注入用户信息，支持自定义参数
4. **登录检测**：自动检测登录状态
5. **便捷使用**：封装了常用方法，开发更高效
6. **双向通信**：小程序与H5可以互相通信
7. **易于维护**：预设配置便于统一管理

通过这套方案，可以轻松实现小程序与H5页面的无缝集成！
