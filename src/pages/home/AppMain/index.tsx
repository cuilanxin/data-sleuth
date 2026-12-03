import { useHomeContext } from '@/pages/home/context'
import styles from './index.module.less'

export default function AppMain() {
  const { activeAppKey } = useHomeContext()

  return (
    <main className={styles.appMain}>
      <div className={styles.placeholder}>
        {activeAppKey ? `已激活应用：${activeAppKey}` : '桌面内容区域（待实现）'}
      </div>
    </main>
  )
}