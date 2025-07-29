import AmountEle from '../AmountEleUI'
import styles from './DetailsLayout.module.scss'
import { ReactNode } from 'react'
import '../../common.scss'

type PromotionDetailsProps = {
  bannerUrl: string
  children: ReactNode
  isLogin?: boolean
  bonusTotalAmount?: number
  description?: string
  refresh?: () => void
  isShowAmount?: boolean
}

const PromotionDetailsLayout = (props: PromotionDetailsProps) => {
  return (
    <div className={styles.detailsWrapper}>
      <div className={styles.detailsContainer}>
        <div
          className={styles.bannerWrap}
          style={{
            background: `url(${props.bannerUrl || ''}) no-repeat center /
          100% 100%`,
          }}
        >
          {props.isLogin && props.isShowAmount && (
            <AmountEle
              description={props.description || ''}
              amount={props.bonusTotalAmount || 0}
              refresh={props.refresh || (() => {})}
            />
          )}
        </div>

        <div className={styles.detailsContent}>{props.children}</div>
      </div>
    </div>
  )
}

export default PromotionDetailsLayout
