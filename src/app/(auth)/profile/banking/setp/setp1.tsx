'use client'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/baseInput'
import { useLocale } from '@/hp/component/Locale'
import { zodResolver } from '@hookform/resolvers/zod'
import Image from 'next/image'
import React, { Fragment, useContext } from 'react'
import { z } from 'zod'
import {
  useGetPaymentInfosConfig,
  useGetPlatformBankInfosConfig,
} from '@/hp/querys/addBank'
import { domainFilter } from '@/utils/common'
import { VisibleContext } from '../page'

const Setp1 = () => {
  const t = useLocale()

  const { data } = useGetPlatformBankInfosConfig() // 获取支持的银行卡列表

  const { data: dataInfo } = useGetPaymentInfosConfig() // 获取已经绑定的银行卡

  const bankInfoList = dataInfo?.data || []

  const bankList = data?.data?.records || []
  const {
    visible,
    setVisible,
    setp,
    setSetp,
    setFormData,
    bankItemData,
    setBankItemData,
    formData,
  } = useContext(VisibleContext)

  // 正则匹配用户名,只能支持:越南语、英语、空格、英文句号、
  const checkName = (val: any) => {
    if (!val) {
      return false
    }
    // 修改正则表达式，只允许字母和空格
    return /^[A-Za-z\u00C0-\u1EF9\s]*$/.test(val)
  }
  const checkNumber = (val: any) => {
    if (!bankItemData) {
      return false
    }
    return (
      val.length > bankItemData?.min &&
      val.length < bankItemData?.max &&
      !/[^0-9]/.test(val)
    )
  }

  const formSchema = z.object({
    ...(bankInfoList.length === 0 && {
      name: z.string().refine(checkName, {
        message: t('wallet.deposit.nameValidateReg'),
      }),
    }),
    bankName: z.string().refine((value) => value !== '', {
      message: t('profile.payment.pickCards'),
    }),
    cardNo: z.string().refine(checkNumber, {
      message: t('wallet.deposit.numberValidateReg'),
    }),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      name:
        bankInfoList.length > 0 ? bankInfoList[0].name : formData.name || '',
      bankName: formData.bankName || '',
      cardNo: formData.cardNo || '',
    },
  })
  function onSubmit(values: z.infer<typeof formSchema>) {
    setFormData({ ...values, bankId: bankItemData?.bankId || '' })
    setSetp(2)
  }

  return (
    <Fragment>
      <div className="title">
        <span className="step">
          <span className="l">{t('profile.payment.transaction.step1')}</span>
          <span className="r">
            {t('profile.payment.transaction.accountDetail')}
          </span>
        </span>
      </div>
      <div className="warning">{t('profile.payment.transaciton.warning')}</div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-3 from-container"
        >
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  {bankInfoList.length <= 0 ? (
                    <Input
                      autoComplete="off"
                      placeholder={t('profile.payment.placeholder.signature')}
                      {...field}
                    />
                  ) : (
                    <div className="p-2">
                      {`${t('settings.home.hello')} : ${bankInfoList?.[0]?.name}`}
                    </div>
                  )}
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bankName"
            render={({ field }) => (
              <FormItem>
                <Select
                  onValueChange={(value) => {
                    setBankItemData(
                      bankList.filter((item: any) => item.bankName === value)[0]
                    )
                    return field.onChange(value)
                  }}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger
                      style={{
                        color: form.getValues('bankName')
                          ? '#000000'
                          : 'rgba(0, 0, 0,0.6)',
                      }}
                    >
                      <SelectValue
                        placeholder={t('profile.payment.pickCards')}
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="z-[99999]">
                    {bankList.map((item: any, index: number) => {
                      return (
                        <SelectItem key={index} value={item.bankName}>
                          <div className="flex items-center gap-x-3">
                            <Image
                              width={25}
                              height={25}
                              src={domainFilter(item.bankLogo)}
                              alt="icon"
                              unoptimized
                            />
                            {item.bankName}
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="cardNo"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder={t('profile.payment.placeholder.cardNumber')}
                    disabled={!form.getValues('bankName')}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="from-footer">
            <Button
              disabled={!form.formState.isValid}
              className="submit"
              type="submit"
            >
              {t('profile.payment.transaciton.proceed')}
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
    </Fragment>
  )
}

export default Setp1
