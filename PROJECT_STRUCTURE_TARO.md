# Taro 项目结构说明

## 📁 完整目录结构

```
wj-mini/
│
├── 📄 配置文件
│   ├── package.json                  # 项目依赖配置
│   ├── babel.config.js              # Babel 编译配置
│   ├── tsconfig.json                # TypeScript 配置
│   ├── .eslintrc.js                 # ESLint 代码检查配置
│   ├── .gitignore                   # Git 忽略文件配置
│   └── project.config.json          # 微信开发者工具配置
│
├── 📂 config/                        # Taro 构建配置目录
│   ├── index.js                     # 主配置文件（包含分包和代码分割配置）
│   ├── dev.js                       # 开发环境配置
│   └── prod.js                      # 生产环境配置
│
├── 📂 src/                           # 源代码目录
│   │
│   ├── 📄 app.jsx                   # 应用入口组件（React）
│   ├── 📄 app.config.js             # 小程序全局配置（页面路由、tabBar、权限等）
│   ├── 📄 app.scss                  # 全局样式
│   │
│   ├── 📂 pages/                    # 页面目录
│   │   │
│   │   ├── 📂 home/                 # 【主包】首页
│   │   │   ├── index.jsx           # 首页组件
│   │   │   └── index.scss          # 首页样式
│   │   │
│   │   ├── 📂 data/                 # 【主包】资料页（web-view 嵌入 H5）
│   │   │   ├── index.jsx           # 资料页组件
│   │   │   └── index.scss          # 资料页样式
│   │   │
│   │   ├── 📂 mine/                 # 【主包】我的页面
│   │   │   ├── index.jsx           # 我的页面组件
│   │   │   └── index.scss          # 我的页面样式
│   │   │
│   │   ├── 📂 login/                # 【分包】登录页
│   │   │   ├── index.jsx           # 登录页组件
│   │   │   └── index.scss          # 登录页样式
│   │   │
│   │   └── 📂 webview/              # 【分包】通用 web-view 容器
│   │       ├── index.jsx           # webview 页面组件
│   │       └── index.scss          # webview 页面样式
│   │
│   ├── 📂 components/               # 公共组件目录
│   │   └── 📂 PrivacyPopup/         # 隐私协议弹窗组件
│   │       ├── index.jsx
│   │       └── index.scss
│   │
│   ├── 📂 store/                    # 状态管理目录（Zustand）
│   │   └── useUserStore.js         # 用户状态 Store
│   │
│   ├── 📂 utils/                    # 工具类目录
│   │   ├── request.js              # 网络请求封装
│   │   ├── permission.js           # 权限管理工具
│   │   └── bridge.js               # 小程序与 H5 通信桥接
│   │
│   ├── 📂 assets/                   # 静态资源目录
│   │   └── 📂 images/               # 图片资源
│   │       ├── home.png
│   │       ├── home-active.png
│   │       ├── data.png
│   │       ├── data-active.png
│   │       ├── mine.png
│   │       └── mine-active.png
│   │
│   └── 📂 h5/                       # H5 页面目录（用于 web-view）
│       └── data.html               # 资料页的 H5 页面
│
├── 📂 dist/                          # 编译输出目录（.gitignore）
│   └── ...                          # 微信开发者工具导入此目录
│
└── 📚 文档
    ├── README.md                    # 项目说明
    ├── TARO_REFACTOR.md            # Taro 重构详细文档
    ├── REFACTOR_SUMMARY.md         # 重构总结
    ├── PROJECT_STRUCTURE_TARO.md   # 本文件 - Taro 项目结构说明
    ├── API.md                       # API 接口文档
    ├── QUICK_START.md              # 快速开始指南
    └── H5_GUIDE.md                 # H5 页面打开方案
```

## 📦 主包与分包详解

### 主包（Main Package）

主包包含应用的核心功能，会在小程序启动时立即加载。

#### 配置位置
`src/app.config.js` 中的 `pages` 字段：

```javascript
export default defineAppConfig({
  pages: [
    'pages/home/index',      // 首页（TabBar 页面）
    'pages/data/index',      // 资料页（TabBar 页面）
    'pages/mine/index'       // 我的页面（TabBar 页面）
  ],
  // ...
})
```

#### 主包页面说明

| 页面 | 路径 | 功能 | 文件 |
|-----|------|------|-----|
| **首页** | `/pages/home/index` | TabBar 页面，轮播图、功能入口、内容列表 | `src/pages/home/index.jsx` |
| **资料页** | `/pages/data/index` | TabBar 页面，web-view 嵌入 H5 | `src/pages/data/index.jsx` |
| **我的** | `/pages/mine/index` | TabBar 页面，用户信息、菜单列表 | `src/pages/mine/index.jsx` |

#### 为什么放主包？
- ✅ TabBar 页面**必须**放在主包
- ✅ 用户启动小程序时最先访问的页面
- ✅ 高频使用的核心功能

### 分包（Sub Packages）

分包中的页面只在首次访问时才下载，实现按需加载。

#### 配置位置
`src/app.config.js` 中的 `subPackages` 字段：

