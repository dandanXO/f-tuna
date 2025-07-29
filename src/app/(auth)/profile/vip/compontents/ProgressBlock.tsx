import styles from './styles/progressBlock.module.scss'
import Progress from './Progress'
import { IVipUserInfoRequest } from '@/hp/service/vip/type'
import { fortmatNumberWithUnits } from '@/utils/common'
import { useLocale } from '@/hp/component/Locale'

const percentage = (currentExpReq = 0, needExpReq = 0) => {
  if (needExpReq) {
    const result = (Number(currentExpReq) / Number(needExpReq)) * 100
    return result > 100 ? 100 : Math.round(result)
  }
  return 0
}

const ProgressBlock = ({
  vipData,
}: {
  vipData: IVipUserInfoRequest | undefined
}) => {
  const t = useLocale()
  return (
    <div className={styles['progress-all']}>
      {(vipData?.nextVipLevel || 1) > 10 ? null : (
        <div className={styles['progress-left']}>
          <div className={styles['level-title']}>
            {vipData
              ? percentage(vipData.currentExpReq, vipData.needExpReq)
              : 0}
            % {t('vip.home.to')} VIP
            {vipData?.nextVipLevel}
          </div>
          <Progress
            progress={percentage(vipData?.currentExpReq, vipData?.needExpReq)}
          />
          <div className={styles['level-bottom']}>
            <div className={styles['bottom-left']}>
              VIP{vipData?.currentVipLevel}
            </div>
            <div className={styles['bottom-right']}>
              VIP{vipData?.nextVipLevel}
            </div>
          </div>
          {vipData?.currentVipLevel === 0 && (
            <div className={styles['bottom-content']}>
              {t('profile.menu.vip0')}
            </div>
          )}
          {(vipData?.currentVipLevel || 0) > 0 && (
            <div className={styles['bottom-content']}>
              {t('settings.home.experienceLevel')}
              <span className={styles['bottom-number']}>
                {fortmatNumberWithUnits(vipData?.currentExpReq, {
                  precision: 0,
                })}
                <span className={styles['bottom-detail']}>
                  (
                  {fortmatNumberWithUnits(vipData?.currentExpReq, {
                    precision: 0,
                  })}
                  /
                  {fortmatNumberWithUnits(vipData?.needExpReq, {
                    precision: 0,
                  })}
                  )
                </span>
              </span>
            </div>
          )}
        </div>
      )}

      <div className={styles['progress-right']}>
        <div className={styles['level-title']}>
          <div className="set-buttons active">
            VIP{vipData?.currentVipLevel}
          </div>
        </div>
        <Progress
          progress={
            (vipData?.nextVipLevel || 1) > 10
              ? 100
              : percentage(vipData?.currentExpReq, vipData?.maintainExp)
          }
        />
        <div className={styles['level-bottom']}>
          <div className={styles['bottom-left']}>
            {vipData?.currentVipLevel === 0
              ? t('profile.menu.vip0')
              : t('vip.detail.remainingDays')}
            &nbsp;
          </div>
          {vipData?.currentVipLevel !== 0 && (
            <div className={styles['bottom-right']}>
              {/*{t('vip.detail.remainingDays')}&nbsp;*/}
              {(vipData?.needDay || 0) - (vipData?.currentDay || 0)}
              {t('vip.detail.days')}
            </div>
          )}
        </div>
        <div className={styles['bottom-content']}>
          {t('vip.detail.maintainExp')}
          <span className={styles['bottom-number']}>
            {fortmatNumberWithUnits(vipData?.currentExpReq, {
              precision: 0,
            })}
            <span className={styles['bottom-detail']}>
              (
              {fortmatNumberWithUnits(vipData?.currentExpReq, {
                precision: 0,
              })}
              /
              {fortmatNumberWithUnits(vipData?.maintainExp, {
                precision: 0,
              })}
              )
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProgressBlock
