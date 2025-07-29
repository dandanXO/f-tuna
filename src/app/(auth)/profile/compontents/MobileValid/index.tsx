'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/baseInput'
import OTPButton from '@/components/OPTButton'
import styles from './index.module.scss'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { validateViPhone, validatePhoneCode } from '@/utils/validate'
import React, { useEffect, useState } from 'react'
import {
  useGetRegValidateCodeMutation,
  useRegValidateMutation,
  useUpdateUserTelephone,
} from '@/hp/querys/user'
import { formatPhoneNumber } from '@/utils/common'
import { useLocale } from '@/hp/component/Locale'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

interface MobileValidProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const MobileValid: React.FC<MobileValidProps> = ({ open, onOpenChange }) => {
  const t = useLocale()
  const { mutate: getTelephoneValidate } = useRegValidateMutation()
  const { mutate: sendTelephoneValidateCode } = useGetRegValidateCodeMutation()
  const { mutate: telephoneMutation } = useUpdateUserTelephone()

  const formSchema = z.object({
    telephone: z.string().refine(validateViPhone, {
      message: 'Vui lòng nhập đúng định dạng điện thoại di động',
    }),
    velPhoneCode: z.string().refine(validatePhoneCode, {
      message: t('profile.modify.codeTips'),
    }),
    telArea: z.string(),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      telephone: '',
      velPhoneCode: '',
      telArea: '+84',
    },
  })
  const [accessToken, setAccessToken] = useState('')

  function onSubmitTelephone(values: z.infer<typeof formSchema>) {
    telephoneMutation(
      {
        ...values,
        accessToken,
        code: values.velPhoneCode,
        telephone: formatPhoneNumber(values.telephone),
      },
      {
        onSuccess: ({ data }) => {
          if (data) {
            // 修改成功
            onOpenChange(false)
            setIsCountdown(false)
            toast.success(t('global.operationSuccessful'))
          }
        },
      }
    )
  }

  const getOTP = (validate: any) => {
    const { telephone, telArea } = form.getValues()
    // 获取行为验证token
    getTelephoneValidate(
      {
        ...validate,
        telephone: formatPhoneNumber(telephone),
        telArea,
      },
      {
        onSuccess: ({ data }) => {
          setAccessToken(data)
          if (data) {
            // 用行为验证token申请手机验证码发送
            sendTelephoneValidateCode(data, {
              onSuccess: (code) => {
                setIsCountdown(true)
                toast.success(t('global.captchaCode.sentSuccessfully'))
                if (process.env.NEXT_PUBLIC_ENV !== 'production') {
                  toast.success('OTP: ' + code.data)
                }
              },
              onError: () => {
                setIsCountdown(false)
              },
            })
          }
        },
      }
    )
  }

  const canSubmit = () => {
    const { telephone, velPhoneCode } = form.getValues()
    if (telephone && velPhoneCode) {
      return false
    }
    return true
  }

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        onInteractOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
        className={cn(
          styles['mobile-valid-layout'],
          'sm:max-w-[500px] bg-opacity-50'
        )}
        showCloseButton={false}
      >
        <DialogHeader>
          <div className={styles['title']}>THÊM SỐ ĐIỆN THOẠI</div>
        </DialogHeader>
        <div className={styles['from-wrapper']}>
          <div className={styles['sub-content']}>
            Bạn chưa liên kết số điện thoại của mình. Vui lòng liên kết số điện
            thoại của bạn.
          </div>
          <Form {...form}>
            <form className={styles['space-y-8']}>
              <FormField
                control={form.control}
                name="telephone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        autoComplete="off"
                        maxLength={10}
                        className={
                          form.formState.errors.telephone
                            ? 'focus-within:border-rose-600 border-rose-600'
                            : ''
                        }
                        leftLabel={<div>+84</div>}
                        rightLabel={
                          <OTPButton
                            disabled={
                              !validateViPhone(form.getValues('telephone'))
                            }
                            className={styles['otp-button']}
                            type="button"
                            onClick={getOTP}
                            isCountdown={isCountdown}
                            countdown={countdown}
                          />
                        }
                        placeholder={t('global.telephone.placeholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="velPhoneCode"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        autoComplete="off"
                        maxLength={4}
                        className={
                          form.formState.errors.velPhoneCode
                            ? 'focus-within:border-rose-600 border-rose-600'
                            : ''
                        }
                        rightLabel={
                          form.formState.errors.velPhoneCode ? (
                            <Image
                              src="/Register/error-message.svg"
                              width={20}
                              height={20}
                              alt=""
                            />
                          ) : null
                        }
                        placeholder={t('global.captchaCode.validate')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className={styles['otp-message']}>
                <img src="/Register/tips.svg" alt="" />
                <span>
                  Nếu bạn không nhận được mã xác minh, vui lòng liên hệ với dịch
                  vụ khách hàng
                </span>
              </div>
              <DialogFooter className={styles['from-footer']}>
                <Button
                  variant="destructive"
                  className={styles['cancel']}
                  onClick={() => onOpenChange(false)}
                >
                  {t('global.cancel')}
                  <Image
                    src="/Register/icon_x.svg"
                    width={24}
                    height={24}
                    alt=""
                    className={styles['icon']}
                  />
                </Button>
                <Button
                  disabled={canSubmit()}
                  className={styles['submit']}
                  onClick={form.handleSubmit(onSubmitTelephone)}
                  type="submit"
                >
                  {t('global.confirm')}
                  <Image
                    src="/Register/icon_arrow_in.svg"
                    width={28}
                    height={20}
                    alt=""
                    className={styles['icon']}
                  />
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MobileValid
