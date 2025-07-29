import styles from './styles/progressBlock.module.scss'

const ProgressBlock = ({ vipLevel }: { vipLevel: string }) => {
  return (
    <div className={styles['progress-all']}>
      <div className={styles['progress-left']}>{vipLevel}</div>
      <div className={styles['progress-right']}>{vipLevel}</div>
    </div>
  )
}

export default ProgressBlock
