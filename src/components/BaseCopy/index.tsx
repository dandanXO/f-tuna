import styles from './style.module.scss'
import { useLocale } from '@/hp/component/Locale'
import toast from 'react-hot-toast'

function BaseCopy({ value }: { value: string | number }) {
  const t = useLocale()

  const onCopy = (value: string | number) => {
    import('@fenix/sdk').then((module) => {
      module.clipboard.copyTextToClipboard(value.toString()).then(() => {
        toast.success(t('global.copySuccessful'))
      })
    })
  }

  return <i onClick={() => onCopy(value)} className={styles.copy}></i>
}

export default BaseCopy
