# 图片资源说明

请在此目录下准备以下图片资源，或者在代码中使用在线图片地址。

## 必需的图片文件

### Tab Bar 图标
- `home.png` - 首页图标（未选中状态）
- `home-active.png` - 首页图标（选中状态）
- `data.png` - 资料图标（未选中状态）
- `data-active.png` - 资料图标（选中状态）
- `mine.png` - 我的图标（未选中状态）
- `mine-active.png` - 我的图标（选中状态）

**建议尺寸**: 81x81px（@1x）、162x162px（@2x）、243x243px（@3x）

### 其他图标
- `logo.png` - 应用Logo，用于登录页面
  - **建议尺寸**: 200x200px

- `default-avatar.png` - 默认用户头像
  - **建议尺寸**: 200x200px

## 临时方案

如果暂时没有图片资源，可以：

1. **使用在线占位图片**
   将代码中的图片路径替换为在线地址，例如：
   ```
   https://via.placeholder.com/81x81/1296db/ffffff?text=Home
   ```

2. **使用图标字体**
   在代码中已经使用了 Emoji 作为临时图标（如 📱、📷 等）

3. **准备简单的纯色图标**
   可以使用任何图片编辑工具创建简单的纯色图标

## 推荐的图标资源网站

- [iconfont](https://www.iconfont.cn/) - 阿里巴巴图标库
- [iconpark](https://iconpark.oceanengine.com/) - 字节跳动图标库
- [flaticon](https://www.flaticon.com/) - 国际图标网站

## 注意事项

1. 所有图片必须是本地路径或已配置的HTTPS域名
2. Tab Bar 图标建议使用PNG格式，背景透明
3. 图片大小建议控制在 100KB 以内
4. 避免使用过于复杂的图标，保持简洁清晰
