'use client'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/baseInput'
import { useLocale } from '@/hp/component/Locale'
import React, { Fragment, useContext, useEffect, useState } from 'react'
import { VisibleContext } from '../page'
import { ArrowLeft, Check } from 'lucide-react'
import OTPButton from '@/components/OPTButton'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useGetCommonSmsCode } from '@/hp/querys/user'
import toast from 'react-hot-toast'
import {
  useAddBankCardMutation,
  useAddCryptoAddressMutation,
  useBindedUsdtListQuery,
  useGetPaymentInfosConfig,
} from '@/hp/querys/addBank'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'

const Setp3 = () => {
  const t = useLocale()
  const searchParams = useSearchParams()
  const activeTab = searchParams?.get('activeTab') || 'Fait'

  const { visible, setVisible, setp, setSetp, formData, bankItemData } =
    useContext(VisibleContext)
  const [isCountdown, setIsCountdown] = useState(false)
  //剩余秒数
  const [countdown, setCountdown] = useState(60)

  const { mutate: vaildMutate } = useGetCommonSmsCode() //获取验证码

  const { mutate: addBankMutate } = useAddBankCardMutation() // 添加银行卡

  const { data: dataInfo, refetch } = useGetPaymentInfosConfig() // 获取已经绑定的银行卡

  const { mutate: addUsdtMutate } = useAddCryptoAddressMutation() // 添加USDT

  const { refetch: usdtRetch } = useBindedUsdtListQuery({}) // 获取已经绑定的USDT地址

  const { user, refetch: refetchUser } = useAuthenticate()

  const bankInfoList = dataInfo?.data || []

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

  const formSchema = z.object({
    code: z.string(),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      code: '',
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (activeTab === 'Cryptocurrency') {
      const params = { ...values, ...formData }
      addUsdtMutate(
        {
          ...params,
        },
        {
          onSuccess: (data) => {
            usdtRetch()
            setVisible(false)
            toast(
              <div className="toast-content">
                <Image
                  width={63}
                  height={63}
                  alt="icon"
                  src="/addbank/addbank-icon.svg"
                />
                <p>{t('profile.payment.crypto.comfirm.notAddCard.success')}</p>
              </div>,
              {
                id: 'clipboard',
                duration: 2000,
                style: {
                  width: '320px',
                  height: '172px',
                  borderRadius: '24px',
                  background: '#fff',
                  top: '50%',
                  marginTop: 'calc(50vh - 100px)',
                },
              }
            )
          },
        }
      )
    } else {
      const params =
        bankInfoList.length > 0
          ? {
              ...values,
              ...formData,
              name: bankInfoList[0].name?.replaceAll('*', ''),
            }
          : { ...values, ...formData }
      addBankMutate(
        {
          ...params,
        },
        {
          onSuccess: (data) => {
            refetch()
            refetchUser()
            setVisible(false)
            toast(
              <div className="toast-content">
                <Image
                  width={63}
                  height={63}
                  alt="icon"
                  src="/addbank/addbank-icon.svg"
                />
                <p>{t('profile.payment.addCards.success')}</p>
              </div>,
              {
                id: 'clipboard',
                duration: 2000,
                style: {
                  width: '320px',
                  height: '172px',
                  borderRadius: '24px',
                  background: '#fff',
                  top: '50%',
                  marginTop: 'calc(50vh - 100px)',
                },
              }
            )
          },
        }
      )
    }
  }

  const getOTP = (validate: any) => {
    const params = {
      ...validate,
      validateType:
        activeTab === 'Cryptocurrency' ? 'bindUSDT' : 'bindBankCard',
    }
    vaildMutate(
      {
        ...params,
      },
      {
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
      }
    )
  }
  return (
    <Fragment>
      <div className="title">
        <span className="step">
          <span className="l">{t('profile.payment.transaction.step3')}</span>
          <span className="r">
            {t('profile.payment.transaciton.OTPverification')}
          </span>
        </span>
      </div>
      <div className="warning-hint">
        {t('profile.payment.transaciton.OTPwarning', {
          phone: user?.telephone || '',
        })}
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-3 from-container"
        >
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder="OTP"
                    {...field}
                    rightLabel={
                      <OTPButton
                        type="button"
                        onClick={getOTP}
                        isCountdown={isCountdown}
                        countdown={countdown}
                      />
                    }
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="from-footer">
            <Button className="callback" onClick={() => setSetp(2)}>
              <ArrowLeft size={16} strokeWidth={4} />
              {t('profile.payment.transaciton.back')}
            </Button>
            <Button
              // disabled={!form.getValues('code')}
              className="submit"
              type="submit"
            >
              {t('profile.payment.transaciton.proceed')}
              <Check size={16} strokeWidth={4} />
            </Button>
          </div>
        </form>
      </Form>
    </Fragment>
  )
}

export default Setp3
