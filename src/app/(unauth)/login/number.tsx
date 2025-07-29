'use client'
import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/baseInput'
import OTPButton from '@/components/OPTButton'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { validateViPhone, validatePhoneCode } from '@/utils/validate'
import { AlertCircle } from 'lucide-react'
import Forgotten from '@/app/(unauth)/login/forgotten'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { formatPhoneNumber } from '@/utils/common'
import {
  useGetLoginValidateCodeMutation,
  useLoginValidateMutation,
} from '@/hp/querys/user'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import toast from 'react-hot-toast'
import { useNoticePopup } from '@/app/_initApp/NoticePopup'

const Number = () => {
  const auth = useAuthenticate()
  const t = useLocale()
  const { mutate: loginGetTokenMutate } = useGetLoginValidateCodeMutation()
  const { mutate: loginValidMutate } = useLoginValidateMutation()

  const formSchema = z.object({
    telephone: z.string().refine(validateViPhone, {
      message: t('phone.errorMessages'),
    }),
    velPhoneCode: z.string().refine(validatePhoneCode, {
      message: t('global.code.validate'),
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
  const router = useRouter()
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

  const { getUserNoticePopup } = useNoticePopup()

  function onSubmit(values: z.infer<typeof formSchema>) {
    auth.loginMutation.mutate(
      {
        isPhoneLogin: true,
        data: {
          ...values,
          accessToken,
          telephone: formatPhoneNumber(values.telephone),
        },
      },
      {
        onSuccess: (data) => {
          // 登录后获取用户消息强弹窗数据
          getUserNoticePopup()
          router.push('/')
          toast.dismiss()
          toast.success(t('login.loginSuccessToast'))
        },
      }
    )
  }

  const getOTP = (validate: any) => {
    const { telephone, telArea } = form.getValues()
    loginValidMutate(
      {
        ...validate,
        telephone: formatPhoneNumber(telephone),
        telArea,
      },
      {
        onSuccess: ({ data }) => {
          setAccessToken(data)
          if (data) {
            loginGetTokenMutate(data, {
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

  // 表单的每一项不能为空，如果为空则返回true 按钮为禁用状态
  const isSubmit = () => {
    const { telephone, velPhoneCode } = form.getValues()
    if (telephone && velPhoneCode) {
      return false
    }
    return true
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <p>{t('login.username.title')}</p>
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
                    form.getFieldState('telephone').error
                      ? 'focus-within:border-rose-600 border-rose-600'
                      : ''
                  }
                  leftLabel={<div>+84</div>}
                  rightLabel={
                    <OTPButton
                      disabled={!validateViPhone(form.getValues('telephone'))}
                      type="button"
                      onClick={getOTP}
                      isCountdown={isCountdown}
                      countdown={countdown}
                    />
                  }
                  placeholder="000000000"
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
                    form.getFieldState('velPhoneCode').error
                      ? 'focus-within:border-rose-600 border-rose-600'
                      : ''
                  }
                  placeholder="OTP"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="forgot-password">
          <AlertCircle size={20} strokeWidth={3} />
          <Forgotten />
        </div>
        <div className="from-footer">
          <Button
            disabled={!form.formState.isValid}
            className="submit"
            type="submit"
          >
            {t('login.title')}
            <Image
              src="/Register/icon_arrow_in.svg"
              width={12}
              height={8}
              alt=""
              className="icon"
            />
          </Button>
        </div>
      </form>
    </Form>
  )
}

export default Number