```javascript
export default defineAppConfig({
  // ...
  subPackages: [
    {
      root: 'pages/login',      // 分包根目录
      pages: [
        'index'                 // 该分包下的页面
      ]
    },
    {
      root: 'pages/webview',
      pages: [
        'index'
      ]
    }
  ]
})
```

#### 分包 1: login 分包

| 配置项 | 值 |
|-------|---|
| **分包根目录** | `pages/login` |
| **完整路径** | `/pages/login/index` |
| **文件位置** | `src/pages/login/index.jsx` |
| **功能** | 用户登录、注册 |
| **加载时机** | 用户点击登录或需要登录时 |
| **包大小** | ~100KB |

**跳转方式：**
```javascript
// 跳转到登录页（会触发分包下载）
Taro.navigateTo({
  url: '/pages/login/index'
})
```

#### 分包 2: webview 分包

| 配置项 | 值 |
|-------|---|
| **分包根目录** | `pages/webview` |
| **完整路径** | `/pages/webview/index` |
| **文件位置** | `src/pages/webview/index.jsx` |
| **功能** | 通用 web-view 容器，打开任意 H5 页面 |
| **加载时机** | 需要打开外部 H5 链接时 |
| **包大小** | ~50KB |

**跳转方式：**
```javascript
// 打开自定义 H5 页面（会触发分包下载）
Taro.navigateTo({
  url: `/pages/webview/index?url=${encodeURIComponent('https://example.com')}`
})
```

#### 为什么放分包？
- ✅ 非高频使用的功能
- ✅ 不是 TabBar 页面
- ✅ 独立的功能模块
- ✅ 减小主包体积，提升启动速度

### 包大小分析

```
总包大小: ~550KB
├── 主包: ~400KB
│   ├── home 页面: ~120KB
│   ├── data 页面: ~80KB
│   ├── mine 页面: ~100KB
│   └── 框架 + 公共代码: ~100KB
│
├── login 分包: ~100KB
│   └── login 页面 + 相关代码
│
└── webview 分包: ~50KB
    └── webview 页面 + 相关代码
```

**优势：**
- 主包只有 400KB，远小于 2MB 限制
- 首次启动只下载主包，速度更快
- 总包可达 20MB（主包 2MB + 分包 18MB）

## 🔧 关键配置文件详解

### 1. src/app.config.js - 小程序全局配置

```javascript
export default defineAppConfig({
  // 主包页面列表（必须以第一个页面为启动页）
  pages: [
    'pages/home/index',
    'pages/data/index',
    'pages/mine/index'
  ],

  // 分包配置
  subPackages: [
    {
      root: 'pages/login',    // 分包根目录
      pages: ['index']         // 该分包下的页面列表
    },
    {
      root: 'pages/webview',
      pages: ['index']
    }
  ],

  // 窗口配置
  window: {
    navigationBarTitleText: '小程序',
    navigationBarBackgroundColor: '#fff'
  },

  // TabBar 配置（只能使用主包页面）
  tabBar: {
    list: [
      {
        pagePath: 'pages/home/index',    // 必须在主包中
        text: '首页'
      },
      {
        pagePath: 'pages/data/index',
        text: '资料'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  },

  // 权限配置
  permission: {
    'scope.userLocation': {
      desc: '你的位置信息将用于提供更好的服务'
    }
  },

  // 隐私接口声明
  requiredPrivateInfos: [
    'getLocation',
    'chooseLocation',
    'chooseAddress',
    'choosePoi'
  ],

  // 按需注入（优化性能）
  lazyCodeLoading: 'requiredComponents'
})
```

### 2. config/index.js - Taro 构建配置

```javascript
const config = {
  // 源码目录
  sourceRoot: 'src',

  // 输出目录
  outputRoot: 'dist',

  // 框架
  framework: 'react',

  // 编译器
  compiler: 'webpack5',

  // 小程序配置
  mini: {
    // Webpack 配置
    webpackChain(chain) {
      chain.merge({
        optimization: {
          splitChunks: {
            chunks: 'all',
            cacheGroups: {
              // 公共代码块
              common: {
                name: 'common',
                minChunks: 2,
                priority: 1
              },
              // 第三方库
              vendors: {
                name: 'vendors',
                test: module => /[\\/]node_modules[\\/]/.test(module.resource),
                priority: 10
              },
              // Taro 框架
              taro: {
                name: 'taro',
                test: module => /@tarojs[\\/][a-z]+/.test(module.context),
                priority: 100
              }
            }
          }
        }
      })
    }
  }
}
```

**代码分割说明：**
- `common.js`: 多个页面共用的代码
- `vendors.js`: node_modules 中的第三方库
- `taro.js`: Taro 框架代码
- 各页面独立的 js 文件

### 3. package.json - 项目依赖和脚本

```json
{
  "scripts": {
    "dev:weapp": "npm run build:weapp -- --watch",
    "build:weapp": "taro build --type weapp",
    "dev:h5": "npm run build:h5 -- --watch",
    "build:h5": "taro build --type h5"
  },
  "dependencies": {
    "@tarojs/components": "^3.6.31",
    "@tarojs/react": "^3.6.31",
    "@tarojs/taro": "^3.6.31",
    "react": "^18.2.0",
    "zustand": "^4.4.7"
  }
}
```

