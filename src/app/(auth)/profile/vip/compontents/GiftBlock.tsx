import * as React from 'react'
import styles from './styles/giftBlock.module.scss'
import GiftItem from './GiftItem'
import GiftTable from '@/app/(auth)/profile/vip/compontents/GiftTable'
import { IVipInfo, IVipUserInfoRequest } from '@/hp/service/vip/type'
import {
  drawDownUpgradeGiftCash,
  drawDownBirthdayGiftCash,
  drawDownMonthGiftCash,
} from '@/hp/service/vip'
import { useLocale } from '@/hp/component/Locale'
export interface GiftListProps {
  gift: IVipUserInfoRequest
  list: any
  handClick?: (validate: any) => void
}

const GiftBlock = ({ gift, list, handClick }: GiftListProps) => {
  const t = useLocale()
  const handClickUpgrade = (activityId: number) => {
    drawDownUpgradeGiftCash({ activityId }).then((res) => {
      if (handClick) {
        handClick(activityId)
      }
    })
  }
  const handClickBirthday = (activityId: number) => {
    drawDownBirthdayGiftCash({ activityId }).then((res) => {
      if (handClick) {
        handClick(activityId)
      }
    })
  }
  const handClickMonth = (activityId: number) => {
    drawDownMonthGiftCash({ activityId }).then((res) => {
      if (handClick) {
        handClick(activityId)
      }
    })
  }
  // 根据列表获取佳节，专属，极速活动信息
  const currentLevelActivity = list?.find(
    (item: IVipInfo) => item.level === gift?.currentVipLevel
  )
  return (
    <React.Fragment>
      <div className={styles['gift']}>
        <div className={styles['gift-content']}>
          <div className={styles['gift-title']}>
            {t('settings.home.special')}
          </div>
          <div className={styles['gift-list']}>
            <GiftItem
              key={1}
              multistage={true}
              img="upgrade"
              title={t('vip.detail.upgrades')}
              onClick={handClickUpgrade}
              item={gift?.upgradeGiftActivity}
            />
            <GiftItem
              key={2}
              img="birthday"
              title={t('vip.detail.birthday')}
              multistage={true}
              onClick={handClickBirthday}
              item={gift?.birthdayActivity}
            />
            <GiftItem
              key={3}
              img="monthly"
              title={t('vip.detail.monthlyRedPacket')}
              multistage={true}
              onClick={handClickMonth}
              item={gift?.monthGiftActivity}
            />
            <GiftItem
              key={4}
              img="festive"
              title={t('vip.detail.holidayGift')}
              multistage={false}
              itemNum={currentLevelActivity?.holidayGifts}
            />
            <GiftItem
              key={5}
              img="exclusive"
              title={t('vip.detail.exclusiveEvent')}
              multistage={false}
              itemNum={currentLevelActivity?.exclusiveActivity}
            />
            <GiftItem
              key={6}
              img="swift"
              title={t('vip.detail.fastMoneyOut')}
              multistage={false}
              itemNum={currentLevelActivity?.fastWithdrawals}
            />
          </div>
        </div>
        <div className={styles['gift-tables']}>
          <div className={styles['gift-title']}>
            {t('settings.home.special')}
          </div>
          <GiftTable list={list} />
        </div>
      </div>
    </React.Fragment>
  )
}

export default GiftBlock
