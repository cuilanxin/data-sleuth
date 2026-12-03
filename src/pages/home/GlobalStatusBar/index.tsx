import { useEffect, useState } from 'react'
import { Avatar, Badge, Dropdown } from 'antd'
import {
  UserOutlined,
  WhatsAppOutlined,
  LogoutOutlined
} from '@ant-design/icons'
import styles from './index.module.less'
import moment from 'moment'
import { ItemType } from 'antd/es/menu/interface'


console.log('cuilanxin styles', styles)

interface DutyPerson {
  name: string
  phone: string
}

const dutyList: DutyPerson[] = [
  { name: '张三', phone: '138 0013 8000' },
  { name: '李四', phone: '139 0013 9000' },
  { name: '王五', phone: '137 0013 7000' },
]

const currentUser = { name: '管理员' }


function GlobalStatusBar() {
  const [now, setNow] = useState<string>(moment(new Date()).format('YYYY-MM-DD HH:mm:ss'))

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(moment(new Date()).format('YYYY-MM-DD HH:mm:ss'))
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [setNow])

  const avatarItems: ItemType[] = [
    {
      key: '1',
      label: '个人信息',
      icon: <UserOutlined />
    },
    {
      type: 'divider',
    },
    {
      key: '4',
      danger: true,
      icon: <LogoutOutlined />,
      label: '退出登录',
    },
  ]
  return (
    <header className={styles['container']}>
      {/* <div>显示桌面</div> */}

      <div className={styles['container-duty']}>
        <Avatar size={22} icon={<WhatsAppOutlined />} className={styles['container-duty-icon']} />
        <span className={styles['container-duty-label']}>值班：</span>
        <div className={styles['container-duty-list']}>
          {dutyList.map((p) => (
            <span key={p.name} className={styles['container-duty-list-item']}>
              {p.name}
              <span className={styles['container-duty-list-item-phone']}>{p.phone}</span>
            </span>
          ))}
        </div>
      </div>


      <div className={styles['container-right']}>
        <Dropdown
          placement="bottomLeft"
          arrow
          menu={{ items: avatarItems }}
          className={styles['container-right-avatar']}
        >
          <div onClick={(e) => e.preventDefault()}>
            <Avatar size={24} icon={<UserOutlined />} className={styles['container-right-avatar-img']} />
            <div className={styles['container-right-avatar-name']}>{currentUser.name}</div>
          </div>
        </Dropdown>


        <div className={styles['container-right-time']}>
          <span className={styles.statusBarTime}>{now}</span>
        </div>
      </div>
    </header>
  )
}

export default GlobalStatusBar
