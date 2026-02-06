# 项目结构说明

```
wj-mini/                                   # 项目根目录
│
├── 📄 配置文件
│   ├── app.js                            # 小程序入口逻辑
│   ├── app.json                          # 小程序全局配置（页面、窗口、TabBar等）
│   ├── app.wxss                          # 全局样式表
│   ├── project.config.json               # 项目配置文件（AppID、编译设置等）
│   └── sitemap.json                      # 站点地图配置（SEO）
│
├── 📖 文档
│   ├── README.md                         # 项目说明文档
│   ├── API.md                            # API接口文档
│   ├── QUICK_START.md                    # 快速开始指南
│   └── PROJECT_STRUCTURE.md              # 本文件 - 项目结构说明
│
├── 📱 pages/                             # 页面目录
│   │
│   ├── home/                             # 首页（Tab 1 - 原生页面）
│   │   ├── home.js                       # 页面逻辑
│   │   ├── home.json                     # 页面配置
│   │   ├── home.wxml                     # 页面结构
│   │   └── home.wxss                     # 页面样式
│   │
│   ├── data/                             # 资料页（Tab 2 - H5嵌入页面）
│   │   ├── data.js                       # 页面逻辑（web-view控制）
│   │   ├── data.json                     # 页面配置
│   │   ├── data.wxml                     # 页面结构（web-view组件）
│   │   └── data.wxss                     # 页面样式
│   │
│   ├── mine/                             # 我的页面（Tab 3 - 原生页面）
│   │   ├── mine.js                       # 页面逻辑（用户信息、菜单等）
│   │   ├── mine.json                     # 页面配置
│   │   ├── mine.wxml                     # 页面结构
│   │   └── mine.wxss                     # 页面样式
│   │
│   └── login/                            # 登录页面
│       ├── login.js                      # 登录逻辑（验证码、快速登录等）
│       ├── login.json                    # 页面配置
│       ├── login.wxml                    # 登录表单
│       └── login.wxss                    # 登录样式
│
├── 🧩 components/                        # 组件目录
│   │
│   └── privacy-popup/                    # 隐私协议弹窗组件
│       ├── privacy-popup.js              # 组件逻辑
│       ├── privacy-popup.json            # 组件配置
│       ├── privacy-popup.wxml            # 组件结构
│       └── privacy-popup.wxss            # 组件样式
│
├── 🛠 utils/                             # 工具类目录
│   │
│   ├── request.js                        # 网络请求封装
│   │   ├── request()                     # 通用请求方法
│   │   ├── get()                         # GET请求
│   │   ├── post()                        # POST请求
│   │   ├── put()                         # PUT请求
│   │   ├── del()                         # DELETE请求
│   │   └── 4001拦截                       # 自动跳转登录
│   │
│   ├── auth.js                           # 登录鉴权工具
│   │   ├── checkLogin()                  # 检查登录状态
│   │   ├── getUserInfo()                 # 获取用户信息
│   │   ├── getToken()                    # 获取Token
│   │   └── checkPrivacyAgree()           # 检查隐私协议
│   │
│   ├── permission.js                     # 隐私权限工具
│   │   ├── requestLocation()             # 请求位置权限
│   │   ├── getLocation()                 # 获取位置信息
│   │   ├── requestAlbum()                # 请求相册权限
│   │   ├── chooseImage()                 # 选择图片
│   │   └── saveImageToAlbum()            # 保存图片到相册
│   │
│   └── bridge.js                         # 小程序与H5通信桥接
│       ├── postMessageToH5()             # 小程序 → H5
│       ├── onMessageFromH5()             # H5 → 小程序
│       ├── sendUserInfoToH5()            # 发送用户信息
│       ├── sendLocationToH5()            # 发送位置信息
│       ├── notifyLoginStatusToH5()       # 通知登录状态
│       └── handleH5Request()             # 处理H5请求
│
├── 🌐 h5/                                # H5页面目录
│   │
│   └── data.html                         # 资料H5页面
│       ├── 用户信息展示
│       ├── 小程序通信演示
│       ├── 功能按钮（获取用户信息、位置、图片等）
│       └── 通信日志记录
│
└── 🖼 assets/                            # 资源文件目录
    │
    └── images/                           # 图片资源
        ├── README.md                     # 图片资源说明
        ├── home.png                      # 首页图标（未选中）
        ├── home-active.png               # 首页图标（选中）
        ├── data.png                      # 资料图标（未选中）
        ├── data-active.png               # 资料图标（选中）
        ├── mine.png                      # 我的图标（未选中）
        ├── mine-active.png               # 我的图标（选中）
        ├── logo.png                      # 应用Logo
        └── default-avatar.png            # 默认头像
```

## 文件说明

