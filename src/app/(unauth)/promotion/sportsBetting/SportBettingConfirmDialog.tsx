import React from 'react'
import { Dialog, DialogContent } from '@radix-ui/react-dialog'
import styles from './SportBettingConfirmDialog.module.scss'

interface SportBettingConfirmDialogProps {
  open: boolean
  message: string
  onConfirm: () => void
  onCancel: () => void
}

const SportBettingConfirmDialog = ({
  open,
  message,
  onConfirm,
  onCancel,
}: SportBettingConfirmDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onCancel}>
      <DialogContent
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50"
        style={{ zIndex: 99 }}
      >
        <div className={styles.confirmDialogLayout}>
          <img src="/promotion/tips.svg" alt="" className={styles.icon} />
          <span className={styles.dialogTitle}>Xác nhận chọn</span>
          <span className={styles.dialogText}>{message}</span>
          <div className={styles.dialogButtons}>
            <button className={styles.cancel} onClick={onCancel}>
              HỦY
            </button>
            <button className={styles.confirm} onClick={onConfirm}>
              XÁC NHẬN
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default SportBettingConfirmDialog
