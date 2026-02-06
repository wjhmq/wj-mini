# API 接口文档

服务端接口基础地址：`https://www.wangjinfe.com`

注意：文档中的 `xxx` 需要替换为实际的接口路径。

## 通用说明

### 请求头
```
Content-Type: application/json
Authorization: Bearer {token}  // 需要登录的接口需要携带
```

### 响应格式
```json
{
  "code": 200,        // 状态码：200=成功，4001=未登录，其他=失败
  "message": "成功",   // 提示信息
  "data": {}          // 业务数据
}
```

### 状态码说明
- `200`: 请求成功
- `4001`: 未登录或登录过期（会自动跳转登录页）
- `400`: 参数错误
- `500`: 服务器错误

---

## 1. 认证相关接口

### 1.1 发送验证码
**接口**: `POST /api/auth/send-code`

**请求参数**:
```json
{
  "phone": "13800138000"  // 手机号
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "验证码已发送",
  "data": null
}
```

---

### 1.2 验证码登录
**接口**: `POST /api/auth/login`

**请求参数**:
```json
{
  "phone": "13800138000",  // 手机号
  "code": "123456"         // 验证码
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "userInfo": {
      "id": 1,
      "phone": "13800138000",
      "nickname": "用户昵称",
      "avatar": "https://example.com/avatar.jpg",
      "gender": 1,           // 性别：0=未知，1=男，2=女
      "createTime": "2024-01-01 00:00:00"
    }
  }
}
```

---

### 1.3 手机号快速登录
**接口**: `POST /api/auth/quick-login`

**说明**: 使用微信授权获取的手机号进行快速登录

**请求参数**:
```json
{
  "code": "微信授权返回的code"
}
```

**响应示例**: 同验证码登录

---

### 1.4 微信授权登录
**接口**: `POST /api/auth/wechat-login`

**说明**: 使用微信登录凭证进行登录

**请求参数**:
```json
{
  "code": "微信登录返回的code"
}
```

**响应示例**: 同验证码登录

---

## 2. 用户相关接口

### 2.1 获取用户信息
**接口**: `GET /api/user/info`

**请求头**: 需要携带 `Authorization`

**响应示例**:
```json
{
  "code": 200,
  "message": "成功",
  "data": {
    "id": 1,
    "phone": "13800138000",
    "nickname": "用户昵称",
    "avatar": "https://example.com/avatar.jpg",
    "gender": 1,
    "createTime": "2024-01-01 00:00:00",
    "updateTime": "2024-01-02 00:00:00"
  }
}
```

**错误响应**（未登录）:
```json
{
  "code": 4001,
  "message": "未登录或登录已过期",
  "data": null
}
```

---

### 2.2 更新用户信息
**接口**: `PUT /api/user/info`

**请求头**: 需要携带 `Authorization`

**请求参数**:
```json
{
  "nickname": "新昵称",
  "avatar": "https://example.com/new-avatar.jpg",
  "gender": 1
}
```

**响应示例**:
```json
{
  "code": 200,
  "message": "更新成功",
  "data": {
    "id": 1,
    "nickname": "新昵称",
    "avatar": "https://example.com/new-avatar.jpg",
    "gender": 1
  }
}
```

---

## 3. 业务相关接口示例

以下是一些常见业务接口的示例，实际使用时需要根据业务需求定义。

### 3.1 获取首页数据
**接口**: `GET /api/home/data`

**响应示例**:
```json
{
  "code": 200,
  "message": "成功",
  "data": {
    "banners": [
      {
        "id": 1,
        "image": "https://example.com/banner1.jpg",
        "link": "/pages/detail/detail?id=1"
      }
    ],
    "contentList": [
      {
        "id": 1,
        "title": "标题",
        "desc": "描述",
        "cover": "https://example.com/cover.jpg",
        "author": "作者",
        "date": "2024-01-01"
      }
    ]
  }
}
```

---

### 3.2 获取订单列表
**接口**: `GET /api/order/list`

**请求头**: 需要携带 `Authorization`

**请求参数**:
```
page: 1          // 页码
pageSize: 10     // 每页数量
status: 0        // 订单状态：0=全部，1=待支付，2=待发货，3=待收货，4=已完成
```

**响应示例**:
```json
{
  "code": 200,
  "message": "成功",
  "data": {
    "total": 100,
    "list": [
      {
        "id": 1,
        "orderNo": "202401010001",
        "status": 1,
        "statusText": "待支付",
        "amount": 99.00,
        "createTime": "2024-01-01 00:00:00"
      }
    ]
  }
}
```

---

### 3.3 上传文件
**接口**: `POST /api/upload/image`

**请求头**:
```
Content-Type: multipart/form-data
Authorization: Bearer {token}
```

**请求参数**:
```
file: 文件对象
```

**响应示例**:
```json
{
  "code": 200,
  "message": "上传成功",
  "data": {
    "url": "https://example.com/uploads/image.jpg",
    "size": 102400,
    "filename": "image.jpg"
  }
}
```

---

## 4. 错误码说明

| 错误码 | 说明 | 处理方式 |
|-------|------|---------|
| 200 | 成功 | - |
| 400 | 参数错误 | 检查请求参数 |
| 401 | 未授权 | 需要登录 |
| 403 | 禁止访问 | 权限不足 |
| 404 | 资源不存在 | 检查请求路径 |
| 4001 | 未登录或登录过期 | 自动跳转登录页 |
| 500 | 服务器错误 | 联系技术支持 |

---

## 5. 开发说明

### 5.1 本地开发
1. 在小程序开发者工具中勾选"不校验合法域名"
2. 可以使用 Mock 数据或本地服务器进行开发
3. 修改 `utils/request.js` 中的 `BASE_URL` 为本地地址

### 5.2 接口调用示例

```javascript
const request = require('../../utils/request.js')

// GET 请求
request.get('/api/user/info')
  .then(res => {
    if (res.code === 200) {
      console.log('用户信息:', res.data)
    }
  })
  .catch(err => {
    console.error('请求失败', err)
  })

// POST 请求
request.post('/api/auth/login', {
  phone: '13800138000',
  code: '123456'
})
  .then(res => {
    if (res.code === 200) {
      const { token, userInfo } = res.data
      // 保存登录信息
      getApp().setLoginInfo(token, userInfo)
    }
  })
  .catch(err => {
    console.error('登录失败', err)
  })
```

### 5.3 4001 拦截说明
当接口返回状态码 `4001` 时，`utils/request.js` 会自动：
1. 清除本地登录信息
2. 显示"请先登录"提示
3. 2秒后自动跳转到登录页面

无需在业务代码中手动处理未登录情况。

---

## 6. 安全建议

1. **Token管理**
   - Token 应设置合理的过期时间（建议 7-30 天）
   - 支持刷新 Token 机制
   - 退出登录时清除 Token

2. **数据加密**
   - 敏感信息（如密码）应使用加密传输
   - 建议使用 HTTPS 协议

3. **接口防刷**
   - 验证码接口应有频率限制（如 60 秒一次）
   - 登录接口应有失败次数限制

4. **参数校验**
   - 服务端必须对所有参数进行校验
   - 防止 SQL 注入、XSS 等攻击

---

## 7. 联调测试

### 测试账号
```
手机号: 13800138000
验证码: 123456
```

### 测试 Token
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

注意：以上为示例数据，实际开发时需要使用真实的测试账号。
