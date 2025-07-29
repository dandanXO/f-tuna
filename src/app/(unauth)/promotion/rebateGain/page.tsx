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
  useGetRebateGainConfig,
  useGetActivityRule,
  useGetRebateGainRecords,
  useApplyRebateGain,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import {
  IGetRebateGainRecordsResponse,
  IGetRebateGainConfigResponse,
} from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { SSRQuery } from '@/hp/controller/homePage'
import { getGamePlatform } from '@/app/(unauth)/promotion/hooks/usePlatform'

const RebateGain = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()
  const [effective, setEffective] = useState(false)
  const [loading, setLoading] = useState(false)
  const { data: gamesInfos } = SSRQuery.useGameInfos()
  const [configData, setConfigData] = useState<IGetRebateGainConfigResponse>()
  const [recordsData, setRecordsData] =
    useState<IGetRebateGainRecordsResponse>()
  const [currentPage, setCurrentPage] = useState(1)
  const { data: data, refetch } = useGetRebateGainConfig()
  useEffect(() => {
    setConfigData(data?.data || null)
    //mock
    // const mockConfigData: IGetRebateGainConfigResponse = {
    //   availGames: [1, 2],
    //   dailyRecharge: 1032150,
    //   endTime: dayjs().add(1, 'month').unix(),
    //   levels: [1, 2, 3, 9, 0],
    //   multiple: 577,
    //   rebateLimit: 1034500,
    //   rebateRate: 107,
    //   startTime: dayjs().subtract(1, 'month').unix(),
    // }
    // setConfigData(mockConfigData)
  }, [data])

  useEffect(() => {
    const levels = configData?.levels || []
    setEffective(isLogin && levels.includes(user?.vipLevel))
  }, [configData, isLogin, user?.vipLevel])

  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  const { data: ruleData } = useGetActivityRule({ activityType: 21 })
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  // 参与对象信息
  const { levelText } = useVipLevel(configData?.levels || [])
  const [timeString, setTimeString] = useState('-')
  const [platformString, setPlatformString] = useState('')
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
  useEffect(() => {
    if (configData?.availGames && configData?.availGames.length > 0) {
      const platformDesc = getGamePlatform(configData.availGames, gamesInfos)
      setPlatformString(platformDesc)
    }
  }, [configData?.availGames, gamesInfos])

  const { mutate: mutateRewards } = useGetRebateGainRecords()
  const totalPages = Math.max(Math.ceil((recordsData?.total || 0) / 10), 1)
  //mock
  // const totalPages = Math.max(Math.ceil(300 / 10), 1)
  const fetchRecordsData = async (page: number) => {
    if (!isLogin) return
    setLoading(true)
    mutateRewards(
      {
        current: page,
        size: 10,
      },
      {
        onSuccess: (response: any) => {
          setRecordsData(response?.data || null)
          //mock data
          // const mockRecordsData: IGetRebateGainRecordsResponse = {
          //   current: 1,
          //   pages: 299,
          //   records: [
          //     {
          //       id: 99878,
          //       reward: 134700,
          //       dailyRecharge: 29099200,
          //       validBetAmount: 323300,
          //       status: 2,
          //       statisticsDate: dayjs().subtract(1, 'day').toISOString(),
          //     },
          //     {
          //       id: 291,
          //       reward: 150,
          //       dailyRecharge: 28950,
          //       validBetAmount: 35670,
          //       status: 4,
          //       statisticsDate: dayjs().subtract(9, 'day').toISOString(),
          //     },
          //     {
          //       id: 296,
          //       reward: 15450,
          //       dailyRecharge: 25670,
          //       validBetAmount: 367450,
          //       status: 6,
          //       statisticsDate: dayjs().subtract(7, 'day').toISOString(),
          //     },
          //     {
          //       id: 299,
          //       reward: 143450,
          //       dailyRecharge: 254540,
          //       validBetAmount: 3234350,
          //       status: 8,
          //       statisticsDate: dayjs().subtract(3, 'day').toISOString(),
          //     },
          //   ],
          //   size: 10,
          // }
          // setRecordsData(mockRecordsData)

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
    fetchRecordsData(currentPage)
  }, [])

  const { mutate: mutateApply } = useApplyRebateGain()

  const onApplyReward = (giftId: number) => {
    mutateApply(
      { giftId: giftId },
      {
        onSuccess: () => {
          refetch()
          fetchRecordsData(currentPage)
          return toast.success(t('profile.funding.success'))
        },
        onError: (error) => {
          refetch()
          fetchRecordsData(currentPage)
          return toast.error(t('profile.funding.fail'))
        },
      }
    )
  }

  const configColumns = useMemo(
    () => [
      {
        value: 'Thể thao',
        label: 'Trò chơi',
      },
      {
        value: platformString
          ? platformString
          : t('promotion.detailsDesc.allPlatforms'),
        label: 'Sảnh',
      },
      {
        value: configData?.rebateRate ? configData.rebateRate + '%' : '-',
        label: 'Hoàn trả phát thêm',
      },
      {
        value: configData?.multiple ? configData?.multiple + ' vòng cược' : '-',
        label: 'Vòng cược yêu cầu',
      },
    ],
    [platformString, configData, t]
  )

  const recordsColumns = [
    {
      value: '',
      label: 'Nạp tiền trong ngày',
    },
    {
      value: '',
      label: 'Số tiền cược hợp lệ',
    },
    {
      value: '',
      label: 'Số tiền hoàn trả',
    },
    {
      value: 'status',
      label: 'Trạng thái tiền thưởng',
    },
  ]

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
    fetchRecordsData(newPage)
  }

  const handleApplyClick = (giftId: number) => {
    if (giftId) {
      onApplyReward(giftId)
      fetchRecordsData(currentPage)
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
            <div className="rebate-gain-detail">
              <Directions
                time={timeString}
                participants={levelText}
                platforms={platformString}
              />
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
                    <tr>
                      {configColumns.map((col) => (
                        <td key={col.label}>{col.value}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="records-table">
                <table>
                  <thead>
                    <tr>
                      {recordsColumns.map((col) => (
                        <th key={col.label}>{col.label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {recordsData?.records?.map((record, index) => (
                      <tr key={index}>
                        <td>{`${amountFormatTr(record.dailyRecharge)} - ${dayjs(record.statisticsDate).format('YYYY/MM/DD')}`}</td>
                        <td>{amountFormatTr(record.validBetAmount)}</td>
                        <td>{amountFormatTr(record.reward)}</td>
                        <td>
                          <Button
                            onClick={() => handleApplyClick(record.id || 0)}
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
              <div className="records-pagination">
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

export default RebateGain
