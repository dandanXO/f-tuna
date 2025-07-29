'use client'
import { useLocale } from '@/hp/component/Locale'
import React, { useEffect, useState } from 'react'
import './index.scss'
import {
  useGetMidAutumnConfig,
  useGetMidAutumnByUser,
  useGetMidAutumnRank,
} from '@/hp/querys/promotion'
import { amountFormatTr } from '@/utils/common'
import dayjs from 'dayjs'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import {
  MidAutumnRankRecord,
  IGetMidAutumnRankResponse,
  IGetMidAutumnConfigResponse,
  IGetUserMidAutumnDetailResponse,
  MidAutumnReward,
} from '@/hp/service/promotion/types'
import Directions from '@/app/(unauth)/promotion/components/directions'
import { useVipLevel } from '@/app/(unauth)/promotion/hooks/useVipLevel'
import { useAuthenticate } from '@/hp/component/Authenticate'

const MidAutumnDetails = () => {
  const isLogin = !!localCache.getCache('user')?.userInfo?.token // 假设使用 localCache 存储登录令牌
  const t = useLocale()
  const { user } = useAuthenticate()

  //活动奖励
  const [configData, setConfigData] = useState<IGetMidAutumnConfigResponse>()
  //rank-list
  const [rankSelectList, setRankSelectList] =
    useState<IGetMidAutumnRankResponse>()
  //user autumn detail info
  const [userAutumnInfo, setUserAutumnInfo] =
    useState<IGetUserMidAutumnDetailResponse>()

  const [effective, setEffective] = useState(false)
  const [loading, setLoading] = useState(false)
  const [timeString, setTimeString] = useState('-')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedDate, setSelectedDate] = useState('')

  const { data } = useGetMidAutumnConfig()
  useEffect(() => {
    setConfigData(data?.data || null)
  }, [data])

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

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(configData?.levels || [])
  /*
  const showUserRecord = useMemo(() => {
    if (configData?.startTime && configData?.endTime) {
      const now = dayjs()
      return !(
        now.isAfter(configData.startTime) && now.isBefore(configData.endTime)
      )
    }
    return false
  }, [configData?.endTime, configData?.startTime])*/

  const { mutate } = useGetMidAutumnRank()
  const { data: userAutumnData, refetch: refetchUserAutumnData } =
    useGetMidAutumnByUser(
      isLogin,
      Number(selectedDate.split('/').reverse().join(''))
    )

  useEffect(() => {
    if (userAutumnData) {
      setLoading(false)
      // if (userAutumnData?.data) {
      //   /* mock data */
      //   // userAutumnData.data.rank = 1000
      //   // userAutumnData.data.rewardAmount = 9999
      //   // userAutumnData.data.validBetAmount = 3000000
      //   setUserAutumnInfo(userAutumnData?.data)
      // }
      setUserAutumnInfo(userAutumnData?.data || null)
    }
  }, [userAutumnData])
  const fetchRankData = async (page: number, date: string) => {
    setLoading(true)
    mutate(
      {
        current: page,
        size: 10,
        statisticDate: Number(date.split('/').reverse().join('')),
        userId: user?.id || 0,
      },
      {
        onSuccess: (response: any) => {
          setRankSelectList(response?.data || null)
          const items = response?.data?.records
          while (items.length < 10 && page === 1) {
            items.push({
              rank: items.length + 1,
            })
          }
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
    // if (configData) {
    //   const startTime = dayjs(configData.startTime).format('YYYYMMDD')
    //   setSelectedDate(startTime)
    //   setCurrentPage(1)
    // }
    //改为查询当天，不查询活动开始日期
    setSelectedDate(dayjs().subtract(1, 'day').format('YYYYMMDD'))
    setCurrentPage(1)
  }, [configData])

  useEffect(() => {
    if (selectedDate) {
      fetchRankData(currentPage, selectedDate)
      if (isLogin) {
        refetchUserAutumnData()
      }
    }
  }, [currentPage, selectedDate])

  const handleDateChange = (date: string) => {
    // console.log('button121112112', date)
    if (date !== selectedDate) {
      setSelectedDate(date)
      setCurrentPage(1)
    }
  }

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage)
  }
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
  const totalPages = Math.max(Math.ceil((rankSelectList?.total || 0) / 10), 1)

  const topRankingRewards = [
    {
      rank: 1,
      backgroundImg: '/promotion/autumn/reward-bg1.png',
      iconImg: '/promotion/autumn/reward1.svg',
      rankTitle: 'Giải nhất',
      reward: '',
    },
    {
      rank: 2,
      backgroundImg: '/promotion/autumn/reward-bg2.png',
      iconImg: '/promotion/autumn/reward2.svg',
      rankTitle: 'Giải nhì',
      reward: '',
    },
    {
      rank: 3,
      backgroundImg: '/promotion/autumn/reward-bg3.png',
      iconImg: '/promotion/autumn/reward3.svg',
      rankTitle: 'Giải ba',
      reward: '',
    },
  ]

  // 奖励规则列表
  const configColumns = [
    {
      field: 'number',
      label: 'Xếp hạng',
    },
    {
      field: 'reward',
      label: 'Tiền thưởng Tết trung thu',
    },
  ]

  // Rank详情列表
  const rankColumns = [
    {
      field: 'rank',
      label: 'Xếp hạng',
    },
    {
      field: 'username',
      label: 'Tên người dùng',
    },
    {
      field: 'validBetAmount',
      label: 'Cược hợp lệ',
    },
    {
      field: 'rewardAmount',
      label: 'Tiền thưởng Tết trung thu',
    },
  ]

  const [rankingRewards, setRankingRewards] = useState<MidAutumnReward[]>([])
  const [headRankingRewards, setHeadRankingRewards] =
    useState(topRankingRewards)

  const getData = () => {
    const rankNumber = [1, 2, 3]
    const otherRewards: MidAutumnReward[] = []

    configData?.rewards?.forEach((reward: any) => {
      if (rankNumber.includes(reward.rankStart)) {
        const index = reward.rankStart - 1
        const existingAward = topRankingRewards[index]

        topRankingRewards[index] = {
          ...existingAward,
          reward: `${reward.reward.toLocaleString()} đ`,
        }
      } else {
        otherRewards.push(reward)
      }
    })
    setRankingRewards(otherRewards)
    setHeadRankingRewards(topRankingRewards)
  }

  useEffect(() => {
    getData()
  }, [configData])
  return (
    <div className="mid-autumn-detail">
      <div className="autumn-title top">Vui Trung thu cùng AB77</div>
      <div className="autumn-reward-capture">
        <div className="capture-row">
          {headRankingRewards.map((topReward, index) => (
            <div
              className="capture-item top-reward"
              style={{
                backgroundImage: `url(${topReward?.backgroundImg})`,
              }}
            >
              <img src={topReward.iconImg} alt="" />
              <div className="reward-config-content">
                <p className="rank-title">{topReward.rankTitle}</p>
                <p className="amount">{topReward.reward}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="capture-row">
          {rankingRewards?.map((reward, index) => (
            <div key={index} className="capture-item bottom-reward">
              <div>
                <span className="rank-label">Xếp hạng:</span>
                <span className="rank-value">
                  {reward.rankStart}-{reward.rankEnd}
                </span>
              </div>
              <div>
                <span className="rank-label">Phần thưởng:</span>
                <span className="rank-value">
                  {amountFormatTr(reward.reward)} đ
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Directions time={timeString} participants={levelText} />
      <div className="autumn-user-info">
        <div className="info-item">
          <img src="/promotion/autumn/medals.svg" alt="" />
          <span className="record-label">Cược hợp lệ của bạn:</span>
          <span className="record-value">
            {amountFormatTr(userAutumnInfo?.validBetAmount || 0)} đ
          </span>
        </div>
        <div className="info-item">
          <img src="/promotion/autumn/podium.svg" alt="" />
          <span className="record-label">Xếp hạng hiện tại:</span>
          <span className="record-value">{userAutumnInfo?.rank || '-'}</span>
        </div>
      </div>
      <div className="autumn-rank-layout">
        <div className="autumn-title">BẢNG XẾP HẠNG</div>
        <div className="date-selector">
          {dateButtons.map((date) => (
            <button
              key={date.format('YYYYMMDD')}
              className={
                date.format('YYYYMMDD') === selectedDate ? 'selected' : ''
              }
              onClick={() => handleDateChange(date.format('YYYYMMDD'))}
            >
              {date.format('DD/MM/YYYY')}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              {rankColumns.map((col) => (
                <th key={col.field}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rankSelectList?.records?.map((record) => (
              <tr key={record.id}>
                <td>
                  {record?.rank === 1 && (
                    <img src="/promotion/autumn/rank1.svg" alt="1" />
                  )}
                  {record?.rank === 2 && (
                    <img src="/promotion/autumn/rank2.svg" alt="2" />
                  )}
                  {record?.rank === 3 && (
                    <img src="/promotion/autumn/rank3.svg" alt="3" />
                  )}
                  {record?.rank !== 1 &&
                    record?.rank !== 2 &&
                    record?.rank !== 3 &&
                    record?.rank}
                </td>
                <td>
                  {record?.username &&
                    (user?.userName === record?.username
                      ? record.username
                      : record.username?.substring(0, 3) + '*****')}
                </td>
                <td>
                  {record?.username && amountFormatTr(record?.validBetAmount)}
                </td>
                <td>
                  {record?.username && amountFormatTr(record?.rewardAmount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">
          <button
            className="arrow"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            &lt;
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={i + 1 === currentPage ? 'selected' : ''}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="arrow"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            &gt;
          </button>
        </div>
      </div>
      <div className="autumn-divider"></div>
      <div className="autumn-reward-detail">
        <div className="autumn-title">NỘI DUNG HOẠT ĐỘNG</div>
        <p className="reward-desc">
          Để cảm ơn Quý hội viên đã luôn tin tưởng và đồng hành cùng AB77 trong
          suốt thời gian qua. Nhân dịp tết Trung Thu , với mong muốn chia sẻ
          niềm vui và sự yêu thương ấm áp. AB77 sẽ tặng thưởng mỗi ngày cho top
          100 tài khoản có tổng cược hợp lệ cao nhất mỗi ngày.
        </p>
        <p className="reward-desc">
          Thời gian tính cược hợp lệ mỗi ngày như sau:
        </p>
        <p className="reward-desc">
          <span className="head">Ngày 1:</span> 16/09/2024 00:00:00 đến
          16/09/2024 23:59:59
        </p>
        <p className="reward-desc">
          <span className="head">Ngày 2:</span> 17/09/2024 00:00:00 đến
          17/09/2024 23:59:59
        </p>
        <p className="reward-desc">
          <span className="head">Ngày 3:</span> 18/09/2024 00:00:00 đến
          18/09/2024 23:59:59
        </p>
        <p className="reward-desc">
          <span className="head">Ngày 4:</span> 19/09/2024 00:00:00 đến
          19/09/2024 23:59:59
        </p>
        <p className="reward-desc">
          <span className="head">Ngày 5:</span> 20/09/2024 00:00:00 đến
          20/09/2024 23:59:59
        </p>
        <table>
          <thead>
            <tr>
              {configColumns.map((col) => (
                <th key={col.field}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {configData?.rewards?.map((reward, index) => (
              <tr key={index}>
                <td>
                  {reward?.rankStart === 1 && 1}
                  {reward?.rankStart === 2 && 2}
                  {reward?.rankStart === 3 && 3}
                  {reward?.rankStart !== 1 &&
                    reward?.rankStart !== 2 &&
                    reward?.rankStart !== 3 &&
                    `${reward?.rankStart} - ${reward?.rankEnd}`}
                </td>
                <td>{amountFormatTr(reward?.reward)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="autumn-divider"></div>
    </div>
  )
}

export default MidAutumnDetails
