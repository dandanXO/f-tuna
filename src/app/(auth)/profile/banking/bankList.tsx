'use client'
import BaseDialog from '@/components/BaseDialog/BaseDialog'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useLocale } from '@/hp/component/Locale'
import {
  useBindedUsdtListQuery,
  useDeleteBankCardMutation,
  useDeleteCryptoAddressMutation,
  useGetPaymentInfosConfig,
} from '@/hp/querys/addBank'
import { useGetCommonSmsCode } from '@/hp/querys/user'
import { domainFilter } from '@/utils/common'
import { Check, X } from 'lucide-react'
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/baseInput'
import OTPButton from '@/components/OPTButton'
import { Button } from '@/components/ui/button'
import { useSearchParams } from 'next/navigation'

const BankList = () => {
  const t = useLocale()
  const searchParams = useSearchParams()
  const activeTab = searchParams?.get('activeTab') || 'Fiat'
  const { data, refetch } = useGetPaymentInfosConfig() // 获取已经绑定的银行卡
  const { data: usdtData, refetch: usdtRefetch } = useBindedUsdtListQuery({}) // 获取已经绑定的虚拟币地址

  const { mutate } = useDeleteBankCardMutation()
  const { mutate: usdtMutate } = useDeleteCryptoAddressMutation()

  const [isCountdown, setIsCountdown] = useState(false)
  //剩余秒数
  const [countdown, setCountdown] = useState(60)

  const { mutate: vaildMutate } = useGetCommonSmsCode() //获取验证码

  const [visible, setVisible] = React.useState(false)

  const [currentItem, setCurrentItem] = useState<any>({})

  const { user } = useAuthenticate()

  const bankList = activeTab === 'Fiat' ? data?.data : usdtData?.data || []

  const formSchema = z.object({
    code: z.string().max(4),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      code: '',
    },
  })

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

  const getOTP = (validate: any) => {
    const params = {
      ...validate,
      validateType:
        activeTab === 'Cryptocurrency' ? 'deleteUSDT' : 'deleteBankCard',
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

  function onSubmit(values: z.infer<typeof formSchema>) {
    const isCrypto = activeTab === 'Cryptocurrency'
    const mutation = isCrypto ? usdtMutate : mutate
    const payload = isCrypto
      ? { id: currentItem.id, code: values.code }
      : { cardId: currentItem.cardId, code: values.code }

    const onSuccess = () => {
      toast(
        <div className="toast-content">
          <Image
            width={63}
            height={63}
            alt="icon"
            src="/addbank/icon_delete.svg"
          />
          <p>
            {activeTab === 'Fiat'
              ? t('profile.payment.tips.deleteCard.success')
              : t('profile.payment.crypto.tips.deleteCard.success')}
          </p>
        </div>,
        {
          id: 'clipboard',
          duration: 2000,
          style: {
            width: '320px',
            height: '172px',
            borderRadius: '24px',
            background: '#fff',
            marginTop: 'calc(50vh - 100px)',
          },
        }
      )
      activeTab === 'Cryptocurrency' ? usdtRefetch() : refetch()
      setVisible(false)
    }

    mutation(payload, { onSuccess })
  }

  const deleteBank = (item: any) => {
    if (item) {
      setCurrentItem(item)
      setVisible(true)
    }
  }
  const openChart = () => {
    console.log('chart')
  }
  return (
    <>
      <div className="cardList">
        {bankList?.map((item: any, index: number) => (
          <div className="added-card" key={index}>
            <Image
              width={16}
              height={16}
              className="img"
              src={domainFilter(item.bankLogo || item.logo)}
              unoptimized
              alt="img"
            />
            {activeTab === 'Fiat' ? (
              <div className="number">{item.cardNo}</div>
            ) : (
              <div className="number">
                {item.protocol} ({item.nickName})<div>{item.address}</div>
              </div>
            )}
          </div>
        ))}
        <BaseDialog visible={visible}>
          <div className="deleteBankCodeCheck">
            <div className="header">
              <X
                className="closeIcon"
                onClick={() => {
                  setVisible(false)
                  setCurrentItem({})
                }}
              />
            </div>
            <div className="tips">{t('global.captchaPhone.tips')}</div>
            <div className="phone">{user?.telephone || ''}</div>
            <div className="service-tips" onClick={openChart}>
              {t('global.captchaPhone.service', {
                e: t('global.contactService'),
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
                  <Button
                    disabled={!form.getValues('code')}
                    className="submit"
                    type="submit"
                  >
                    {t('global.confirm')}
                    <Check size={16} strokeWidth={4} />
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </BaseDialog>
      </div>
      <div>
        <div
          v-show="store.paymentList.length"
          style={{ color: '#bb1313', fontSize: '12px', marginTop: '12px' }}
        >
          Để xóa thẻ ngân hàng hoặc thay đổi tên thật, vui lòng liên hệ bộ phận
          chăm sóc khách hàng trực tuyến
        </div>
      </div>
    </>
  )
}

export default BankList
