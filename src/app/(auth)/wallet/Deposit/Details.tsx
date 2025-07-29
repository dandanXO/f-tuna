import styles from './Details.module.scss'
import OrderPanel from '@/app/(auth)/wallet/components/OrderPanel'
import DetailsCellGroup from '@/app/(auth)/wallet/components/DetailsCellGroup'
import { useLocale } from '@/hp/component/Locale'
import { amountFilter } from '@/utils/common'
import { useGetFields } from '@/app/(auth)/wallet/hooks/useDetailsFields'
import React, { useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog'
import Image from 'next/image'
import { useDepositCancel } from '@/hp/querys/deposit'
import BaseButton from '@/components/BaseButton'
import BackButton from '@/components/BackButton'
import { ILastDepositOrderRes } from '@/hp/service/deposit/types'
import { useCountDown } from '@/app/(auth)/wallet/hooks/useCountDown'
import { useAuthenticate } from '@/hp/component/Authenticate'
import toast from 'react-hot-toast'

export function CancelDeposit({
  children,
  orderId,
  onBack,
}: {
  children: React.ReactNode
  orderId: string
  onBack: () => void
}) {
  const t = useLocale()

  const { mutate } = useDepositCancel()

  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const onCancelConfirm = () => {
    setLoading(true)
    mutate(
      { orderId },
      {
        onSuccess: () => {
          setLoading(false)
          setOpen(false)
          onBack()
        },
        onSettled: () => {
          setLoading(false)
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[374px]">
        <div className={styles['deposit-cancel-popup']}>
          <div className={styles.content}>
            <Image
              src="/assets/wallet/icon_notice.svg"
              alt="notice"
              className="margin-bottom-[44px]"
              width={120}
              height={120}
            />

            <p className={styles.title}>
              {t('wallet.deposit.information.cancelTips')}
            </p>
            <p>{t('wallet.deposit.information.cancelSubTips')}</p>
          </div>

          <div className={styles.footer}>
            <DialogClose asChild>
              <BaseButton className={styles.cancel}>
                {t('wallet.deposit.information.popup.cancel')}
              </BaseButton>
            </DialogClose>

            <BaseButton loading={loading} onClick={onCancelConfirm}>
              {t('wallet.deposit.information.popup.comfirm')}
            </BaseButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function usePaymentFields(details: ILastDepositOrderRes | undefined) {
  const t = useLocale()
  const type = details?.showType === 2 ? 'digital' : 'bank'
  let info = type === 'bank' ? details?.bankInfo : details?.digitalInfo

  if (type === 'digital') {
    info = Object.assign({}, info, {
      amount: amountFilter(info?.amount),
      digitalAmount: info?.digitalAmount || 0,
    })
  }
  const fieldsConfig = {
    bankInfo: [
      { label: t('wallet.deposit.information.owner'), field: 'owner' },
      {
        label: t('wallet.deposit.information.bankcardNo'),
        field: 'bankcardNo',
      },
      {
        label: t('wallet.deposit.information.bankName'),
        field: 'bankcardName',
      },
      {
        label: t('wallet.deposit.information.bankBranch'),
        field: 'bankcardBranch',
      },
      { label: t('wallet.deposit.information.keyword'), field: 'keyword' },
    ],
    digitalInfo: [
      {
        label: t('wallet.deposit.formAmountLabel'),
        field: 'amount',
        hideCopyButton: true,
      },
      {
        label: t('wallet.deposit.UsdtAmount'),
        field: 'digitalAmount',
        hideCopyButton: true,
      },
      {
        label: t('wallet.withdraw.information.protocol'),
        field: 'protocol',
        hideCopyButton: true,
      },
      { label: t('wallet.deposit.rechargeAddress'), field: 'blockAddress' },
    ],
  }
  const selectedFields =
    type === 'bank' ? fieldsConfig.bankInfo : fieldsConfig.digitalInfo
  console.log('info', info, selectedFields)
  return useGetFields(info, selectedFields)
}

function Details({
  details,
  ...props
}: {
  details?: ILastDepositOrderRes
  onBack: () => void
}) {
  const t = useLocale()

  const orderFields = useGetFields(details, [
    {
      label: t('profile.funding.receivedAmount'),
      field: 'amount',
      hideCopyButton: true,
      filterAmount: true,
    },
    {
      label: t('wallet.deposit.formPayLabel'),
      field: 'paymentName',
      hideCopyButton: true,
    },
    // {
    //   label: t('wallet.information.orderId'),
    //   field: 'orderId',
    // },
    {
      label: t('wallet.deposit.information.time'),
      field: 'createTime',
      hideCopyButton: true,
      isTime: true,
    },
  ])

  const paymentFields = usePaymentFields(details)

  const [showPaymentInfo, setShowPaymentInfo] = useState(false)

  const onConfirm = () => {
    setShowPaymentInfo(true)
  }

  const onBack = () => {
    if (showPaymentInfo) {
      setShowPaymentInfo(false)
    } else {
      props.onBack()
    }
  }

  // 订单倒计时展示
  const expiredDate = details?.expiredDate
  const countDown = useCountDown(expiredDate ? expiredDate - Date.now() : 0)

  const { user } = useAuthenticate()
  const handleChatwoot = () => {
    if (window && window.$chatwoot) {
      if (user) {
        window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
      }
      window.$chatwoot.toggle('open')
    } else {
      toast.error('Chatwoot is not available')
    }
  }

  return (
    <div className={styles.details}>
      {!showPaymentInfo ? (
        <OrderPanel
          orderId={details?.orderId}
          amount={amountFilter(details?.amount)}
        />
      ) : (
        <div className={styles['payment-details-top']}>
          {countDown && (
            <div className={styles['payment-details-time']}>
              <span>{t('wallet.deposit.information.countDown')}</span>
              <span>{countDown}</span>
            </div>
          )}

          {details?.bankInfo?.qrCode && (
            <div className={styles['payment-details-qrcode']}>
              <Image
                src={details?.bankInfo?.qrCode}
                alt="qrCode"
                width={102}
                height={102}
              />
            </div>
          )}
          {details?.digitalInfo?.qrCode && (
            <div className={styles['payment-details-qrcode']}>
              <Image
                src={details?.digitalInfo?.qrCode}
                alt="qrCode"
                width={102}
                height={102}
              />
            </div>
          )}
        </div>
      )}

      <DetailsCellGroup
        fields={(showPaymentInfo ? paymentFields : orderFields) || []}
      />

      <div className={styles.footer}>
        <CancelDeposit
          orderId={details?.orderId as string}
          onBack={props.onBack}
        >
          <div className={styles['deposit-cancel']}>
            <i></i>
            <span>{t('wallet.deposit.information.cancel')}</span>
          </div>
        </CancelDeposit>

        <p className={styles.tips}>{t('wallet.up.tips')}</p>

        <div className="flex justify-between">
          {showPaymentInfo && <BackButton onClick={onBack} />}

          {(details?.bankInfo || details?.digitalInfo) && !showPaymentInfo ? (
            <BaseButton onClick={onConfirm} icon="confirm" className="ml-auto">
              {t('global.deposit')}
            </BaseButton>
          ) : (
            <BaseButton
              icon="customer"
              className="ml-auto"
              onClick={handleChatwoot}
            >
              {t('wallet.GETHELP')}
            </BaseButton>
          )}
        </div>
      </div>
    </div>
  )
}

export default Details
