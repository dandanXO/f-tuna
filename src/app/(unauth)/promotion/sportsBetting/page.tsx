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
  useApplySportsBetting,
  useGetSportsBettingConfig,
  useGetSportsBettingRule,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import { amountFilter, amountFormatTr } from '@/utils/common'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { IGetSportsBettingConfigResponse } from '@/hp/service/promotion/types'
import toast from 'react-hot-toast'
import { RefreshCcw } from 'lucide-react'
import SportBettingConfirmDialog from './SportBettingConfirmDialog'
import recordEvent from '@/hp/utils/recordEvent'

const SportsBettingActivity = () => {
  const pathname = usePathname()
  const isLogin = !!localCache.getCache('user')?.userInfo?.token
  const t = useLocale()
  const { user } = useAuthenticate()

  const [configData, setConfigData] =
    useState<IGetSportsBettingConfigResponse>()
  const [timeString, setTimeString] = useState('-')

  const { data: bettingConfigData, refetch } = useGetSportsBettingConfig()
  const { mutate } = useApplySportsBetting()
  const [canVote, setCanVote] = useState<boolean>(false)
  useEffect(() => {
    setConfigData(bettingConfigData?.data || null)
    setSelectTeamId('')
    setSelectTeamName('')
    setCanVote(false)
    const thisTime = new Date().getTime()

    //是否在投票时间范围内
    if (
      thisTime >=
        Number(bettingConfigData?.data?.sportLeagueBonus?.startTime) &&
      thisTime <= Number(bettingConfigData?.data?.sportLeagueBonus?.endTime)
    ) {
      setCanVote(true)
    }
  }, [bettingConfigData])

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

  // 活动列表
  const bannerUrl = useBannerUrl(pathname)
  const { data: ruleData } = useGetSportsBettingRule()
  const ruleTexts = useMemo(() => {
    const { description } = ruleData?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [ruleData?.data[0].description])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(configData?.userLevels || [])
  const [rotate, setRotate] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  const [selectTeamId, setSelectTeamId] = useState('')
  const [selectTeamName, setSelectTeamName] = useState('')

  const onApplyBetting = (ruleId: number, bonusTeamId?: string) => {
    mutate(
      { ruleId: ruleId, bonusTeamId: bonusTeamId },
      {
        onSuccess: () => {
          refetch()
          return toast.success(t('profile.funding.success'))
        },
        onError: (error) => {
          refetch()
          return toast.error(t('profile.funding.fail'))
        },
      }
    )
  }
  // reward列表
  const rewardColumns = [
    {
      field: 'minLimitValidAmount',
      label: 'Cược hợp lệ tích lũy hàng tuần',
    },
    {
      field: 'awardAmount',
      label: 'Quà tặng',
    },
    {
      field: 'betAwardBonus',
      label: 'Đoán đúng thưởng thêm',
    },
    {
      field: 'multiple',
      label: 'Yêu cầu',
    },
  ]

  useEffect(() => {
    recordEvent.record('sportsBetting')
  }, [])

  useEffect(() => {
    if (rotate) {
      const timer = setTimeout(() => {
        setRotate(false)
      }, 1000)
      return () => clearTimeout(timer)
    }
  }, [rotate])

  const handleRefresh = () => {
    if (!rotate) {
      setRotate(true)
      refetch()
    }
  }

  const handleJoinClick = () => {
    if (!configData?.applied) {
      onApplyBetting(configData?.sportLeagueBonus?.ruleId || 0)
    }
    // setOpenDialog(true)
  }

  const handleTeamSelected = (teamId: string, teamName: string) => {
    setSelectTeamId(teamId)
    setSelectTeamName(teamName)
    setOpenDialog(true)
  }

  const closeConfirmDialog = () => {
    setOpenDialog(false)
  }

  const confirmBetting = () => {
    if (selectTeamId && configData?.sportLeagueBonus) {
      onApplyBetting(configData?.sportLeagueBonus?.ruleId, selectTeamId)
    }
    setOpenDialog(false)
  }

  return (
    <>
      <DetailsLayout bannerUrl={bannerUrl}>
        <div className="details-layout">
          <div className="content">
            <div className="sports-betting-detail">
              {/*<button className="join-btn" onClick={handleJoinClick}>*/}
              {/*  弹窗测试*/}
              {/*  <img src="/promotion/icon_arrow_in.svg" />*/}
              {/*</button>*/}
              {isLogin && (
                <div className="user-promo-data">
                  <div className="info-row">
                    <div className="user-title">
                      Bạn [{user?.userName}] thân mến !
                    </div>
                    {!configData?.applied && (
                      <button className="join-btn" onClick={handleJoinClick}>
                        ĐĂNG KÝ THAM GIA
                        <img src="/promotion/icon_arrow_in.svg" />
                      </button>
                    )}
                  </div>
                  <div className="record-info">
                    <div className="record-label">
                      Tổng số tiền đặt cược tuần trước của bạn là:
                    </div>
                    {isLogin ? (
                      <div className="user-amount-box">
                        <span className="amount">
                          {amountFilter(configData?.validBetAmount || 0)}
                          &nbsp;VND
                        </span>
                        <RefreshCcw
                          className={`icon ${rotate ? 'rotate' : ''}`}
                          size={16}
                          strokeWidth={3}
                          color="rgba(128, 128, 137, 1)"
                          onClick={handleRefresh}
                        />
                      </div>
                    ) : (
                      <div className="record-desc">
                        Dữ liệu đã bị ẩn, vui lòng đăng ký tham gia để hiển thị
                      </div>
                    )}
                  </div>
                </div>
              )}

              <Directions time={timeString} participants={levelText} />

              <div className="betting-match-content">
                {configData?.sportLeagueBonus && (
                  <div className="matching-block">
                    <div className="match-divider"></div>
                    <div className="match-title">
                      {configData?.sportLeagueBonus?.matchName}
                    </div>
                    <div className="match-desc">
                      <div className="match-top">
                        <div className="match-column">
                          <div className="match-team">
                            {configData?.sportLeagueBonus?.teamAName}
                          </div>
                          {(!configData?.sportLeagueBonus?.bonusTeamId ||
                            configData?.sportLeagueBonus?.bonusTeamId ===
                              configData?.sportLeagueBonus?.teamAId) && (
                            <button
                              className="betting-button"
                              onClick={() => {
                                handleTeamSelected(
                                  configData?.sportLeagueBonus?.teamAId,
                                  configData?.sportLeagueBonus?.teamAName
                                )
                              }}
                              disabled={
                                !isLogin ||
                                !canVote ||
                                configData?.sportLeagueBonus?.bonusTeamId ===
                                  configData?.sportLeagueBonus?.teamAId
                              }
                            >
                              {configData?.sportLeagueBonus?.bonusTeamId &&
                              configData?.sportLeagueBonus?.bonusTeamId ===
                                configData?.sportLeagueBonus?.teamAId
                                ? t('promotion.activity.selected')
                                : t('promotion.activity.select')}
                            </button>
                          )}
                        </div>
                        <div className="match-column">
                          <div className="match-team">
                            {configData?.sportLeagueBonus?.teamBName}
                          </div>
                          {(!configData?.sportLeagueBonus?.bonusTeamId ||
                            configData?.sportLeagueBonus?.bonusTeamId ===
                              configData?.sportLeagueBonus?.teamBId) && (
                            <button
                              className="betting-button"
                              onClick={() => {
                                handleTeamSelected(
                                  configData?.sportLeagueBonus?.teamBId,
                                  configData?.sportLeagueBonus?.teamBName
                                )
                              }}
                              disabled={
                                !isLogin ||
                                !canVote ||
                                configData?.sportLeagueBonus?.bonusTeamId ===
                                  configData?.sportLeagueBonus?.teamBId
                              }
                            >
                              {configData?.sportLeagueBonus?.bonusTeamId &&
                              configData?.sportLeagueBonus?.bonusTeamId ===
                                configData?.sportLeagueBonus?.teamBId
                                ? t('promotion.activity.selected')
                                : t('promotion.activity.select')}
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="match-bottom">
                        <div className="match-label">Thời gian thi đấu:</div>
                        <div className="match-span">
                          {dayjs(configData?.sportLeagueBonus?.endTime).format(
                            'DD/MM/YYYY, hh:mm:ss A'
                          )}
                        </div>
                        <div className="split-line">|</div>
                        <div className="fixed-desc">
                          (chọn một trong 2 đội và xác nhận lựa chọn để tham gia
                          dự đoán)
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div className="betting-reward">
                  <table>
                    <thead>
                      <tr>
                        {rewardColumns.map((col) => (
                          <th key={col.field}>{col.label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {configData?.awardList?.map((row, index) => (
                        <tr key={index}>
                          <td>{amountFormatTr(row.minLimitValidAmount)}</td>
                          <td>{amountFormatTr(row.awardAmount)}</td>
                          <td>{row.betAwardBonus}%</td>
                          {index === 0 && (
                            <td
                              rowSpan={configData.awardList.length}
                              colSpan={4}
                              className="merged-cell"
                            >
                              {configData?.multiple} vòng cược
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {configData?.ruleList && configData.ruleList.length > 0 && (
                    <div className="betting-times">
                      {configData.ruleList.slice(-3).map((rule, index) => (
                        <div className="time-content" key={index}>
                          <span>
                            <span className="time-label">
                              Tuần {rule.ruleId}:&nbsp;
                            </span>
                            {dayjs(rule.startTime).format(
                              'DD/MM/YYYY HH:mm:ss'
                            )}
                            &nbsp;đến&nbsp;
                            {dayjs(rule.endTime).format('DD/MM/YYYY HH:mm:ss')}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="match-divider"></div>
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

      <SportBettingConfirmDialog
        open={openDialog}
        message={`Bằng việc nhấn đồng ý, bạn xác nhận chọn độ [${selectTeamName}] là đội chiến thắng trong sự kiện lần này`}
        onConfirm={confirmBetting}
        onCancel={closeConfirmDialog}
      />
    </>
  )
}

export default SportsBettingActivity
