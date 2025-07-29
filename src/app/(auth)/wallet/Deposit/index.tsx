import styles from './style.module.scss'
import Form from '@/app/(auth)/wallet/Deposit/Form'
import Details from '@/app/(auth)/wallet/Deposit/Details'
import { useLastDepositOrder } from '@/hp/querys/deposit'
import BaseLoading from '@/components/BaseLoading'
import { PageType, useOrderPage } from '../hooks/useOrderPage'
import { ILastDepositOrderRes } from '@/hp/service/deposit/types'

function Deposit() {
  const { pageType, setFormLoading, onFormSubmit, onBack, showLoading, data } =
    useOrderPage(useLastDepositOrder, 'existRecharge')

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
          <Details
            details={data?.data as ILastDepositOrderRes}
            onBack={onBack}
          />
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
    <div className={styles.deposit}>
      {renderContent()}

      {showLoading && renderLoading()}
    </div>
  )
}

export default Deposit
