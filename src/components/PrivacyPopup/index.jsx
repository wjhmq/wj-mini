import { View, Text } from '@tarojs/components'
import './index.scss'

function PrivacyPopup({ onAgree, onReject }) {
  return (
    <View className='privacy-popup'>
      <View className='privacy-mask' onClick={onReject}></View>
      <View className='privacy-content'>
        <View className='privacy-header'>
          <Text className='privacy-title'>隐私保护指引</Text>
        </View>
        <View className='privacy-body'>
          <Text className='privacy-text'>
            我们将按照法律法规要求，采取相应安全保护措施保护您的个人信息。
            {'\n\n'}
            在使用位置、相册等功能前，需要您同意本应用获取相关权限。
            {'\n\n'}
            您可以在设置中随时关闭相关权限。
          </Text>
        </View>
        <View className='privacy-footer'>
          <View className='privacy-btn privacy-btn-cancel' onClick={onReject}>
            <Text>拒绝</Text>
          </View>
          <View className='privacy-btn privacy-btn-confirm' onClick={onAgree}>
            <Text>同意</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

export default PrivacyPopup
