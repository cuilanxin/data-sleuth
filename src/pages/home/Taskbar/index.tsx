import { useHomeContext } from '@/pages/home/context'
import styles from './index.module.less'

export default function Taskbar() {
  const { activeAppKey, setActiveAppKey } = useHomeContext()

  const apps = [
    { key: 'finder', label: '访达' },
    { key: 'sleuth', label: '探案' },
    { key: 'settings', label: '设置' },
  ]

  return (
    <footer className={styles.taskbar}>
      <div className={styles.dock}>
        {apps.map((app) => (
          <button
            key={app.key}
            className={`${styles.icon} ${
              activeAppKey === app.key ? styles.active : ''
            }`}
            title={app.label}
            onClick={() =>
              setActiveAppKey(activeAppKey === app.key ? null : app.key)
            }
          >
            {app.label.slice(0, 1)}
          </button>
        ))}
      </div>
    </footer>
  )
}