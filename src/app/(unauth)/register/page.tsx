'use client'
import Image from 'next/image'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import './page.scss'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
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
import {
  validateAccount,
  validatePassword,
  validateViPhone,
  validatePhoneCode,
} from '@/utils/validate'
import {
  useGetRegValidateCodeMutation,
  useRegSubmitMutation,
  useRegValidateMutation,
} from '@/hp/querys/user'
import { formatPhoneNumber } from '@/utils/common'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import toast from 'react-hot-toast'
import { IRegSubmitRequest } from '@/hp/service/user/types'
import recordEvent from '@/hp/utils/recordEvent'

const validateAgentCode = (value: string) => {
  // 不做为空校验
  if (!value) {
    return true
  }

  const regex = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{4,10}$/

  return regex.test(value)
}

const Register = () => {
  const { mutate: vaildMutate } = useRegValidateMutation()
  const { mutate: getRegCode } = useGetRegValidateCodeMutation()
  const { mutate } = useRegSubmitMutation()
  const auth = useAuthenticate()
  const router = useRouter()
  const accessToken = useRef('')
  // const [accessToken, setAccessToken] = useState('')
  const [isCountdown, setIsCountdown] = useState(false)

  //剩余秒数
  const [countdown, setCountdown] = useState(60)
  const [lastModifiedField, setLastModifiedField] = useState<string | null>(
    null
  )
  const t = useLocale()

  // 当telephone 有值时，velPhoneCode 为必填
  const formSchema = z
    .object({
      userName: z.string().refine(validateAccount, {
        message: t('login.username.rule'),
      }),
      password: z.string().refine(validatePassword, {
        message: t('reset.password.rule'),
      }),
      confirmPassword: z.string().refine(validatePassword, {
        message: t('reset.password.rule'),
      }),
      telephone: z.string().optional(), // Make telephone optional
      velPhoneCode: z.string().optional(), // Make velPhoneCode optional
      telArea: z.string(),
      promotionCode: z.string().refine(validateAgentCode, {
        message: t('register.agentCode.errorMessage'),
      }),
    })
    .refine(
      (data) => {
        return data.password === data.confirmPassword
      },
      {
        message: t('register.password.notMatch'),
        path: ['confirmPassword'],
      }
    )
    .refine(
      (data) => {
        // Only validate telephone if it's provided
        if (data.telephone && data.telephone.trim().length > 0) {
          return (
            validateViPhone(data.telephone) &&
            validatePhoneCode(data.velPhoneCode || '')
          )
        }
        // No validation needed if telephone is empty
        return true
      },
      {
        message: t('phone.errorMessages'),
        path: ['telephone'],
      }
    )
    .refine(
      (data) => {
        // If telephone has a value, velPhoneCode must also have a value
        return (
          !data.telephone ||
          data.telephone.trim() === '' ||
          (data.telephone && data.velPhoneCode)
        )
      },
      {
        message: t('global.code.validate'),
        path: ['velPhoneCode'],
      }
    )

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

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      userName: '',
      password: '',
      confirmPassword: '',
      telephone: '',
      velPhoneCode: '',
      telArea: '+84',
      promotionCode: '', // 手动填写的代理code
    },
  })

  const passwordWatch = form.watch('password')
  const confirmPasswordWatch = form.watch('confirmPassword')

  useEffect(() => {
    if (confirmPasswordWatch && confirmPasswordWatch !== passwordWatch) {
      form.setError('confirmPassword', {
        type: 'manual',
        message: t('register.password.notMatch'),
      })
    } else {
      form.clearErrors('confirmPassword')
    }
  }, [passwordWatch, confirmPasswordWatch])

  const agentCodeInputPlaceholder = useMemo(() => {
    return localStorage.getItem('vipCode') || t('register.agentCode')
  }, [t])

  const handle = (captcha: any) => {
    captcha
      .onReady(function () {
        captcha.showCaptcha()
      })
      .onSuccess(async function () {
        const result = captcha.getValidate()
        const validate = {
          captchaOutput: result.captcha_output,
          genTime: result.gen_time,
          lotNumber: result.lot_number,
          passToken: result.pass_token,
        }
        // if (onClick) {
        //   onClick(validate)
        // }
        getOTP(validate, () => {
          onSubmit(form.getValues())
        })

        captcha.reset()
        captcha.destroy()
      })
      .onClose(function () {
        captcha.reset()
        captcha.destroy()
      })
  }

  const onHandleRegister = (values: z.infer<typeof formSchema>) => {
    // 如果电话号码为空或者是''，验证验证码
    if (!values.telephone || values.telephone.length <= 0) {
      // 走无电话号码注册的流程，走极验流程

      window.initGeetest4(
        {
          captchaId: '85e35043dfd3fbb89478db2a39b1d90f',
          product: 'bind',
          language: 'vie',
        },
        handle
      )
    } else {
      onSubmit(values)
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    // 注册提交埋点事件
    recordEvent.record('registerSubmit')

    // 获取注册邀请码 inviterCode=XXXXXX
    const params = new URLSearchParams(window.location.search)
    const inviterCode = params.get('inviterCode')
    const registerRequestData: IRegSubmitRequest = {
      ...values,
      accessToken: accessToken.current,
      telephone: formatPhoneNumber(values.telephone),
      velPhoneCode: values.velPhoneCode || '',
      userName: values.userName.trim(),
    }
    if (inviterCode) {
      registerRequestData.inviterCode = inviterCode
    }
    // 注册携带代理code
    const agentCode = localStorage.getItem('vipCode')
    if (agentCode && agentCode.length > 0) {
      registerRequestData.agent = agentCode
    }
    mutate(registerRequestData, {
      onSuccess: () => {
        const { userName, password } = form.getValues()
        auth.loginMutation.mutate(
          {
            isPhoneLogin: false,
            data: {
              userName,
              password,
            },
          },
          {
            onSuccess: () => {
              toast.dismiss()
              router.push('/?firstRegistration=true')
              toast.success(t('register.success'))
              // 注册成功埋点事件
              recordEvent.record('registerSuccess')
            },
          }
        )
      },
    })
  }

  const getOTP = (validate: any, next?: () => void) => {
    const { telephone, telArea, userName } = form.getValues()
    vaildMutate(
      {
        ...validate,
        telephone: formatPhoneNumber(telephone),
        telArea,
        userName: userName.trim(),
      },
      {
        onSuccess: ({ data }) => {
          // 立即执行 setAccessToken
          accessToken.current = data
          if (!!next) {
            next()
            return
          }
          if (data) {
            getRegCode(data, {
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

  const handleFiledFocus = (fieldName: string) => {
    setLastModifiedField(fieldName)
  }

  return (
    <div className="register-layout">
      <div className="content">
        <Image
          src="/Register/cover.jpg"
          width={676}
          height={700}
          alt=""
          priority
          className="left"
        />
        <div className="right">
          <div className="title">
            <span>{t('login.form.welcome')}</span>
            <span>{t('login.form.guest')}</span>
          </div>
          <div className="from-wrapper">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onHandleRegister)}
                className="space-y-8"
              >
                <p>{t('login.username.title')}</p>
                <FormField
                  control={form.control}
                  name="userName"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          autoComplete="off"
                          maxLength={16}
                          placeholder={t('placeholder.username')}
                          className={
                            form.getFieldState('userName').error
                              ? 'focus-within:border-rose-600 border-rose-600'
                              : ''
                          }
                          {...field}
                        />
                      </FormControl>
                      {!form.formState.errors.userName && (
                        <FormDescription>
                          {t('login.username.rule')}
                        </FormDescription>
                      )}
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
                          maxLength={20}
                          className={
                            form.getFieldState('password').error
                              ? 'focus-within:border-rose-600 border-rose-600'
                              : ''
                          }
                          placeholder={t('placeholder.password')}
                          type="password"
                          {...field}
                          onFocus={() => handleFiledFocus('password')}
                        />
                      </FormControl>
                      {!form.formState.errors.password && (
                        <FormDescription>
                          {t('reset.password.rule')}
                        </FormDescription>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          autoComplete="off"
                          maxLength={20}
                          className={
                            form.getFieldState('confirmPassword').error
                              ? 'focus-within:border-rose-600 border-rose-600'
                              : ''
                          }
                          placeholder={t('placeholder.password.check')}
                          type="password"
                          {...field}
                          onFocus={() => handleFiledFocus('confirmPassword')}
                        />
                      </FormControl>
                      {!form.formState.errors.confirmPassword && (
                        <FormDescription>
                          {t('reset.password.rule')}
                        </FormDescription>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="promotionCode"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          autoComplete="off"
                          maxLength={10}
                          placeholder={agentCodeInputPlaceholder}
                          className={
                            form.getFieldState('promotionCode').error
                              ? 'focus-within:border-rose-600 border-rose-600'
                              : ''
                          }
                          {...field}
                        />
                      </FormControl>
                      {!form.formState.errors.promotionCode && (
                        <FormDescription>
                          {t('register.agentCode.placeholder')}
                        </FormDescription>
                      )}
                      <FormMessage />
                    </FormItem>
                  )}
                />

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
                              type="button"
                              onClick={getOTP}
                              disabled={
                                !validateViPhone(
                                  form.getValues('telephone') || ''
                                )
                              }
                              isCountdown={isCountdown}
                              countdown={countdown}
                            />
                          }
                          placeholder="000000000"
                          {...field}
                        />
                      </FormControl>
                      {!form.formState.errors.telephone && (
                        <FormDescription>
                          {t('register.telephone.optional')}
                        </FormDescription>
                      )}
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
                <div className="otp-tip">
                  <img src="/Register/tips.svg" alt="" />
                  <span>
                    Nếu bạn không nhận được mã xác minh, vui lòng liên hệ với
                    dịch vụ khách hàng
                  </span>
                </div>
                <div className="from-footer">
                  <Button
                    disabled={!form.formState.isValid}
                    className="submit"
                    type="submit"
                  >
                    {t('register.register')}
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
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
