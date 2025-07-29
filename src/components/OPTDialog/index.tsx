import { Dialog, DialogClose, DialogContent } from '@/components/ui/dialog'
import styles from './style.module.scss'
import BaseButton from '@/components/BaseButton'
import React, { useEffect, useState } from 'react'
import { useLocale } from '@/hp/component/Locale'
import BackButton from '@/components/BackButton'
import { mobileFilter } from '@/utils/common'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import OTPButton from '@/components/OPTButton'
import { useGetCommonSmsCode } from '@/hp/querys/user'
import { toast } from 'react-hot-toast'
import { Authentication } from '@/hp/component/Authenticate'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  type: 'withdraw' | 'deleteBankCard' | 'withdrawValEnabled' | 'bindBankCard'
  fetchMethod: (code: string) => Promise<any>
}

const OPTDialog = (props: Props) => {
  const t = useLocale()

  const { mutate: getCommonSmsCodeMutate } = useGetCommonSmsCode()

  const [open, setOpen] = useState(false)

  const onOpenChange = (open: boolean) => {
    setOpen(open)
    props.onOpenChange(open)
  }

  useEffect(() => {
    setOpen(props.open)
  }, [props.open])

  const formSchema = z.object({
    code: z.string().nonempty(t('global.captchaCode.validate')),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      code: '',
    },
    mode: 'onBlur',
  })

  const [isCountdown, setIsCountdown] = useState(false)
  //剩余秒数
  const [countdown, setCountdown] = useState(60)

  useEffect(() => {
    if (isCountdown) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev === 1) {
            clearInterval(timer)
            setIsCountdown(false)
            return 60
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isCountdown])

  // const [isCodeSent, setIsCodeSent] = useState(false)

  const getOTP = (validate: any) => {
    const params = {
      ...validate,
      validateType: props.type,
    }

    getCommonSmsCodeMutate(params, {
      onSuccess: ({ data }) => {
        setIsCountdown(true)
        toast.success(t('global.captchaCode.sentSuccessfully'))
        if (process.env.NEXT_PUBLIC_ENV !== 'production') {
          toast.success('OTP: ' + data)
        }
      },
      onError: () => {
        setIsCountdown(false)
      },
    })
  }

  // 解决行为验证码弹框在radix-ui dialog中不可点击问题
  useEffect(() => {
    const timer = setTimeout(() => {
      if (open) {
        document.body.style.pointerEvents = 'auto'
      } else {
        document.body.style.pointerEvents = ''
      }
    }, 50)

    return () => clearTimeout(timer)
  }, [open])

  const [loadingSubmit, setLoadingSubmit] = useState(false)

  const onSubmit = async () => {
    const code = form.getValues().code
    if (!isCountdown) {
      toast.error(t('global.captchaCode.isSent'))
      return
    }
    if (!code) {
      toast.error(t('global.captchaCode.validate'))
      return
    }

    setLoadingSubmit(true)
    if (props.fetchMethod && typeof props.fetchMethod === 'function') {
      try {
        await props.fetchMethod(code)
      } catch (e) {
      } finally {
        setLoadingSubmit(false)
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onInteractOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
        className={`${styles.captchaPhone} sm:max-w-[374px] `}
      >
        <p className={styles.title}>{t('global.captchaPhone.title')}</p>

        <p>{t('global.captchaPhone.tips')}</p>

        <Authentication
          allow={({ user }) => <p>{mobileFilter(user.telephone)}</p>}
        />

        <p className={styles.serviceTips}>
          {t('global.captchaPhone.service', { e: t('global.contactService') })}
        </p>

        <Form {...form}>
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className={styles.inputWrap}>
                    <Input
                      className={styles.input}
                      {...field}
                      autoComplete="off"
                      maxLength={5}
                      placeholder={t('global.captchaCode.placeholder')}
                    />

                    <div>
                      <OTPButton
                        type="button"
                        disabled={false}
                        onClick={getOTP}
                        isCountdown={isCountdown}
                        countdown={countdown}
                      />
                    </div>
                  </div>
                </FormControl>
                <FormMessage className="text-xs pl-2.5" />
              </FormItem>
            )}
          />
        </Form>

        <div className={styles.footer}>
          <DialogClose asChild>
            <BackButton icon="down" />
          </DialogClose>

          <BaseButton
            onClick={onSubmit}
            loading={loadingSubmit}
            icon={'confirm'}
          >
            {t('global.confirm')}
          </BaseButton>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default OPTDialog
