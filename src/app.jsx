import { useEffect } from 'react'
import useUserStore from './store/useUserStore'
import './app.scss'

function App({ children }) {
  const init = useUserStore(state => state.init)

  useEffect(() => {
    // 小程序启动时初始化状态
    init()
    console.log('小程序启动')
  }, [])

  return children
}

export default App
