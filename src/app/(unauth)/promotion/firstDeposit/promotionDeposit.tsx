'use client'
import React from 'react'
import '../common.scss'
import { amountFormatTr } from '@/utils/common'
import { accMul } from '@/utils/accuracy'
import { Button } from '@/components/ui/button'
import { useAuthenticate } from '@/hp/component/Authenticate'
import {
  useGetDepositActivityConfig,
  useGetDepositActivityForUser,
  useSubmitDepositActivityMutation,
} from '@/hp/querys/promotion'
import { useLocale } from '@/hp/component/Locale'
import toast from 'react-hot-toast'

const PromoDirec = () => {
  const t = useLocale()
  const { user } = useAuthenticate()
  const { mutate } = useSubmitDepositActivityMutation()
  const { data: initData } = useGetDepositActivityConfig()
  const { data: userFirstData, refetch } = useGetDepositActivityForUser({
    enabled: !!user,
    queryKey: ['promotion', 'getDepositActivityForUser'],
  })
  const { data, ...rest } = initData || {}
  const { data: userData, ...restData } = userFirstData || {}

  const getBtnText = (status: number) => {
    switch (status) {
      case 2:
        return t('promotion.details.joinNow')
      case 4:
        return t('promotion.details.receiving')
      case 6:
        return t('promotion.details.received')
      default:
        return t('promotion.details.notAllowed')
    }
  }

  const onGetSubmit = (id: number, isFirst: boolean) => {
    mutate(
      { activityId: id },
      {
        onSuccess: () => {
          refetch()
          return toast.success(t('profile.funding.success'))
        },
        onError: (error) => {
          refetch()
        },
      }
    )
  }
  // 配置首充
  const configSecond = () => {
    return data?.rechargeSecond
  }

  // 配置次充
  const configFirst = () => {
    return data?.rechargeFirst
  }

  // 用户首充信息
  const userFirst = () => {
    return (userData && userData?.rechargeFirst) || null
  }

  // 用户次充信息
  const userRechargeSecond = () => {
    return (userData && userData?.rechargeSecond) || null
  }
  return (
    <>
      <div className="promotion-details">
        <div className="promotion-deposit-title">
          {t('promotion.detailsDeposit.depositPromotionFirstTitle')}
        </div>
        <div className="details-table">
          <div className="table-row table-row__header">
            <div className="table-col table-col-first">
              {t('promotion.detailsDeposit.depositPromotionFirstLimit')}
            </div>
            <div className="table-col table-col-first">
              {t('promotion.detailsDeposit.depositPromotionBonusRatio')}
            </div>
            <div className="table-col table-col-first">
              {t('promotion.detailsDeposit.depositPromotionMaxAmount')}
            </div>
            <div className="table-col table-col-first table-col-end">
              {t('promotion.detailsDeposit.depositPromotionBetFactor')}
            </div>
          </div>
          <div className="table-row table-row__content">
            <div className="table-col table-col-first">
              {configFirst()?.minAmountLimit && (
                <span>
                  <span>{amountFormatTr(configFirst()?.minAmountLimit)}</span>
                  &nbsp;
                  <span>{t('promotion.detailsDeposit.orMore')}</span>
                </span>
              )}
            </div>
            <div className="table-col table-col-first">
              {configFirst()?.bonusRatio && (
                <span>{accMul(configFirst()?.bonusRatio as number, 100)}%</span>
              )}
            </div>
            <div className="table-col table-col-first">
              {amountFormatTr(configFirst()?.maxAmountLimit as number)}
            </div>
            <div className="table-col table-col-first table-col-end-content">
              <div className="table-col-two-tr">
                <div className="table-col-title">
                  {t('promotion.detailsDeposit.realPerson')}
                </div>
                <div className="table-col-title-last-child">
                  12 {t('promotion.detailsDeposit.multiple')}
                </div>
              </div>
              <div className="table-col-two-tr table-col-two-tr-end">
                <div className="table-col-title-last-child">
                  {t('promotion.detailsDeposit.otherVenues')}
                </div>
                <div className="table-col-title-last-child">
                  {configFirst()?.betFactor}{' '}
                  {t('promotion.detailsDeposit.multiple')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {!!user && userFirst() && (
          <div>
            <div className="promotion-deposit-title__detail">
              <div className="title">
                {t('promotion.detailsDeposit.depositBonusFirstTitle')}
              </div>
            </div>
            <div className="details-table">
              <div className="table-row table-row__header">
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositBonusFirstAmount')}
                </div>
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositPromotionBonusRatio')}
                </div>
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositBonusAmount')}
                </div>
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositBonusBet')}
                </div>
              </div>
              <div className="table-row table-row__content">
                <div className="table-col">
                  {amountFormatTr(userFirst()?.rechargeAmount)}
                </div>
                <div className="table-col">
                  {userFirst()?.bonusRatio && (
                    <span>
                      {accMul(userFirst()?.bonusRatio as number, 100)}%
                    </span>
                  )}
                </div>
                <div className="table-col">
                  {amountFormatTr(userFirst()?.bonusAmount)}
                </div>
                <div className="table-col">
                  {amountFormatTr(
                    (userFirst()?.rechargeAmount || 0) +
                      (userFirst()?.amountBet || 0)
                  )}
                </div>
              </div>
            </div>
            <Button
              onClick={() =>
                onGetSubmit(userFirst()?.activityId as number, true)
              }
              className="common-btn"
              disabled={userFirst()?.status !== 2}
            >
              {getBtnText(userFirst()?.status as number)}
            </Button>
          </div>
        )}
      </div>
      <div className="promotion-details">
        <div className="promotion-deposit-title__detail">
          <div className="title">
            {t('promotion.detailsDeposit.depositPromotionSecondTitle')}
          </div>
        </div>

        <div className="details-table">
          <div className="table-row table-row__header">
            <div className="table-col table-col-first">
              {t('promotion.detailsDeposit.depositPromotionFirstLimit')}
            </div>
            <div className="table-col table-col-first">
              {t('promotion.detailsDeposit.depositPromotionBonusRatio')}
            </div>
            <div className="table-col table-col-first">
              {t('promotion.detailsDeposit.depositPromotionMaxAmount')}
            </div>
            <div className="table-col table-col-first table-col-end">
              {t('promotion.detailsDeposit.depositPromotionBetFactor')}
            </div>
          </div>
          <div className="table-row table-row__content">
            <div className="table-col table-col-first">
              {configSecond()?.minAmountLimit && (
                <span>
                  <span>{amountFormatTr(configSecond()?.minAmountLimit)}</span>
                  &nbsp;
                  <span>{t('promotion.detailsDeposit.orMore')}</span>
                </span>
              )}
            </div>
            <div className="table-col table-col-first">
              {configSecond()?.bonusRatio && (
                <span>{(configSecond()?.bonusRatio as number) * 100}%</span>
              )}
            </div>
            <div className="table-col table-col-first">
              {amountFormatTr(configSecond()?.maxAmountLimit)}
            </div>
            <div className="table-col table-col-first table-col-end-content">
              <div className="table-col-two-tr">
                <div className="table-col-title">
                  {t('promotion.detailsDeposit.realPerson')}
                </div>
                <div className="table-col-title-last-child">
                  12 {t('promotion.detailsDeposit.multiple')}
                </div>
              </div>
              <div className="table-col-two-tr table-col-two-tr-end">
                <div className="table-col-title-last-child">
                  {t('promotion.detailsDeposit.otherVenues')}
                </div>
                <div className="table-col-title-last-child">
                  <span>{configSecond()?.betFactor}</span>
                  {t('promotion.detailsDeposit.multiple')}
                </div>
              </div>
            </div>
          </div>
        </div>

        {!!user && userRechargeSecond() && (
          <div>
            <div className="promotion-deposit-title__detail no-margin-top">
              <div className="title">
                {t('promotion.detailsDeposit.depositBonusSecondTitle')}
              </div>
            </div>

            <div className="details-table">
              <div className="table-row table-row__header">
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositBonusSecondAmount')}
                </div>
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositPromotionBonusRatio')}
                </div>
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositBonusAmount')}
                </div>
                <div className="table-col">
                  {t('promotion.detailsDeposit.depositBonusBet')}
                </div>
              </div>
              <div className="table-row table-row__content">
                <div className="table-col">
                  {amountFormatTr(userRechargeSecond()?.rechargeAmount)}
                </div>
                <div className="table-col">
                  {userRechargeSecond()?.bonusRatio && (
                    <span>
                      {(userRechargeSecond()?.bonusRatio as number) * 100}%
                    </span>
                  )}
                </div>
                <div className="table-col">
                  {amountFormatTr(userRechargeSecond()?.bonusAmount)}
                </div>
                <div className="table-col">
                  {amountFormatTr(
                    (userRechargeSecond()?.rechargeAmount as number) +
                      (userRechargeSecond()?.amountBet as number)
                  )}
                </div>
              </div>
            </div>

            <Button
              onClick={() =>
                onGetSubmit(userRechargeSecond()?.activityId as number, false)
              }
              className="common-btn"
              disabled={userRechargeSecond()?.status !== 2}
            >
              {getBtnText(userRechargeSecond()?.status as number)}
            </Button>
          </div>
        )}
      </div>
    </>
  )
}

export default PromoDirec
