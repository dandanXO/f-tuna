'use client'
import React, { useMemo, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import '../promoDetails.scss'
import './page.scss'
import Directions from '@/app/(unauth)/promotion/components/directions'
import { useVipLevel } from '@/app/(unauth)/promotion/hooks/useVipLevel'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { usePathname } from 'next/navigation'
import { useBannerUrl } from '../hooks/useBanner'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import DetailsRule from '../components/DetailsRule'
import {
  useGetBalanceInterestConfig,
  useGetBalanceInterestRule,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { IGetBalanceInterestConfigResponse } from '@/hp/service/promotion/types'
import { useUserBalance } from '@/hp/querys/user'
import toast from 'react-hot-toast'
import { applyBalanceInterest } from '@/hp/service/promotion'

const BalanceInterest = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()
  const { data: userBalance, refetch: refetchBalance } = useUserBalance(
    Number(user?.id || 0)
  )

  const balance = userBalance?.balance || 0
  const [configData, setConfigData] =
    useState<IGetBalanceInterestConfigResponse>()

  const { data: data, refetch } = useGetBalanceInterestConfig()
  const [effective, setEffective] = useState(false)
  useEffect(() => {
    setConfigData(data?.data || null)
  }, [data])

  useEffect(() => {
    const levels = configData?.userLevel || []
    setEffective(
      isLogin &&
        levels.includes(user?.vipLevel) &&
        balance >= (configData?.condition || 0)
    )
  }, [configData, balance, isLogin, user?.vipLevel])

  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  const { data: ruleData } = useGetBalanceInterestRule()
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(configData?.userLevel || [])
  const [timeString, setTimeString] = useState('-')
  const [appleing, setAppleing] = useState(false)
  useEffect(() => {
    if (configData?.startTime && configData?.endTime) {
      setTimeString(
        dayjs(configData?.startTime).format('DD/MM/YYYY') +
          ' - ' +
          dayjs(configData?.endTime).format('DD/MM/YYYY')
      )
    } else {
      setTimeString('-')
    }
  }, [configData?.endTime, configData?.startTime])

  const onApplyInterest = async () => {
    try {
      setAppleing(true)
      const res = await applyBalanceInterest()
      toast.success(t('profile.funding.success'))
    } catch (error) {
      toast.error(t('profile.funding.fail'))
    } finally {
      setAppleing(false)
      refetch()
      refetchBalance()
    }
  }

  const interestColumns = [
    {
      value: 'Số dư tài khoản ≥ ' + amountFormatTr(configData?.condition),
      label: 'Yêu cầu tham gia',
    },
    {
      value: '88%',
      label: 'Lãi suất hằng năm',
    },
    {
      value:
        configData?.interestLimit && configData?.interestLimit === -1
          ? 'Không giới hạn'
          : amountFormatTr(configData?.interestLimit),
      label: 'Giới hạn lãi suất',
    },
    {
      value:
        (configData?.statisticTime ? configData?.statisticTime : '-') +
        ' hàng ngày',
      label: 'Thời gian kết toán',
    },
  ]

  const handleJoinClick = () => {
    if (!configData?.joined) {
      onApplyInterest()
    }
  }

  return (
    <>
      <DetailsLayout bannerUrl={bannerUrl}>
        <div className="details-layout">
          <div className="content">
            <div className="balance-interest-detail">
              <Directions time={timeString} participants={levelText} />
              <div className="interest-table">
                <table>
                  <thead>
                    <tr>
                      {interestColumns.map((col) => (
                        <th key={col.label}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {interestColumns.map((col) => (
                        <td key={col.label}>{col.value}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
                {!configData?.joined && (
                  <button
                    className="btn-apply"
                    onClick={handleJoinClick}
                    disabled={!effective || appleing}
                  >
                    ĐĂNG KÝ THAM GIA
                    <img src="/promotion/icon_arrow_in.svg" />
                  </button>
                )}
              </div>
            </div>
          </div>
          <DetailsRule
            ruleTexts={ruleTexts}
            title={'CHÍNH SÁCH KHUYẾN MÃI'}
            titleCenter={true}
          />
        </div>
      </DetailsLayout>
    </>
  )
}

export default BalanceInterest
