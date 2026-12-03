import { useEffect } from 'react'
import { useHomeContext } from '@/pages/home/context'
import styles from './index.module.less'

export default function GlobalStatusBar() {
  const { now, setNow } = useHomeContext()

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [setNow])

  const timeText = now.toLocaleTimeString('zh-CN', { hour12: false })
  const dateText = now.toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  })

  return (
    <header className={styles.statusBar}>
      <div className={styles.left}>
        <span className={styles.appleLogo}> </span>
        <span className={styles.appName}>Data Sleuth</span>
      </div>
      <div className={styles.right}>
        <span className={styles.date}>{dateText}</span>
        <span className={styles.time}>{timeText}</span>
      </div>
    </header>
  )
}