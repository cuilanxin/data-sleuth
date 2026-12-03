import { ContextProvider } from '@/pages/home/context'
import GlobalStatusBar from '@/pages/home/GlobalStatusBar'
import AppMain from '@/pages/home/AppMain'
import Taskbar from '@/pages/home/Taskbar'
import styles from './index.module.less'

function Home() {
  return (
    <ContextProvider>
      <div className={styles.desktop}>
        <GlobalStatusBar />
        <AppMain />
        <Taskbar />
      </div>
    </ContextProvider>
  )
}

export default Home