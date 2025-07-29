import React from 'react'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
import { Dialog, DialogContent, DialogClose } from '@radix-ui/react-dialog'
import { Cross2Icon } from '@radix-ui/react-icons'
import Link from 'next/link'

const HomeDialog = ({
  open,
  handleCloseDialog,
}: {
  open: boolean
  handleCloseDialog: () => void
}) => {
  const t = useLocale()
  return (
    <Dialog
      open={open}
      onOpenChange={() => {
        handleCloseDialog()
      }}
    >
      <DialogContent className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
        <div className="relative bg-white rounded-3xl  w-[320px] min-h-[336px] p-8">
          <DialogClose asChild>
            <button
              className="absolute top-[12px] right-[12px] inline-flex h-[20px] w-[20px] appearance-none items-center justify-center "
              aria-label="Close"
              onClick={() => handleCloseDialog()}
            >
              <Cross2Icon width={15} />
            </button>
          </DialogClose>
          <div className="w-full h-[120px] flex justify-center items-center">
            <Image
              src="/assets/home/dialog.svg"
              alt="Dialog"
              width={63}
              height={63}
            />
          </div>
          <h3 className="color-[#27272A] font-extrabold  text-center w-full">
            {t('register.successPopup.primaryText')}
          </h3>
          <p className="text-center font-normal w-full mt-3">
            {t('register.successPopup.subText')}
          </p>
          <Link href="/wallet">
            <button className="bg-[#27272A] mt-4 text-white w-full h-12 px-3 py-2 gap-2 rounded-3xl">
              {t('register.successPopup.button')}
            </button>
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default HomeDialog
