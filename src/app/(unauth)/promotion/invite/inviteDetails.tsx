'use client'
import { useLocale } from '@/hp/component/Locale'
import React, { useEffect, useMemo, useState } from 'react'
import './common.scss'
import {
  useGetReferralRally,
  useGetReferralRallyConfig,
  useGetReferralRallyDetail,
} from '@/hp/querys/promotion'
import { getReceiveReferralRallyReward } from '@/hp/service/promotion'
import { amountFormatTr } from '@/utils/common'
import dayjs from 'dayjs'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import {
  IReferralRally,
  IReferralRallyConfig,
  IReferralRallyDetail,
  IinviteInfo,
  RewardMap,
} from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { GameIds } from '@/app/(unauth)/promotion/rebate/rebateDetails'

const ShareTheJackpotDetails = () => {
  const isLogin = !!localCache.getCache('user')?.userInfo?.token // 假设使用 localCache 存储登录令牌
  const t = useLocale()
  // 邀请活动链接，邀请人数，总奖励，已领取，待领取
  const { data, refetch } = useGetReferralRally(isLogin)
  // 获取规则获取
  const { data: rulesTable } = useGetReferralRallyConfig()
  // 邀请邀请获取
  const { data: rallyDetail } = useGetReferralRallyDetail(isLogin)

  const [initData, setInitData] = useState<IReferralRally>()

  // 邀请活动规则
  const [initDataLevel, setInitDataLevel] = useState<RewardMap>()
  // 邀请详情-list
  const [detailList, setDetailList] = useState<IinviteInfo[]>()
  // 显示邀请列表
  const [showDetail, setShowDetail] = useState(false)

  const [effective, setEffective] = useState(false)

  const [referralLink, setReferralLink] = useState('')
  // 邀请总人数
  const [inviteCount, setInviteCount] = useState(0)

  const [loading, setLoading] = useState(false)

  const getRewards = (rewardId: number) => {
    setLoading(true)
    try {
      getReceiveReferralRallyReward({ rewardId: rewardId }).then((res) => {
        refetch()
      })
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    if (!data) return
    if (data?.data) {
      // @ts-ignore
      setInitData(data.data)
    }
  }, [data])

  // 奖励规则
  useEffect(() => {
    // @ts-ignore
    const data: IReferralRallyConfig = rulesTable?.data
    if (data) {
      setInitDataLevel(data.rewardMap)
    }
  }, [rulesTable])

  // 邀请详情
  useEffect(() => {
    // @ts-ignore
    const data: IReferralRallyDetail = rallyDetail?.data
    if (data) {
      setDetailList(data.inviteList || [])
      setInviteCount(data.inviteCount || 0)
      if (data.referralLink) {
        setReferralLink(data.referralLink)
      }
    }
  }, [rallyDetail])

  // 判断当前用户是否满足条件
  useEffect(() => {
    // 当前时间在startTime～endTime之间，且，当前用户 vip在levels之内，才显示effective = true
    // @ts-ignore
    const data: IReferralRallyConfig = rulesTable?.data
    if (data) {
      const thisTime = new Date().getTime()
      const levels = data.levels || []
      const startTime = data.startTime || 0
      const endTime = data.endTime || 0
      const userData = localCache.getCache('user') || {}
      // const userLevel = userData.userInfo.vipLevel || 0
      // console.log(thisTime, startTime, endTime, initData?.referralLink)
      if (
        thisTime >= Number(startTime) &&
        thisTime <= Number(endTime) &&
        initData?.referralLink
      ) {
        setEffective(true)
      }
    }
  }, [rulesTable, initData])

  // 邀请详情列表
  const detailColumns = [
    {
      field: 'username',
      label: 'Tài khoản thành viên',
    },
    {
      field: 'registerTime',
      label: 'Thời gian đăng ký',
    },
    {
      field: 'isValid',
      label: 'Lời mời hợp lệ',
    },
  ]

  const gameTypeNames = [
    { gameTypeId: GameIds.Sports, title: t('global.sports') },
    { gameTypeId: GameIds.Casino, title: t('global.realPerson') },
    { gameTypeId: GameIds.Slot, title: t('global.electronic') },
    { gameTypeId: GameIds.Chess, title: t('global.cards') },
    { gameTypeId: GameIds.Lottery, title: t('global.lottery') },
    { gameTypeId: GameIds.ESports, title: t('global.gaming') },
    { gameTypeId: GameIds.Fishing, title: t('global.fishing') },
    { gameTypeId: GameIds.Cockfighting, title: t('global.cockfighting') },
  ]

  const getGameTypeTitle = (gameTypeId: number) => {
    const gameType = gameTypeNames.find(
      (game) => game.gameTypeId === gameTypeId
    )
    return gameType ? gameType.title : ''
  }

  const copyUrl = () => {
    const urlText = document.getElementById('textarea-url')?.textContent
    if (urlText) {
      navigator.clipboard
        .writeText(urlText)
        .then(() => {
          toast.success(t('global.copySuccessful'))
        })
        .catch((err) => {
          toast.error(t('profile.funding.fail'))
        })
    }
  }

  return (
    <div className="invite-promotion-details">
      {effective && (
        <div>
          <div className="title">Liên kết mời bạn bè</div>
          <div className="invite-link-board">
            <div className="link-text" id="textarea-url">
              {referralLink}
            </div>
            <div className="copy-text" onClick={copyUrl}>
              Sao chép
              <img src="/promotion/details/icon_copy.svg" />
            </div>
          </div>
          <div className="invite-directions">
            <div className="time">
              <span className="title">Số lượng lời mời</span>
              {inviteCount ? (
                <span
                  className="vule-num is-show"
                  onClick={() => setShowDetail(!showDetail)}
                >
                  {inviteCount}
                </span>
              ) : (
                <span className="vule-num">0</span>
              )}
            </div>
            <div className="participants">
              <span className="title">Phần thưởng tích lũy</span>
              <span className="vule-num">{initData?.totalReward} đ</span>
            </div>
            <div className="platform">
              <span className="title">Phần thưởng đã nhận</span>
              <span className="vule-num">{initData?.receivedReward} đ</span>
            </div>
          </div>
          <div className="center-board">
            <div className="center-min">
              <div className="center-title">Phần thưởng có thể nhận</div>
              <div className="center-num">
                {initData?.rewardId
                  ? initData?.waitReward || 0
                  : initData?.currentReward || 0}{' '}
                đ
              </div>
              {initData?.rewardId && !loading && initData?.waitReward ? (
                <div
                  className="but-ngay"
                  onClick={() => getRewards(initData?.rewardId)}
                >
                  Nhận ngay
                </div>
              ) : (
                <div className="but-ngay is-disabled">Nhận ngay</div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="blank-interval" />
      <div className="invite-reward-table">
        <table>
          <thead>
            <tr>
              <th>Công thức hoa hồng</th>
              <th>Loại trò chơi</th>
              <th>Tỷ lệ hoa hồng</th>
            </tr>
          </thead>
          <tbody>
            {initDataLevel &&
              Object.entries(initDataLevel).map(
                ([gameType, amount], rowIndex) => (
                  <tr key={rowIndex}>
                    {rowIndex === 0 && (
                      <td
                        className="merged-cell"
                        rowSpan={Object.keys(initDataLevel).length}
                      >
                        Hoa hồng giới thiệu = Cược hợp lệ * Tỷ lệ hoa hồng
                      </td>
                    )}
                    <td>{getGameTypeTitle(Number(gameType))}</td>
                    <td>{amountFormatTr(amount)}%</td>
                  </tr>
                )
              )}
          </tbody>
        </table>
      </div>
      {/*<div className="invite-details-table">*/}
      {/*  <div className="table-row table-row__header table-row__header-extra-extra">*/}
      {/*    {rewardColumns.map((col, index) => (*/}
      {/*      <div className="table-col" key={index}>*/}
      {/*        {col.label}*/}
      {/*      </div>*/}
      {/*    ))}*/}
      {/*  </div>*/}
      {/*  {Array.isArray(initDataLevel) &&*/}
      {/*    initDataLevel.map((row, rowIndex) => (*/}
      {/*      <div className="table-row" key={rowIndex}>*/}
      {/*        {rewardColumns.map((col, colIndex) => {*/}
      {/*          if (col.field === 'figure') {*/}
      {/*            if (rowSpanMap[rowIndex] > 0) {*/}
      {/*              return (*/}
      {/*                <div*/}
      {/*                  className="table-col"*/}
      {/*                  key={colIndex}*/}
      {/*                  rowSpan={rowSpanMap[rowIndex]}*/}
      {/*                  // style={{ gridRow: `span ${rowSpanMap[rowIndex]}` }}*/}
      {/*                >*/}
      {/*                  Hoa hồng đề xuất = đặt cược hiệu quả * tỷ lệ hoa hồng*/}
      {/*                </div>*/}
      {/*              )*/}
      {/*            } else {*/}
      {/*              return null*/}
      {/*            }*/}
      {/*          } else {*/}
      {/*            return (*/}
      {/*              <div className="table-col" key={colIndex}>*/}
      {/*                {col.field === 'number'*/}
      {/*                  ? row.number*/}
      {/*                    ? `≥ ${row.number}`*/}
      {/*                    : '-'*/}
      {/*                  : col.field === 'amount'*/}
      {/*                    ? amountFormatTr(row.amount)*/}
      {/*                    : row[col.field]}*/}
      {/*              </div>*/}
      {/*            )*/}
      {/*          }*/}
      {/*        })}*/}
      {/*      </div>*/}
      {/*    ))}*/}
      {/*</div>*/}
      <div className="blank-interval" />
      {showDetail && (
        <div className="invite-details-table">
          <div className="table-row table-row__header table-row__header-extra-extra">
            {detailColumns.map((col, index) => (
              <div className="table-col" key={index}>
                {col.label}
              </div>
            ))}
          </div>
          {Array.isArray(detailList) &&
            detailList.map((row, index) => (
              <div className="table-row" key={index}>
                {detailColumns.map((col, index) => (
                  <div className="table-col" key={index}>
                    {col.field === 'username' && row.username}
                    {col.field === 'registerTime' &&
                      dayjs(Number(row.registerTime)).format(
                        'YYYY-MM-DD HH:mm'
                      )}
                    {col.field === 'isValid' && (row.isValid ? 'Có' : 'Không')}
                  </div>
                ))}
              </div>
            ))}
        </div>
      )}
    </div>
  )
}

export default ShareTheJackpotDetails
