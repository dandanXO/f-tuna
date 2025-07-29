import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog'
import styles from './styles.module.scss'
import BaseButton from '@/components/BaseButton'
import Image from 'next/image'

interface CheckinPopupProps {
  type: 'success' | 'warning'
  bonus?: number
  onConfirm?: () => void
  onOpenChange: (open: boolean) => void
  open: boolean
}

const CheckinDialog = (props: CheckinPopupProps) => {
  const router = useRouter()
  const t = useLocale()

  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(props.open)
  }, [props.open])

  const onOpenChange = (open: boolean) => {
    setOpen(open)
    props.onOpenChange(open)
  }
  const state = useMemo(() => {
    const isSuccess = props.type === 'success'
    return {
      img: isSuccess
        ? '/assets/profile/dailyCheckin/checkin_success.svg'
        : '/assets/profile/dailyCheckin/checkin_warning.svg',
      primaryText: t(
        isSuccess
          ? 'promotion.dailyCheckin.popup.success.primaryText'
          : 'promotion.dailyCheckin.popup.warning.primaryText'
      ),
      subText: t(
        isSuccess
          ? 'promotion.dailyCheckin.popup.success.subText'
          : 'promotion.dailyCheckin.popup.warning.subText',
        { bonus: props.bonus || 0 }
      ),
      button: t(
        isSuccess
          ? 'promotion.dailyCheckin.popup.success.button'
          : 'promotion.dailyCheckin.popup.warning.button'
      ),
    }
  }, [props.type, props.bonus, t])

  const handleConfirm = () => {
    if (props.type === 'warning') {
      router.push('/wallet?tab=deposit')
    }
    if (props.onConfirm) {
      props.onConfirm()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={`${styles.checkinDialog} sm:max-w-[374px]`}>
        <div className={styles.checkinDialogContent}>
          <Image src={state.img} alt="Dialog" width={120} height={120} />
          <p className="primary-text">{state.primaryText}</p>
          <p>{state.subText}</p>
        </div>

        <DialogClose asChild>
          <BaseButton
            className={styles.checkinDialogButton}
            onClick={handleConfirm}
          >
            {state.button}
          </BaseButton>
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}

export default CheckinDialog
