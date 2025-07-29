import styles from './Details.module.scss'
import DetailsCellGroup from '@/app/(auth)/wallet/components/DetailsCellGroup'
import { useLocale } from '@/hp/component/Locale'
import { amountFilter } from '@/utils/common'
import { useGetFields } from '@/app/(auth)/wallet/hooks/useDetailsFields'
import BaseButton from '@/components/BaseButton'
import OrderPanel from '@/app/(auth)/wallet/components/OrderPanel'
import { ILastWithdrawOrderRes } from '@/hp/service/withdraw/types'
import { useAuthenticate } from '@/hp/component/Authenticate'
import toast from 'react-hot-toast'

function Details({ details }: { details?: ILastWithdrawOrderRes }) {
  const t = useLocale()

  const orderFields = useGetFields(
    {
      ...details,
      digitalAmount: details?.digitalAmount,
      amount: amountFilter(details?.amount),
    },
    [
      {
        label: t('profile.funding.receivedAmount'),
        field: 'amount',
        hideCopyButton: true,
      },
      {
        label: t('profile.funding.receivedUSDT'),
        field: 'digitalAmount',
        hideCopyButton: true,
      },
      {
        label: t('wallet.withdraw.information.protocol'),
        field: 'protocol',
        hideCopyButton: true,
      },
      {
        label: t('wallet.withdraw.information.bankName'),
        field: 'bankName',
        hideCopyButton: true,
      },
      {
        label: t('profile.payment.crypto.bank'),
        field: 'address',
        hideCopyButton: true,
      },
      {
        label: t('wallet.withdraw.information.bankCardNo'),
        field: 'cardNo',
        hideCopyButton: true,
      },
      {
        label: t('wallet.withdraw.information.time'),
        field: 'createTime',
        hideCopyButton: true,
        isTime: true,
      },
    ]
  )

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
      <OrderPanel
        type="out"
        orderId={details?.orderId}
        amount={amountFilter(details?.amount)}
      />

      <DetailsCellGroup fields={orderFields} />

      <div className={styles.footer}>
        <BaseButton icon="customer" onClick={handleChatwoot}>
          {t('wallet.GETHELP')}
        </BaseButton>
      </div>
    </div>
  )
}

export default Details