### 核心配置文件

#### app.js
小程序入口文件，包含：
- `globalData`: 全局数据（用户信息、Token、登录状态等）
- `onLaunch()`: 小程序启动时执行
- `setLoginInfo()`: 设置登录信息
- `clearLoginInfo()`: 清除登录信息
- `setPrivacyAgree()`: 设置隐私协议同意状态

#### app.json
小程序全局配置，包含：
- `pages`: 页面路径列表
- `window`: 窗口表现（导航栏、背景等）
- `tabBar`: 底部Tab配置
- `permission`: 权限描述
- `requiredPrivateInfos`: 隐私接口声明

#### project.config.json
项目配置文件，包含：
- `appid`: 小程序AppID
- `projectname`: 项目名称
- `setting`: 编译设置（ES6转ES5、增强编译等）

### 页面文件

每个页面包含4个文件：
- `.js`: 页面逻辑（数据、事件处理）
- `.json`: 页面配置（标题、组件引用等）
- `.wxml`: 页面结构（类似HTML）
- `.wxss`: 页面样式（类似CSS）

### 工具类文件

#### request.js - 网络请求
- 统一封装 wx.request
- 自动添加 Authorization 头
- 4001 状态码自动拦截并跳转登录
- 提供 GET/POST/PUT/DELETE 快捷方法

#### auth.js - 登录鉴权
- 检查登录状态
- 获取用户信息和Token
- 检查隐私协议同意状态

#### permission.js - 隐私权限
- 位置权限请求和获取
- 相册权限请求
- 图片选择和保存
- 授权失败引导用户打开设置

#### bridge.js - 通信桥接
- 小程序向H5发送消息
- 监听来自H5的消息
- 处理各种H5请求（获取信息、跳转页面、显示提示等）

### H5页面

#### data.html
完整的H5页面，包含：
- 用户信息展示
- 与小程序通信的演示功能
- 通信日志记录
- 多种功能按钮（获取用户信息、位置、选择图片等）

## 数据流向

### 登录流程
```
用户操作 → login页面 → request.js → 服务端API
         ↓
    返回token和userInfo
         ↓
    app.setLoginInfo() → 保存到globalData和Storage
         ↓
    返回上一页/首页
```

### 请求拦截流程
```
页面发起请求 → request.js → 添加token → 发送请求
                              ↓
                         收到4001响应
                              ↓
                     清除登录信息 + 显示提示
                              ↓
                        跳转到登录页
```

### 小程序与H5通信流程
```
小程序端:
页面加载 → bridge.sendUserInfoToH5() → postMessage → H5接收

H5端:
用户操作 → wx.miniProgram.postMessage() → 小程序bindmessage事件
                                              ↓
                                   bridge.onMessageFromH5()
                                              ↓
                                   bridge.handleH5Request()
                                              ↓
                                   执行对应操作 + 返回结果
```

### 隐私授权流程
```
用户触发功能 → permission.requestXXX() → 检查授权状态
                                          ↓
                                   已授权：执行功能
                                   未授权：请求授权
                                          ↓
                                   用户同意：执行功能
                                   用户拒绝：引导打开设置
```

## 核心功能模块

### 1. 用户认证模块
- 验证码登录
- 手机号快速登录
- 微信授权登录
- 登录状态管理
- Token自动续期

### 2. 隐私权限模块
- 隐私协议弹窗
- 位置权限管理
- 相册权限管理
- 授权引导

### 3. 网络请求模块
- 统一请求封装
- 自动Token注入
- 4001自动拦截
- 错误统一处理

### 4. 通信桥接模块
- 小程序→H5单向通信
- H5→小程序单向通信
- 双向请求响应机制
- 多种消息类型支持

## 扩展建议

### 1. 添加分包加载
当页面较多时，建议使用分包加载提升性能：
```json
{
  "subpackages": [
    {
      "root": "packageA",
      "pages": ["pages/xxx"]
    }
  ]
}
```

### 2. 添加自定义组件
将常用UI封装为组件：
- 底部操作栏
- 商品卡片
- 列表项
- 空状态提示

### 3. 添加状态管理
数据较复杂时可引入状态管理：
- Mobx
- Redux
- 自定义EventBus

### 4. 添加埋点统计
接入数据分析：
- 微信小程序数据分析
- 第三方统计SDK
- 自定义埋点

## 维护建议

1. **代码规范**: 保持统一的代码风格
2. **注释完善**: 关键逻辑添加注释
3. **版本管理**: 使用Git进行版本控制
4. **定期更新**: 及时更新依赖和框架版本
5. **性能监控**: 关注页面加载时间和内存占用
6. **错误日志**: 记录和分析错误日志

---

更新时间：2024-01-01
