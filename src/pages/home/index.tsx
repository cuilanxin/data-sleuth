import { ContextProvider } from '@/pages/home/context'
import GlobalStatusBar from '@/pages/home/GlobalStatusBar'
import AppMain from '@/pages/home/AppMain'
import Taskbar from '@/pages/home/Taskbar'
import styles from './index.module.less'
import BgStyle from './BgStyle'

function App() {
  return (
      <div className={styles.desktop}>
        <BgStyle />
        <h1 className={styles['desktop-desc']}>卫辉数侦战略平台</h1>
        <GlobalStatusBar />
        <AppMain />
        <Taskbar />
      </div>
  )
}

function Home() {

  return (
    <ContextProvider>
      <App />
    </ContextProvider>
  )
}

export default Home