## 📄 页面文件说明

### 标准页面文件结构

每个页面包含两个文件：

```
pages/home/
├── index.jsx    # 页面组件（必需）
└── index.scss   # 页面样式（可选）
```

### 页面组件示例

```jsx
// src/pages/home/index.jsx
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import './index.scss'

function Home() {
  return (
    <View className='home-page'>
      <Text>首页</Text>
    </View>
  )
}

// 页面配置（可选）
Home.config = {
  navigationBarTitleText: '首页'
}

export default Home
```

## 🔀 页面路由和跳转

### 1. 跳转到主包页面

```javascript
// 跳转到主包的其他页面
Taro.navigateTo({
  url: '/pages/home/index'
})

// 切换 TabBar 页面
Taro.switchTab({
  url: '/pages/data/index'
})
```

### 2. 跳转到分包页面

```javascript
// 跳转到登录页（分包）
// 首次访问会自动下载 login 分包
Taro.navigateTo({
  url: '/pages/login/index'
})

// 跳转到 webview 页面（分包）
Taro.navigateTo({
  url: '/pages/webview/index?url=https://example.com'
})
```

### 3. 页面路径规则

| 页面类型 | 路径格式 | 示例 |
|---------|---------|------|
| 主包页面 | `/pages/{page}/index` | `/pages/home/index` |
| 分包页面 | `/pages/{subPackage}/index` | `/pages/login/index` |

**注意：**
- 路径是基于 `src/app.config.js` 中的配置
- 路径**不包含** `.jsx` 或 `.js` 后缀
- 主包页面路径：`pages/` + 页面名 + `/index`
- 分包页面路径：分包根目录 + `/` + 页面名

## 🎯 分包策略建议

### 应该放主包的页面
✅ TabBar 页面（必须）
✅ 启动页面
✅ 高频访问的页面
✅ 核心业务流程的页面

### 应该放分包的页面
✅ 低频使用的页面
✅ 独立功能模块
✅ 营销活动页面
✅ 个人中心的二级页面
✅ 工具类页面

### 分包最佳实践

1. **按功能模块划分**
   ```
   subPackages: [
     { root: 'pages/user', pages: ['profile', 'settings'] },
     { root: 'pages/order', pages: ['list', 'detail'] },
     { root: 'pages/activity', pages: ['coupon', 'lottery'] }
   ]
   ```

2. **控制分包大小**
   - 单个分包不超过 2MB
   - 主包 + 所有分包不超过 20MB

3. **预加载优化**
   ```javascript
   // app.config.js
   preloadRule: {
     'pages/home/index': {
       network: 'all',
       packages: ['user']  // 在首页预加载用户分包
     }
   }
   ```

## 📊 编译产物说明

运行 `npm run build:weapp` 后，会在 `dist` 目录生成：

```
dist/
├── app.js                 # 应用入口
├── app.json              # 应用配置
├── app.wxss              # 全局样式
├── common.js             # 公共代码块
├── vendors.js            # 第三方库
├── taro.js               # Taro 框架
├── pages/
│   ├── home/
│   │   ├── index.js
│   │   ├── index.json
│   │   └── index.wxss
│   ├── data/
│   │   └── ...
│   ├── mine/
│   │   └── ...
│   ├── login/            # 登录分包
│   │   └── index.js
│   └── webview/          # webview 分包
│       └── index.js
└── assets/
    └── images/
```

**使用方式：**
1. 打开微信开发者工具
2. 导入 `dist` 目录
3. 开始调试

## 💡 常见问题

### Q1: 如何查看分包大小？

在微信开发者工具中：
1. 点击右上角"详情"
2. 查看"代码依赖分析"
3. 可以看到主包和各分包的大小

### Q2: TabBar 页面能放分包吗？

❌ 不能。TabBar 页面必须放在主包的 `pages` 列表中。

### Q3: 分包页面能互相跳转吗？

✅ 可以。不同分包的页面可以互相跳转，但首次跳转会下载对应的分包。

### Q4: 如何减小包体积？

1. 使用分包
2. 开启代码压缩
3. 图片使用 CDN
4. 按需引入第三方库
5. 删除无用代码

### Q5: 分包下载失败怎么办？

分包下载失败通常是网络问题，小程序会自动重试。可以添加错误处理：

```javascript
Taro.navigateTo({
  url: '/pages/login/index',
  fail: (err) => {
    console.error('页面跳转失败', err)
    Taro.showToast({
      title: '页面加载失败，请重试',
      icon: 'none'
    })
  }
})
```

## 📚 参考文档

- [Taro 文档 - 分包加载](https://docs.taro.zone/docs/subpackages)
- [微信小程序 - 分包加载](https://developers.weixin.qq.com/miniprogram/dev/framework/subpackages.html)
- [Taro 路由功能](https://docs.taro.zone/docs/router)

---

**更新时间**: 2024-01-01
**适用版本**: Taro 3.6.31
