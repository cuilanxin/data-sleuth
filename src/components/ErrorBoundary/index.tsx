import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Result, Button } from 'antd'
import styles from './index.module.less'

interface Props {
  children: ReactNode
  // navigate: (path: string) => void
}

interface State {
  hasError: boolean
  error?: Error
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('页面渲染异常:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.wrapper}>
          <Result
            status="error"
            title="页面出错了"
            subTitle={this.state.error?.message || '发生未知错误，请稍后重试。'}
            extra={
              <Button type="primary" onClick={this.handleReset}>
                返回首页
              </Button>
            }
          />
        </div>
      )
    }
    return this.props.children
  }
}
