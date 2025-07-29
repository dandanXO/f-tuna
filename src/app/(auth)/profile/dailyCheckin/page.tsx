'use client'
import PHeader from '../Pheader'
import styles from './styles.module.scss'
import CheckinItem from './CheckinItem'
import { useLocale } from '@/hp/component/Locale'
import { amountFilter } from '@/utils/common'
import { useMemo, useState } from 'react'
import {
  useApplyDailyCheckIn,
  useGetDailyCheckInByUser,
  useGetDailyCheckInConfig,
  useGetDailyCheckInRule,
} from '@/hp/querys/promotion'
import CheckinDialog from '@/app/(auth)/profile/dailyCheckin/CheckinDialog'
import BaseLoading from '@/components/BaseLoading'
import { useRouter } from 'next/navigation'

type ItemType = {
  day: number
  bonus: number
  active: boolean
  pending: boolean
  text: string
  className: string
  loading: boolean
}

const DailyCheckinPage = () => {
  const t = useLocale()
  const router = useRouter()

  const { data: configData, isLoading: isLoadingConfig } =
    useGetDailyCheckInConfig()
  const config = useMemo(() => configData?.data, [configData])

  const {
    data: userCheckinData,
    isLoading: isLoadingUserCheckin,
    refetch: refetchUserCheckinData,
  } = useGetDailyCheckInByUser()
  const userCheckin = useMemo(() => userCheckinData?.data, [userCheckinData])

  const { data: rules } = useGetDailyCheckInRule({ coins: 'VND' })

  const loading = useMemo(() => {
    return isLoadingConfig || isLoadingUserCheckin
  }, [isLoadingConfig, isLoadingUserCheckin])

  const [loadingStates, setLoadingStates] = useState<boolean[]>([])
  const [showDialog, setShowDialog] = useState(false)
  const [bonusesReceived, setBonusesReceived] = useState(0)

  const reached = useMemo(
    () => (userCheckin?.rechargeAmount ?? 0) >= (config?.rechargeAmount ?? 0),
    [userCheckin, config]
  )

  const list = useMemo<ItemType[]>(() => {
    const userContinuous = userCheckin?.continuous ?? 0
    const todayCheckIn = userCheckin?.todayCheckIn ?? false

    return (
      config?.bonus.map((item, index) => {
        const _default = {
          active: false,
          pending: false,
          loading: loadingStates[index],
          text: t('promotion.dailyCheckin.already'),
          className: '',
          bonus: item,
          day: index + 1,
        }

        // 待签到和今日已签到
        if (
          index > userContinuous ||
          (todayCheckIn && index === userContinuous)
        ) {
          return {
            ..._default,
            pending: true,
            className: 'pending',
            text: t('promotion.dailyCheckin.pending'),
          }
        }

        if (index === userContinuous) {
          return {
            ..._default,
            active: true,
            className: 'active',
            text: reached
              ? t('promotion.dailyCheckin.active')
              : t('global.deposit'),
          }
        }

        return _default
      }) || []
    )
  }, [config, userCheckin, loadingStates, t, reached])

  const percentage = useMemo(() => {
    let result =
      (Number(userCheckin?.rechargeAmount ?? 0) /
        Number(config?.rechargeAmount ?? 0)) *
      100
    return result > 100 ? 100 : Math.round(result)
  }, [userCheckin, config])

  const { mutate: applyMutate } = useApplyDailyCheckIn()

  const onCheckin = async (item: ItemType, index: number) => {
    if (!item.active) return

    if (!reached) {
      // setShowDialog(true)
      router.push('/wallet?tab=deposit')
      return
    }

    setLoadingStates((prev) => {
      const newState = [...prev]
      newState[index] = true
      return newState
    })

    applyMutate(
      {},
      {
        onSuccess: () => {
          setBonusesReceived(item.bonus)
          setShowDialog(true)
          refetchUserCheckinData()
        },
        onSettled: () => {
          setLoadingStates((prev) => {
            const newState = [...prev]
            newState[index] = false
            return newState
          })
        },
      }
    )
  }

  return (
    <>
      <PHeader actived="dailyCheckin" />

      <div className={styles.dailyCheckin}>
        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.headerItem}>
              <p>{t('promotion.dailyCheckin.continuous')}</p>
              <p className={styles.value}>
                {userCheckin?.continuous ?? 0} {t('promotion.dailyCheckin.day')}
              </p>
            </div>
            <div className={styles.headerItem}>
              <p>{t('promotion.dailyCheckin.receivedAmount')}</p>
              <p className={styles.value}>
                {amountFilter(userCheckin?.receivedAmount)}
              </p>
            </div>
            <div className={styles.headerItem}>
              <div className={styles.progress}>
                <p className={styles.progressText}>
                  <span>{t('promotion.dailyCheckin.rechargeAmount')}</span>
                  <span>
                    {amountFilter(userCheckin?.rechargeAmount)} /{' '}
                    {amountFilter(config?.rechargeAmount)} VNĐ
                  </span>
                </p>
                <div className={styles.progressBar}>
                  <div
                    style={{ width: percentage + '%' }}
                    className={styles.progressPortion}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {!!list.length && !loading && (
            <div className={styles.checkinList}>
              {list.map((item, index) => (
                <CheckinItem
                  key={index}
                  {...item}
                  loading={item.loading}
                  disabled={!item.active}
                  onClick={() => onCheckin(item, index)}
                />
              ))}
            </div>
          )}

          {loading && (
            <div className={styles.loading}>
              <BaseLoading fixed={false} />
            </div>
          )}
        </div>

        {rules && rules.data.length > 0 && (
          <div className={styles.rules}>
            <p>{t('promotion.dailyCheckin.rulesTitle')}</p>
            {rules?.data.map((item, index) => (
              <pre key={index}>{item.description}</pre>
            ))}
          </div>
        )}
      </div>

      <CheckinDialog
        open={showDialog}
        type={reached ? 'success' : 'warning'}
        bonus={bonusesReceived}
        onOpenChange={setShowDialog}
      />
    </>
  )
}

export default DailyCheckinPage
