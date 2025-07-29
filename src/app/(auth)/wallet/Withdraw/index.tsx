import styles from './style.module.scss'
import Form from './Form'
import BaseLoading from '@/components/BaseLoading'
import { useLastWithdrawOrder } from '@/hp/querys/withdraw'
import Details from '@/app/(auth)/wallet/Withdraw/Details'
import { PageType, useOrderPage } from '../hooks/useOrderPage'
import { ILastWithdrawOrderRes } from '@/hp/service/withdraw/types'

function Withdraw() {
  const { pageType, setFormLoading, onFormSubmit, showLoading, data } =
    useOrderPage(useLastWithdrawOrder, 'existWithdraw')

  const renderContent = () => {
    return (
      <>
        {pageType === PageType.FORM && (
          <Form
            onSubmit={onFormSubmit}
            onLoadingChange={(v) => setFormLoading(v)}
          />
        )}

        {pageType === PageType.DETAILS && (
          <Details details={data?.data as ILastWithdrawOrderRes} />
        )}
      </>
    )
  }

  const renderLoading = () => {
    return (
      <div className={styles.loadingWrap}>
        <BaseLoading fixed={false} />
      </div>
    )
  }

  return (
    <div className={styles.withdraw}>
      {renderContent()}

      {showLoading && renderLoading()}
    </div>
  )
}

export default Withdraw
