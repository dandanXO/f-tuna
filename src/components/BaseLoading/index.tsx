import { useLocale } from '@/hp/component/Locale'
import styles from './style.module.scss'

interface LoadingProps {
  text?: string
  showText?: boolean
  fixed?: boolean
  textColumn?: boolean
}

const Loading = ({
  text,
  showText = false,
  fixed = true,
  textColumn = false,
}: LoadingProps) => {
  const t = useLocale()

  const classes = [styles.loadingWrap]
  if (fixed) classes.push(styles.fixed)
  if (textColumn) classes.push(styles.textColumn)

  return (
    <div className={classes.join(' ')}>
      <div className={styles.logo}></div>
      {showText && (
        <p className={styles.loadingText}>
          {text ? text : t('global.loading')}
        </p>
      )}
    </div>
  )
}

export default Loading
