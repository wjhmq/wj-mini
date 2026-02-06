import { View, WebView } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import './index.scss'

function WebViewPage() {
  const router = useRouter()
  const { url } = router.params

  return (
    <View className='webview-page'>
      {url && <WebView src={decodeURIComponent(url)} />}
    </View>
  )
}

WebViewPage.config = {
  navigationBarTitleText: '加载中...'
}

export default WebViewPage
