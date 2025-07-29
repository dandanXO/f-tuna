'use client'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import Directions from '../components/directions'
import TipBar from '../components/TipBar'
import DetailsRule from '../components/DetailsRule'
import styles from './style.module.scss'
import Image from 'next/image'
import BaseButton from '@/components/BaseButton'
import {
  useGetEuropeanPreheatInfo,
  useApplyEuropeanPreheat,
  useGetEuroPreheatRewards,
} from '@/hp/querys/promotion'
import React, { useMemo, useState } from 'react'
import dayjs from 'dayjs'
import { useAuthenticate } from '@/hp/component/Authenticate'
import BaseLoading from '@/components/BaseLoading'
import { useLocale } from '@/hp/component/Locale'
import { usePathname, useRouter } from 'next/navigation'
import { EuropeanPreheatAward } from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { amountFilter } from '@/utils/common'
import { useVipLevel } from '../hooks/useVipLevel'
import { useBannerUrl } from '../hooks/useBanner'

const EuroCupPreheatPage = () => {
  const t = useLocale()
  const router = useRouter()

  const { loginStatus, user } = useAuthenticate()
  const { data, refetch, isLoading } = useGetEuropeanPreheatInfo()

  const promotionData = useMemo(() => {
    return data?.data || null
  }, [data?.data])

  const timeString = useMemo(() => {
    if (promotionData?.joinStartTime && promotionData?.joinEndTime) {
      return (
        dayjs(promotionData?.joinStartTime).format('DD/MM/YYYY') +
        ' - ' +
        dayjs(promotionData?.joinEndTime).format('DD/MM/YYYY')
      )
    }

    return '-'
  }, [promotionData?.joinEndTime, promotionData?.joinStartTime])

  const conditionsValue = useMemo(() => {
    // 0:充值金额 1:投注金额
    if (promotionData) {
      return `${promotionData.amountType === 0 ? 'Số tiền nạp' : 'Số tiền đặt cược'} ≥ ${amountFilter(promotionData.minConditionAmount || 0)} đ`
    }
    return '-'
  }, [promotionData])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(promotionData?.userLevel || [])

  // 是否展示活动尚未开始提示条（不在参与时间活动范围内）
  const isShowTipBar = useMemo(() => {
    if (promotionData?.joinStartTime && promotionData?.joinEndTime) {
      const now = dayjs()
      return !(
        now.isAfter(promotionData.joinStartTime) &&
        now.isBefore(promotionData.joinEndTime)
      )
    }

    return false
  }, [promotionData?.joinEndTime, promotionData?.joinStartTime])

  const awardTimeString = useMemo(() => {
    if (promotionData?.awardStartTime && promotionData?.awardEndTime) {
      return (
        dayjs(promotionData?.awardStartTime).format('DD/MM/YYYY') +
        ' - ' +
        dayjs(promotionData?.awardEndTime).format('DD/MM/YYYY')
      )
    }

    return ''
  }, [promotionData?.awardEndTime, promotionData?.awardStartTime])

  const [loadingGetStates, setLoadingGetStates] = useState<boolean[]>([])

  const awardList = useMemo(() => {
    return (
      promotionData?.awardList.map((item, index) => {
        return { ...item, loading: loadingGetStates[index] }
      }) || []
    )
  }, [loadingGetStates, promotionData?.awardList])

  // 进度条宽度
  const progressWidth = useMemo(() => {
    const length = awardList.length - 1
    const filterLength =
      awardList.filter((item) => item.matchCondition || item.received).length -
      1
    const result =
      ((filterLength > 0 ? filterLength : 0) / (length > 0 ? length : 0)) * 100
    return (result > 100 ? 100 : result) + '%'
  }, [awardList])

  // 活动规则
  const ruleTexts = useMemo(() => {
    if (promotionData?.ruleDesc) {
      return promotionData.ruleDesc.split('\n')
    }
    return []
  }, [promotionData?.ruleDesc])

  // 参与活动
  const { mutate: applyMutate } = useApplyEuropeanPreheat()
  const [loadingApply, setLoadingApply] = useState(false)
  const onApply = () => {
    setLoadingApply(true)
    applyMutate(null, {
      onSuccess: () => {
        toast.success('Tham gia thành công')
        refetch()
      },
      onSettled: () => {
        setLoadingApply(false)
      },
    })
  }

  // 领取奖励
  const { mutate: getMutate } = useGetEuroPreheatRewards()
  const onGetAward = async (item: EuropeanPreheatAward, index: number) => {
    setLoadingGetStates((prev) => {
      const newState = [...prev]
      newState[index] = true
      return newState
    })

    getMutate(
      { rewardId: item.id },
      {
        onSuccess: () => {
          toast.success('Đã nhận thành công')
          refetch()
        },
        onSettled: () => {
          setLoadingGetStates((prev) => {
            const newState = [...prev]
            newState[index] = false
            return newState
          })
        },
      }
    )
  }

  const pathname = usePathname()
  // 活动列表
  const bannerUrl = useBannerUrl(pathname)

  return (
    <DetailsLayout bannerUrl={bannerUrl}>
      <Directions
        time={timeString}
        participants={levelText}
        afterItems={[
          {
            icon: '/promotion/details/tickSVG.svg',
            label: 'Điều kiện tham gia',
            value: conditionsValue,
          },
        ]}
      />

      {
        <>
          {/* 参与活动按钮 是否满足参与条件并且未参与活动才展示 */}
          {promotionData?.joinCondition && !promotionData?.joined && (
            <BaseButton
              loading={loadingApply}
              onClick={onApply}
              className={styles.applyButton}
            >
              THAM GIA SỰ KIỆN
            </BaseButton>
          )}

          <TipBar
            text={`Thời gian nhận thưởng ${awardTimeString}`}
            showIcon={false}
          />

          <div className={styles.preheatWrap}>
            <div className={styles.preheatContent}>
              <div className={styles.numberOfPeople}>
                <Image
                  alt="icon"
                  src={'/promotion/details/icon_people.svg'}
                  width="40"
                  height="40"
                />
                <span className={styles.number}>
                  {amountFilter(promotionData?.totalCount || 0)}
                </span>
                <p className={styles.text}>Hội viên tham gia</p>
              </div>

              <div className={styles.progressContainer}>
                <div
                  style={{ width: progressWidth }}
                  className={styles.progress}
                ></div>

                {!!awardList.length &&
                  awardList.map((item, index) => {
                    return (
                      <div
                        key={item.id}
                        className={`${styles.progressStep} ${item.received ? styles.received : item.matchCondition ? styles.active : ''}`}
                      >
                        {/* 领取按钮 */}
                        {item.matchCondition && !item.received && (
                          <BaseButton
                            loading={item.loading}
                            onClick={() => onGetAward(item, index)}
                            className={styles.getButton}
                          >
                            Nhận thưởng
                          </BaseButton>
                        )}

                        <div className={styles.bottom}>
                          <div
                            className={`${styles.number} ${item.matchCondition || item.received ? styles.active : ''}`}
                          >
                            {amountFilter(item.conditionUserCount || 0)}
                          </div>
                          <div>
                            {item.received
                              ? 'Đã nhận'
                              : item.matchCondition
                                ? 'Đã đạt'
                                : 'Chưa đạt'}
                          </div>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>

            <div className={styles.preheatBanners}>
              <Image
                className={styles.banner}
                alt="icon"
                src={'/promotion/details/eurocup-preheat1.png'}
                width="276"
                height="120"
              />

              <Image
                className={styles.banner}
                alt="icon"
                src={'/promotion/details/eurocup-preheat2.png'}
                width="276"
                height="120"
              />

              <Image
                className={styles.banner}
                alt="icon"
                src={'/promotion/details/eurocup-preheat3.png'}
                width="276"
                height="120"
              />

              <Image
                className={styles.banner}
                alt="icon"
                src={'/promotion/details/eurocup-preheat4.png'}
                width="276"
                height="120"
              />
            </div>
          </div>

          <DetailsRule ruleTexts={ruleTexts} />
        </>
      }

      {isLoading && (
        <div className={styles.loading}>
          <BaseLoading fixed={false} />
        </div>
      )}
    </DetailsLayout>
  )
}

export default EuroCupPreheatPage
