import styles from "./index.module.less";
import {  useNavigate } from 'react-router-dom'
import { Button } from "antd";

function NotFound() {
  const navigate = useNavigate();
   const handleReset = () => {
    navigate('/')
  }

  return (
    <div className={styles.notFound}>
      <div className={styles.code}>404</div>
      <div className={styles.title}>信号丢失 · 页面未找到</div>
      <div className={styles.desc}>请求的路径不在指挥系统覆盖范围内</div>
      <Button type="primary" onClick={handleReset}>
        返回首页
      </Button>
    </div>
  );
}

export default NotFound

