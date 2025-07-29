'use client'
import DetailsLayout from '../components/DetailsLayoutEle/DetailsLayout'
import Directions from '../components/directions'
import DetailsRule from '../components/DetailsRule'
import './page.scss'
import BaseButton from '@/components/BaseButton'
import {
  useApplyPenaltyReward,
  useGetPenaltyConfig,
  useGetPenaltyRule,
  useGetPenaltyByUser,
} from '@/hp/querys/promotion'
import React, { useEffect, useMemo, useState } from 'react'
import dayjs from 'dayjs'
import BaseLoading from '@/components/BaseLoading'
import { useLocale } from '@/hp/component/Locale'
import { usePathname, useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { amountFormatTr } from '@/utils/common'
import TipBar from '@/app/(unauth)/promotion/components/TipBar'
import { sleep } from 'xgplayer-streaming-shared'
import cs from 'classnames'
import { applyPenalty } from '@/hp/service/promotion'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useVipLevel } from '../hooks/useVipLevel'
import { useBannerUrl } from '../hooks/useBanner'

const PenaltyPage = () => {
  const t = useLocale()
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const { loginStatus } = useAuthenticate()
  const isLogin = loginStatus === 'LOGGED_IN'
  const [goal, setGoal] = useState(null)
  const [canKick, setCanKick] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [choosedSide, setChoosedSide] = useState<'left' | 'right'>()
  const [penaltyResult, setPenaltyResult] = useState<'win' | 'lose'>()

  const { data: rules } = useGetPenaltyRule()
  const ruleTexts = useMemo(() => {
    const { description } = rules?.data[0] || { description: '' }
    if (description) {
      return description.split('\n')
    }
    return []
  }, [rules?.data[0].description])

  const [penaltyConfig, setPenaltyConfig] = useState(null)
  const [penaltyRewardConfigs, setPenaltyRewardConfigs] = useState(null)
  const [penaltyConfigs, setPenaltyConfigs] = useState(null)
  const [timeString, setTimeString] = useState('-')
  const { data: penaltyConfigData } = useGetPenaltyConfig()

  useEffect(() => {
    setPenaltyConfig(penaltyConfigData?.data || null)
  }, [penaltyConfigData?.data])

  useEffect(() => {
    setPenaltyRewardConfigs(penaltyConfig?.rewardConfigs || null)
  }, [penaltyConfig])

  useEffect(() => {
    setPenaltyConfigs(penaltyConfig?.penaltyConfigs || null)
  }, [penaltyConfig])

  useEffect(() => {
    if (penaltyConfig?.startTime && penaltyConfig?.endTime) {
      setTimeString(
        dayjs(penaltyConfig?.startTime).format('DD/MM/YYYY') +
          ' - ' +
          dayjs(penaltyConfig?.endTime).format('DD/MM/YYYY')
      )
    } else {
      setTimeString('-')
    }
  }, [penaltyConfig?.endTime, penaltyConfig?.startTime])

  // 参与对象的VIP等级展示
  const { levelText } = useVipLevel(penaltyConfig?.levels || [])

  // 是否展示活动尚未开始提示条（不在参与时间活动范围内）
  const isShowTipBar = useMemo(() => {
    if (penaltyConfig?.showStartTime && penaltyConfig?.showEndTime) {
      const now = dayjs()
      return !(
        now.isAfter(penaltyConfig.showStartTime) &&
        now.isBefore(penaltyConfig.showEndTime)
      )
    }
    return false
  }, [penaltyConfig?.showEndTime, penaltyConfig?.showStartTime])

  const { data: userPenaltyData, refetch: refetchUserPenaltyData } =
    useGetPenaltyByUser(isLogin)

  const [userPenalty, setUserPenalty] = useState(null)

  //监听userPenaltyData变化
  useEffect(() => {
    if (userPenaltyData) {
      setGoal(-1)
      setChoosedSide(undefined)
      setPenaltyResult(undefined)
      setCanKick(false)
      setIsAnimating(false)
      setLoading(false)
      if (userPenaltyData?.data) {
        /* mock data */
        // userPenaltyData.data.canJoin = true
        // userPenaltyData.data.bonus = 1000
        // userPenaltyData.data.baseBonus = 3000000
        setCanKick(userPenaltyData?.data?.canJoin)
        setUserPenalty(userPenaltyData?.data)
      }
    }
  }, [userPenaltyData])

  const onApplyPenalty = async (penaltyType: number) => {
    if (!loading) {
      try {
        // console.log(choosedSide, '!!!onApply!!!')
        setLoading(true)
        setIsAnimating(true)
        // setPenaltyResult(undefined)
        //mock data
        // const res = {
        //   baseBonus: 100,
        //   bonus: 30000,
        //   currentLevel: 1,
        //   penaltyResult: true,
        //   remainLevel: 2,
        // }
        // setPenaltyResult(res.penaltyResult ? 'win' : 'lose')
        const res = await applyPenalty({ penaltyType: penaltyType })
        setPenaltyResult(res?.data?.penaltyResult ? 'win' : 'lose')

        await sleep(2000)
        //显示赢分
        await sleep(3000)
        await refetchUserPenaltyData()
      } catch (ex) {
        await refetchUserPenaltyData()
      } finally {
        setLoading(false)
      }
    }
  }

  // 领取奖励
  const { mutate: getReward } = useApplyPenaltyReward()
  const onGetAward = async () => {
    // setLoading(true)
    getReward(
      {},
      {
        onSuccess: () => {
          toast.success(t('global.operationSuccessful'))
          refetchUserPenaltyData()
          setCanKick(false)
        },
        onSettled: () => {
          // setLoading(false)
        },
      }
    )
  }

  const rewardConfigsColumns = [
    {
      field: 'limitAmount',
      label:
        userPenalty?.condition === 0 ? 'Nạp tiền một ngày' : 'Tiền cược hợp lệ',
    },
    {
      field: 'rewardAmount',
      label: 'Tiền thưởng cơ bản',
    },
  ]

  const penaltyConfigsColumns = [
    {
      field: 'level',
      label: 'Cấp độ',
    },
    {
      field: 'rewardMultiple',
      label: 'Hệ số thưởng',
    },
  ]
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
            label:
              userPenalty?.condition === 0
                ? 'Nạp tiền hôm qua'
                : 'Cược hợp lệ hôm qua',
            value:
              userPenalty?.conditionAmount > 0
                ? `${amountFormatTr(userPenalty?.conditionAmount)} đ`
                : '-',
          },
        ]}
      />

      {!isShowTipBar ? (
        <div className="penaltyWrap">
          {isLogin && (
            <div className="promo-participation">
              <div className="participationItem">
                <span>{'Cấp độ hiện tại'}</span>
                <span>{`${userPenalty?.currentLevel}/${penaltyConfigs?.length}`}</span>
              </div>
              <div className="participationItem">
                <span>{'Tổng đã nhận'}</span>
                <span>{`${amountFormatTr(userPenalty?.bonus)} đ`}</span>
                <BaseButton
                  disabled={userPenalty?.bonus <= 0}
                  onClick={onGetAward}
                >
                  {'NHẬN'}
                </BaseButton>
              </div>
            </div>
          )}
          <div className="penaltyArea">
            <div className="net">
              <img
                src="/promotion/details/penalty_net.png"
                alt="net"
                className="net-img"
              />
              <div className="net-main">
                <div
                  className="left"
                  onClick={() => {
                    if (isLogin && userPenalty?.canJoin && !loading) {
                      const newGoal = goal === 0 ? -1 : 0
                      setGoal(newGoal)
                      setChoosedSide(newGoal === 0 ? 'left' : undefined)
                    }
                  }}
                >
                  <div className="title">BÊN TRÁI</div>
                  {goal === 0 && (
                    <div
                      className={`bet ${penaltyResult !== undefined && penaltyResult === 'win' ? 'win-bet' : ''}`}
                    >
                      <div className="bet-title">
                        {penaltyResult !== undefined && penaltyResult === 'win'
                          ? 'thắng'
                          : 'cá cược'}
                      </div>
                      <div className="bet-content">{`${amountFormatTr(userPenalty?.baseBonus)} đ`}</div>
                      {/*{`${penaltyResult !== undefined && penaltyResult === 'win' ? 'WIN' : 'BET'}: ${amountFormatTr(userPenalty?.baseBonus)} đ`}*/}
                    </div>
                  )}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="269"
                    height="329"
                    viewBox="0 0 269 329"
                    fill="none"
                  >
                    <g filter="url(#filter0_b_15218_73585)">
                      <path
                        d="M268.504 313V16C268.504 7.16344 261.34 0 252.504 0H52.3998C44.3144 0 37.4997 6.03208 36.5181 14.0577L0.19439 311.058C-0.971867 320.594 6.46911 329 16.076 329H252.504C261.34 329 268.504 321.837 268.504 313Z"
                        fill="#C8AA72"
                      />
                    </g>
                    <defs>
                      <filter
                        id="filter0_b_15218_73585"
                        x="-3.92969"
                        y="-4"
                        width="276.43"
                        height="337"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood
                          flood-opacity="0"
                          result="BackgroundImageFix"
                        />
                        <feGaussianBlur
                          in="BackgroundImageFix"
                          stdDeviation="2"
                        />
                        <feComposite
                          in2="SourceAlpha"
                          operator="in"
                          result="effect1_backgroundBlur_15218_73585"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_backgroundBlur_15218_73585"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
                <div
                  className="right"
                  onClick={() => {
                    if (isLogin && userPenalty?.canJoin && !loading) {
                      const newGoal = goal === 1 ? -1 : 1
                      setGoal(newGoal)
                      setChoosedSide(newGoal === 1 ? 'right' : undefined)
                    }
                  }}
                >
                  <div className="title">BÊN PHẢI</div>
                  {goal === 1 && (
                    <div
                      className={`bet ${penaltyResult !== undefined && penaltyResult === 'win' ? 'win-bet' : ''}`}
                    >
                      <div className="bet-title">
                        {penaltyResult !== undefined && penaltyResult === 'win'
                          ? 'thắng'
                          : 'cá cược'}
                      </div>
                      <div className="bet-content">{`${amountFormatTr(userPenalty?.baseBonus)} đ`}</div>
                      {/*{`${penaltyResult !== undefined && penaltyResult === 'win' ? 'WIN' : 'BET'}: ${amountFormatTr(userPenalty?.baseBonus)} đ`}*/}
                    </div>
                  )}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="269"
                    height="329"
                    viewBox="0 0 269 329"
                    fill="none"
                  >
                    <g filter="url(#filter0_b_15218_73962)">
                      <path
                        d="M0.496399 313V16C0.496399 7.16344 7.65985 0 16.4964 0H216.6C224.686 0 231.5 6.03208 232.482 14.0577L268.806 311.058C269.972 320.594 262.531 329 252.924 329H16.4964C7.65985 329 0.496399 321.837 0.496399 313Z"
                        fill="#515158"
                      />
                    </g>
                    <defs>
                      <filter
                        id="filter0_b_15218_73962"
                        x="-3.5"
                        y="-4"
                        width="276.43"
                        height="337"
                        filterUnits="userSpaceOnUse"
                        color-interpolation-filters="sRGB"
                      >
                        <feFlood
                          flood-opacity="0"
                          result="BackgroundImageFix"
                        />
                        <feGaussianBlur
                          in="BackgroundImageFix"
                          stdDeviation="2"
                        />
                        <feComposite
                          in2="SourceAlpha"
                          operator="in"
                          result="effect1_backgroundBlur_15218_73962"
                        />
                        <feBlend
                          mode="normal"
                          in="SourceGraphic"
                          in2="effect1_backgroundBlur_15218_73962"
                          result="shape"
                        />
                      </filter>
                    </defs>
                  </svg>
                </div>
              </div>
              {canKick && (
                <>
                  <div
                    className={cs('ball', {
                      animate: isAnimating && penaltyResult !== undefined,
                      /* mock data */
                      /* animate: true,
                      lose: true,
                      left: true,
                      'lose-left': true, */
                      [`${choosedSide}`]: choosedSide,
                      [`${penaltyResult}`]: penaltyResult,
                      [`${penaltyResult}-${choosedSide}`]:
                        penaltyResult && choosedSide,
                    })}
                  >
                    <img
                      src="/promotion/details/football.png"
                      alt="football"
                      className={cs({ rotate: loading })}
                    />
                  </div>
                  <div>
                    <BaseButton
                      className="shoot-btn"
                      disabled={!canKick || !isLogin || goal === -1 || loading}
                      onClick={() => {
                        onApplyPenalty(goal)
                      }}
                    >
                      {'SÚT BÓNG'}
                    </BaseButton>
                  </div>
                  {userPenalty?.bonus > 0 && userPenalty?.canJoin && (
                    <div className="shoot-tooltip-text">
                      {'Chơi trò chơi và giành giải thưởng'}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <>{<TipBar />}</>
      )}

      <div className="penalty-configs">
        <div className="penalty-details-table-container">
          {/*<span>{'Cược và tiền thưởng'}</span>*/}
          <div className="penalty-details-table">
            <div className="table-row table-row__header table-row__header-extra-extra">
              {rewardConfigsColumns.map((col, index) => (
                <div className="table-col" key={index}>
                  {col.label}
                </div>
              ))}
            </div>

            {penaltyRewardConfigs?.map((row, index) => (
              <div className="table-row" key={index}>
                {rewardConfigsColumns.map((col, index) => (
                  <div className="table-col" key={index}>
                    <span>{amountFormatTr(row[col.field])}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="penalty-details-table-container">
          {/*<span>{'Phần thưởng giải phóng mặt bằng'}</span>*/}
          <div className="penalty-details-table">
            <div className="table-row table-row__header table-row__header-extra-extra">
              {penaltyConfigsColumns.map((col, index) => (
                <div className="table-col" key={index}>
                  {col.label}
                </div>
              ))}
            </div>

            {penaltyConfigs?.map((row, index) => (
              <div className="table-row" key={index}>
                {penaltyConfigsColumns.map((col, index) => (
                  <div className="table-col" key={index}>
                    <span>{row[col.field]}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {!loading && !!penaltyConfig && <DetailsRule ruleTexts={ruleTexts} />}

      {loading && (
        <div className="loading">
          <BaseLoading fixed={false} />
        </div>
      )}
    </DetailsLayout>
  )
}

export default PenaltyPage
