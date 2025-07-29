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
  useGetLuckyOrderConfig,
  useGetActivityRule,
  useGetLuckyOrderRewards,
  useApplyLuckyOrder,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import {
  IGetLuckyOrderRewardsResponse,
  IGetLuckyOrderConfigResponse,
} from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { applyLuckyOrder } from '@/hp/service/promotion'
import { Button } from '@/components/ui/button'

const LuckyOrder = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()
  const [effective, setEffective] = useState(false)
  const [loading, setLoading] = useState(false)
  const [configData, setConfigData] = useState<IGetLuckyOrderConfigResponse>()
  const [rewardsData, setRewardsData] =
    useState<IGetLuckyOrderRewardsResponse>()
  const [currentPage, setCurrentPage] = useState(1)
  const { data: data, refetch } = useGetLuckyOrderConfig()
  useEffect(() => {
    setConfigData(data?.data || null)
  }, [data])

  useEffect(() => {
    const levels = configData?.levels || []
    setEffective(isLogin && levels.includes(user?.vipLevel))
  }, [configData, isLogin, user?.vipLevel])

  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  const { data: ruleData } = useGetActivityRule({ activityType: 19 })
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(configData?.levels || [])
  const [timeString, setTimeString] = useState('-')
  // const [appleing, setAppleing] = useState(false)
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

  const { mutate: mutateRewards } = useGetLuckyOrderRewards()

  const totalPages = Math.max(Math.ceil((rewardsData?.total || 0) / 10), 1)
  //mock
  // const totalPages = Math.max(Math.ceil((100) / 10), 1)
  const fetchRewardsData = async (page: number) => {
    if (!isLogin) return
    setLoading(true)
    mutateRewards(
      {
        current: page,
        size: 10,
      },
      {
        onSuccess: (response: any) => {
          setRewardsData(response?.data || null)
          //mock data
          // let data = response?.data || null
          // if (!data || !data.records || data.records.length === 0) {
          //   const statuses = [0, 1, 2, 4, 6, 8, 12, 14]
          //   data = {
          //     records: Array.from({ length: 10 }, (_, index) => ({
          //       orderId: index + 10000000,
          //       rewardMultiple: Math.floor(Math.random() * 10) + 1,
          //       status: statuses[index % statuses.length],
          //     })),
          //   }
          // }
          // setRewardsData(data)
          setLoading(false)
        },
        onError: () => {
          console.error('Error fetching rank data')
          setLoading(false)
        },
      }
    )
  }

  useEffect(() => {
    fetchRewardsData(currentPage)
  }, [])

  const { mutate: mutateApply } = useApplyLuckyOrder()

  const onApplyReward = (orderId: string) => {
    mutateApply(
      { orderId: orderId },
      {
        onSuccess: () => {
          fetchRewardsData(currentPage)
          return toast.success(t('profile.funding.success'))
        },
        onError: (error) => {
          fetchRewardsData(currentPage)
          return toast.error(t('profile.funding.fail'))
        },
      }
    )
  }

  const configColumns = [
    {
      value:
        'Nạp tiền trong ngày ≥ ' + amountFormatTr(configData?.dailyRecharge),
      label: 'Điều kiện tham gia',
    },
    {
      value: '-', //'Số tận cùng bằng x',
      label: 'Số đuôi đơn cược',
    },
    {
      value: '-', //'Cược hợp lệ x lần',
      label: 'Bội số tiền thưởng',
    },
    {
      value: (configData?.multiple ? configData?.multiple : '-') + ' vòng cược',
      label: 'Vòng cược',
    },
  ]

  const rewardsColumns = [
    {
      value: 'orderId',
      label: 'Mã số đơn trúng thưởng',
    },
    {
      value: 'rewardAmount',
      label: 'Nhận quà tặng',
    },
    {
      value: 'status',
      label: 'Trạng thái tiền thưởng',
    },
  ]

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
    fetchRewardsData(newPage)
  }

  const handleApplyClick = (orderId: string) => {
    if (orderId) {
      onApplyReward(orderId)
      fetchRewardsData(currentPage)
    }
  }

  const getBtn = (status: number = 0, betAmount?: number) => {
    switch (status) {
      case 0:
        return {
          text: t('promotion.details.notAchieved'),
          className: 'not-achieved',
        }
      case 1:
        return {
          text: t('promotion.details.reviewing'),
          className: 'reviewing',
        }
      case 2:
        return {
          text: t('promotion.details.claimBonus'),
          className: 'active',
        }
      case 4:
        return {
          text: t('promotion.details.receiving'),
          className: 'achieved',
        }
      case 6:
        return {
          text: t('promotion.details.received'),
          className: 'achieved',
        }
      case 8:
        return {
          text: t('promotion.details.rejected'),
          className: 'rejected',
        }
      case 12:
        return {
          text: t('promotion.details.invalid'),
          className: 'not-achieved',
        }
      case 14:
        return {
          // text: `${amountFormatTr()}/${amountFormatTr(betAmount)}`,
          text: '-',
          className: 'progress',
        }
    }
  }

  const renderPageNumbers = () => {
    const pageNumbers = []
    const totalPagesToShow = 8
    const halfPagesToShow = Math.floor(totalPagesToShow / 2)

    if (totalPages <= totalPagesToShow + 2) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <button
            key={i}
            className={i === currentPage ? 'selected' : ''}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        )
      }
    } else {
      let startPage = Math.max(1, currentPage - halfPagesToShow)
      let endPage = Math.min(totalPages, currentPage + halfPagesToShow - 1)

      if (currentPage <= halfPagesToShow) {
        endPage = totalPagesToShow
      } else if (currentPage + halfPagesToShow - 1 >= totalPages) {
        startPage = totalPages - totalPagesToShow + 1
      }

      for (let i = startPage; i <= endPage; i++) {
        pageNumbers.push(
          <button
            key={i}
            className={i === currentPage ? 'selected' : ''}
            onClick={() => handlePageChange(i)}
          >
            {i}
          </button>
        )
      }

      if (startPage > 2) {
        pageNumbers.unshift(<span key="start-ellipsis">...</span>)
        pageNumbers.unshift(
          <button key={1} onClick={() => handlePageChange(1)}>
            1
          </button>
        )
      } else if (startPage === 2) {
        pageNumbers.unshift(
          <button key={1} onClick={() => handlePageChange(1)}>
            1
          </button>
        )
      }

      if (endPage < totalPages - 1) {
        pageNumbers.push(<span key="end-ellipsis">...</span>)
        pageNumbers.push(
          <button key={totalPages} onClick={() => handlePageChange(totalPages)}>
            {totalPages}
          </button>
        )
      } else if (endPage === totalPages - 1) {
        pageNumbers.push(
          <button key={totalPages} onClick={() => handlePageChange(totalPages)}>
            {totalPages}
          </button>
        )
      }
    }

    return pageNumbers
  }

  return (
    <>
      <DetailsLayout bannerUrl={bannerUrl}>
        <div className="details-layout">
          <div className="content">
            <div className="lucky-order-detail">
              <Directions time={timeString} participants={levelText} />
              <div className="config-table">
                <table>
                  <thead>
                    <tr>
                      {configColumns.map((col) => (
                        <th key={col.label}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {configData?.luckyRules &&
                    configData?.luckyRules?.length > 0 ? (
                      configData?.luckyRules.map(
                        ({ luckyNum, reward }, index) => (
                          <tr key={index}>
                            {index === 0 && (
                              <td rowSpan={configData?.luckyRules.length}>
                                Nạp tiền trong ngày ≥&nbsp;
                                {amountFormatTr(configData?.dailyRecharge)}
                              </td>
                            )}
                            <td>Số tận cùng bằng {luckyNum}</td>
                            <td>Cược hợp lệ x{reward} lần</td>
                            {index === 0 && (
                              <td
                                className="merge-col"
                                rowSpan={configData?.luckyRules.length}
                              >
                                {configData?.multiple} vòng cược
                              </td>
                            )}
                          </tr>
                        )
                      )
                    ) : (
                      <tr>
                        {configColumns.map((col) => (
                          <td key={col.label}>{col.value}</td>
                        ))}
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className="rewards-table">
                <table>
                  <thead>
                    <tr>
                      {rewardsColumns.map((col) => (
                        <th key={col.label}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rewardsData?.records?.map((record, index) => (
                      <tr key={index}>
                        <td>{record.orderId}</td>
                        <td>Cược hợp lệ x{record.rewardMultiple} lần</td>
                        <td>
                          <Button
                            onClick={() =>
                              handleApplyClick(record.orderId || '')
                            }
                            disabled={record.status !== 2}
                            className={`bonus-btn ${
                              getBtn(record.status)?.className
                            }`}
                          >
                            {getBtn(record.status)?.text}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rewards-pagination">
                <button
                  className="arrow"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  &lt;
                </button>
                {renderPageNumbers()}
                <button
                  className="arrow"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  &gt;
                </button>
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

export default LuckyOrder
