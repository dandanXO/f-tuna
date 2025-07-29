'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/baseInput'
import OTPButton from '@/components/OPTButton'
import styles from './styles/forgotten.module.scss'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import {
  validatePassword,
  validateViPhone,
  validatePhoneCode,
} from '@/utils/validate'
import React, { useEffect, useState } from 'react'
import { useAuthenticate } from '@/hp/component/Authenticate'
import {
  useForgotSubmitMutation,
  useForgotValidateCode,
  useForgotValidateMutation,
} from '@/hp/querys/user'
import { formatPhoneNumber } from '@/utils/common'
import { useLocale } from '@/hp/component/Locale'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function Forgotten() {
  const t = useLocale()
  const auth = useAuthenticate()
  const { mutate: getForgetValidate } = useForgotValidateMutation()
  const { mutate: sendForgotValidateCode } = useForgotValidateCode()
  const { mutate: forgotMutation } = useForgotSubmitMutation()
  const [open, setOpen] = React.useState(false)

  const formSchema = z.object({
    telephone: z.string().refine(validateViPhone, {
      message: 'Vui lòng nhập đúng định dạng điện thoại di động',
    }),
    velPhoneCode: z.string().refine(validatePhoneCode, {
      message: t('profile.modify.codeTips'),
    }),
    password: z.string().refine(validatePassword, {
      message: t('profile.modify.passwordHint'),
    }),
    rePassword: z.string().refine(validatePassword, {
      message: t('profile.modify.passwordHint'),
    }),
    telArea: z.string(),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      password: '',
      telephone: '',
      velPhoneCode: '',
      rePassword: '',
      telArea: '+84',
    },
  })
  const [accessToken, setAccessToken] = useState('')

  function onSubmitReset(values: z.infer<typeof formSchema>) {
    const { password, rePassword } = form.getValues()
    if (password === rePassword) {
      forgotMutation(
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
  }

  const getOTP = (validate: any) => {
    const { telephone, telArea } = form.getValues()
    // 获取行为验证token
    getForgetValidate(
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
            sendForgotValidateCode(data, {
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

  const onOpenChange = (val: boolean) => {
    form.reset()
    setOpen(val)
  }

  const openDialog = () => {
    onOpenChange(true)
  }
  const closeDialog = () => {
    onOpenChange(false)
  }

  // 表单的每一项不能为空，如果为空则返回true 按钮为禁用状态
  const isSubmit = () => {
    const { password, telephone, velPhoneCode, rePassword } = form.getValues()
    if (password && telephone && velPhoneCode && rePassword) {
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
      <DialogTrigger asChild onClick={openDialog}>
        <span>{t('forget.title')}</span>
      </DialogTrigger>
      <DialogContent
        onInteractOutside={(event) => event.preventDefault()}
        onEscapeKeyDown={(event) => event.preventDefault()}
        className={cn(styles['reset'], 'sm:max-w-[500px] bg-opacity-50')}
      >
        <DialogHeader>
          <DialogTitle>{t('reset.password')}</DialogTitle>
        </DialogHeader>
        <div className={styles['from-wrapper']}>
          <Form {...form}>
            <form className={'space-y-8'}>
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
                        placeholder={t('global.captchaCode.validate')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        autoComplete="off"
                        type="password"
                        maxLength={20}
                        className={
                          form.formState.errors.password
                            ? 'focus-within:border-rose-600 border-rose-600'
                            : ''
                        }
                        placeholder={t('profile.modify.setPassword')}
                        {...field}
                      />
                    </FormControl>
                    {!form.formState.errors.password && (
                      <FormDescription className={styles['password-tips']}>
                        {t('profile.modify.passwordHint')}
                      </FormDescription>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rePassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        autoComplete="off"
                        type="password"
                        maxLength={20}
                        className={
                          form.formState.errors.password
                            ? 'focus-within:border-rose-600 border-rose-600'
                            : ''
                        }
                        placeholder={t('profile.modify.comfirmPassword')}
                        {...field}
                      />
                    </FormControl>
                    {form.getValues('rePassword') &&
                      form.getValues('password') !==
                        form.getValues('rePassword') && (
                        <FormDescription
                          className={styles['diff-password-tips']}
                        >
                          {t('profile.modify.passwordDifferent')}
                        </FormDescription>
                      )}
                    <FormMessage />
                  </FormItem>
                )}
              />
              <DialogFooter className={styles['from-footer']}>
                <DialogClose asChild>
                  <Button
                    variant="destructive"
                    className={styles['cancel']}
                    onClick={closeDialog}
                  >
                    {t('global.cancel')}
                    <Image
                      src="/Register/icon_x.svg"
                      width={12}
                      height={8}
                      alt=""
                      className={styles['icon']}
                    />
                  </Button>
                </DialogClose>
                <Button
                  disabled={isSubmit()}
                  className={styles['submit']}
                  onClick={form.handleSubmit(onSubmitReset)}
                  type="submit"
                >
                  {t('global.confirm')}
                  <Image
                    src="/Register/icon_arrow_in.svg"
                    width={12}
                    height={8}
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
