import { ContextProvider } from '@/pages/home/context'
import GlobalStatusBar from '@/pages/home/GlobalStatusBar'
import AppMain from '@/pages/home/AppMain'
import Taskbar from '@/pages/home/Taskbar'
import styles from './index.module.less'

function Home() {
  return (
    <ContextProvider>
      <div className={styles.desktop}>
        <h1 className={styles['desktop-desc']}>卫辉数侦战略平台</h1>
        <GlobalStatusBar />
        <AppMain />
        <Taskbar />
      </div>
    </ContextProvider>
  )
}

export default Home