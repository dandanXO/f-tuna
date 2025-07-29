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
  useGetActivityRule,
  useGetSpringRankingConfig,
  useGetSpringRankingRecords,
  useApplySpringRankingReward,
  useGetSpringRankingByUser,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import {
  IGetSpringRankingConfigResponse,
  IGetSpringRankingRecordsResponse,
  UserSpringRankingResponse,
} from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { SSRQuery } from '@/hp/controller/homePage'
import { getGamePlatform } from '@/app/(unauth)/promotion/hooks/usePlatform'
import { useContentStatus } from '@/app/(unauth)/promotion/hooks/useContentStatus'

const SpringFestivalRanking = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()
  const [effective, setEffective] = useState(false)
  const [loading, setLoading] = useState(false)
  const { data: gamesInfos } = SSRQuery.useGameInfos()
  const [selectedDate, setSelectedDate] = useState('')
  const [configData, setConfigData] =
    useState<IGetSpringRankingConfigResponse>()
  const [recordsData, setRecordsData] =
    useState<IGetSpringRankingRecordsResponse>()
  const [userRankingRecord, setUserRankingRecord] =
    useState<UserSpringRankingResponse[]>()
  const [currentPage, setCurrentPage] = useState(1)
  const { data: data, refetch } = useGetSpringRankingConfig()
  useEffect(() => {
    setConfigData(data?.data || null)
    //mock
    // const mockConfigData: IGetSpringRankingConfigResponse = {
    //   availGames: [1, 2],
    //   endTime: dayjs().add(1, 'month').unix(),
    //   levels: [1, 2, 3, 9, 0],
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
  const { data: ruleData } = useGetActivityRule({ activityType: 22 })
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

  const { mutate: mutateRankRecords } = useGetSpringRankingRecords()
  const totalPages = Math.max(Math.ceil((recordsData?.total || 0) / 10), 1)
  //mock
  // const totalPages = Math.max(Math.ceil(300 / 10), 1)
  const fetchRecordsData = async (page: number, date: string) => {
    // if (!isLogin) return
    setLoading(true)
    mutateRankRecords(
      {
        current: page,
        size: 10,
        statisticDate: dayjs(date).format('YYYY-MM-DD'),
        // userId: user?.id || 0,
      },
      {
        onSuccess: (response: any) => {
          setRecordsData(response?.data || null)
          setLoading(false)
        },
        onError: () => {
          console.error('Error fetching rank data')
          setLoading(false)
          //mock data
          // const mockRecordsData: IGetSpringRankingRecordsResponse = {
          //   current: 1,
          //   pages: 299,
          //   size: 10,
          //   records: [
          //     {
          //       id: 1,
          //       username: 'User1',
          //       ranking: 1,
          //       recharge: 10343460,
          //       award: 32450,
          //       statisticDate: 20230101,
          //       status: 1,
          //     },
          //     {
          //       id: 2,
          //       username: 'User2',
          //       ranking: 2,
          //       recharge: 93335,
          //       award: 45235,
          //       statisticDate: 20230101,
          //       status: 2,
          //     },
          //     // Add more mock records as needed
          //   ],
          //   total: 2990,
          //   totalType: 1,
          // }
          // setRecordsData(mockRecordsData)
        },
      }
    )
  }

  const { mutate: mutateApplyAward } = useApplySpringRankingReward()
  const onApplyAward = (rankId: number) => {
    mutateApplyAward(
      { rankId: rankId },
      {
        onSuccess: () => {
          refetch()
          refetchuserRankingData()
          return toast.success(t('profile.funding.success'))
        },
        onError: () => {
          refetch()
          refetchuserRankingData()
          fetchRecordsData(currentPage, selectedDate)
          return toast.error(t('profile.funding.fail'))
        },
      }
    )
  }

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
  }

  const handleApplyClick = (rankId: number) => {
    if (rankId) {
      onApplyAward(rankId)
    }
  }

  const { data: userRankingData, refetch: refetchuserRankingData } =
    useGetSpringRankingByUser(isLogin)

  useEffect(() => {
    setLoading(false)
    setUserRankingRecord(userRankingData?.data || null)
    //mock
    // if (
    //   userRankingData &&
    //   userRankingData.data &&
    //   userRankingData.data.length > 0
    // ) {
    //   setLoading(false)
    //   setUserRankingRecord(userRankingData?.data || null)
    // } else {
    //   //mock
    //   // const mockUserRankingData: UserSpringRankingResponse[] = [
    //   //   {
    //   //     id: 1,
    //   //     userName: 'User1',
    //   //     ranking: 1,
    //   //     recharge: 1032430,
    //   //     award: 5342340,
    //   //     statisticDate: '2023-01-01',
    //   //     status: 1,
    //   //   },
    //   //   {
    //   //     id: 2,
    //   //     userName: 'User2',
    //   //     ranking: 2,
    //   //     recharge: 3453495,
    //   //     award: 434235,
    //   //     statisticDate: '2023-01-02',
    //   //     status: 2,
    //   //   },
    //   //   {
    //   //     id: 3,
    //   //     userName: 'User3',
    //   //     ranking: 3,
    //   //     recharge: 93235,
    //   //     award: 45,
    //   //     statisticDate: '2023-01-03',
    //   //     status: 3,
    //   //   },
    //   //   {
    //   //     id: 4,
    //   //     userName: 'User4',
    //   //     ranking: 4,
    //   //     recharge: 911235,
    //   //     award: 4532,
    //   //     statisticDate: '2023-01-04',
    //   //     status: 4,
    //   //   },
    //   // ]
    //   // setUserRankingRecord(mockUserRankingData)
    // }
  }, [userRankingData])

  const dateButtons = configData
    ? Array.from(
        {
          length:
            dayjs(configData.endTime).diff(dayjs(configData.startTime), 'day') +
            1,
        },
        (_, i) => dayjs(configData.startTime).add(i, 'day')
      )
    : []

  useEffect(() => {
    //查询当天
    setSelectedDate(dayjs().subtract(1, 'day').format('YYYYMMDD'))
    setCurrentPage(1)
  }, [configData])

  useEffect(() => {
    if (selectedDate) {
      fetchRecordsData(currentPage, selectedDate)
      if (isLogin) {
        refetchuserRankingData()
      }
      // Ensure selected date is visible in the current page of date buttons
      const selectedIndex = dateButtons.findIndex(
        (date) => date.format('YYYYMMDD') === selectedDate
      )
      console.log(selectedIndex, dateButtons, selectedDate, 'select index,')
      if (selectedIndex >= 0) {
        const newStartIndex =
          Math.floor(selectedIndex / dateButtonsPerPage) * dateButtonsPerPage
        setDateStartIndex(newStartIndex)
      }
    }
  }, [configData, currentPage, selectedDate, isLogin])

  const handleDateChange = (date: string) => {
    if (date !== selectedDate) {
      setSelectedDate(date)
      setCurrentPage(1)
    }
  }

  const [dateStartIndex, setDateStartIndex] = useState(0)
  const dateButtonsPerPage = 6 // 每行显示的按钮数量

  const handleDatePrevClick = () => {
    setDateStartIndex((prevIndex) =>
      Math.max(prevIndex - dateButtonsPerPage, 0)
    )
  }

  const handleDateNextClick = () => {
    setDateStartIndex((prevIndex) =>
      Math.min(
        prevIndex + dateButtonsPerPage,
        dateButtons.length - dateButtonsPerPage
      )
    )
  }

  const rewardsColumns = [
    {
      value: '',
      label: 'Xếp hạng',
    },
    {
      value: '',
      label: 'Nạp tiền trong ngày',
    },
    {
      value: '',
      label: 'Phần thưởng',
    },
    {
      value: '',
      label: 'Trạng thái tiền thưởng',
    },
  ]

  const recordsColumns = [
    {
      value: '',
      label: 'Xếp hạng',
    },
    {
      value: '',
      label: 'Tên người dùng',
    },
    {
      value: '',
      label: 'Nạp tiền trong ngày',
    },
    {
      value: '',
      label: 'Phần thưởng',
    },
  ]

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
            <div className="spring-festival-ranking-detail">
              <Directions
                time={timeString}
                participants={levelText}
                platforms={platformString}
              />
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
                    {userRankingRecord?.map((record, index) => (
                      <tr key={index}>
                        <td>
                          {record.ranking} <br />
                          {dayjs(record.statisticDate).format('DD/MM/YYYY')}
                        </td>
                        <td>{amountFormatTr(record.recharge)}</td>
                        <td>{amountFormatTr(record.award)}</td>
                        <td>
                          <Button
                            onClick={() => handleApplyClick(record.id || 0)}
                            disabled={record.status !== 2}
                            className={`bonus-btn ${
                              useContentStatus(record.status, '-')?.className
                            }`}
                          >
                            {useContentStatus(record.status, '-')?.text}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="records-content">
                <div className="records-title">BẢNG XẾP HẠNG</div>
                <div className="date-selector">
                  <button
                    className="arrow left"
                    onClick={handleDatePrevClick}
                    disabled={dateStartIndex === 0}
                  >
                    &lt;
                  </button>
                  {dateButtons
                    .slice(dateStartIndex, dateStartIndex + dateButtonsPerPage)
                    .map((date) => (
                      <button
                        key={date.format('YYYYMMDD')}
                        className={`date-pick 
                          ${
                            date.format('YYYYMMDD') === selectedDate
                              ? 'selected'
                              : ''
                          }
                            `}
                        onClick={() =>
                          handleDateChange(date.format('YYYYMMDD'))
                        }
                      >
                        {date.format('DD/MM/YYYY')}
                      </button>
                    ))}
                  <button
                    className="arrow right"
                    onClick={handleDateNextClick}
                    disabled={
                      dateStartIndex + dateButtonsPerPage >= dateButtons.length
                    }
                  >
                    &gt;
                  </button>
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
                      {recordsData?.records?.length
                        ? recordsData?.records?.map((record, index) => (
                            <tr key={index}>
                              <td>{record.ranking}</td>
                              <td>
                                {record?.userName &&
                                  (user?.userName === record?.userName
                                    ? record.userName
                                    : record.userName?.substring(0, 3) +
                                      '*****')}
                              </td>
                              <td>{amountFormatTr(record.recharge)}</td>
                              <td>{amountFormatTr(record.award)}</td>
                            </tr>
                          ))
                        : configData?.awardRuleList?.map((config, index) => (
                            <tr key={index}>
                              <td>
                                {config.rankStart}-{config.rankEnd}
                              </td>
                              <td>-</td>
                              <td>-</td>
                              <td>{amountFormatTr(config.award)}</td>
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

export default SpringFestivalRanking
