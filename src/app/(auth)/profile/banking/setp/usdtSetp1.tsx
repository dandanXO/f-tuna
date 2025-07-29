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
  useBindedUsdtListQuery,
  useUSDTProtocolsQuery,
} from '@/hp/querys/addBank'
import { VisibleContext } from '../page'

const UsdtSetp1 = () => {
  const t = useLocale()

  const { data } = useUSDTProtocolsQuery({}) // 获取支持的协议列表

  const { data: dataInfo } = useBindedUsdtListQuery({}) // 获取已经绑定的USDT地址

  const bankInfoList = dataInfo?.data || []

  const bankList: any = data?.data || []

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
    return /^[A-Za-z\u00C0-\u1EF9\s.*]*$/.test(val)
  }

  const formSchema = z.object({
    protocol: z.string().refine((value) => value !== '', {
      message: t('profile.payment.crypto.placeholder.protocol'),
    }),
    address: z.string().refine((value) => value !== '', {
      message: t('profile.payment.crypto.placeholder.cardNumber'),
    }),
    nickName: z.string().refine((value) => value !== '', {
      message: t('profile.payment.crypto.placeholder.alias'),
    }),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      protocol:
        bankInfoList.length > 0
          ? bankInfoList[0].protocol
          : formData.protocol || '',
      address: formData.address || '',
      nickName: formData.nickName || '',
    },
  })
  function onSubmit(values: z.infer<typeof formSchema>) {
    setFormData({ ...values })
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
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-3 from-container"
        >
          <FormField
            control={form.control}
            name="protocol"
            render={({ field }) => (
              <FormItem>
                <Select
                  onValueChange={(value) => {
                    setBankItemData(
                      bankList.filter((item: any) => item.protocol === value)[0]
                    )
                    return field.onChange(value)
                  }}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger
                      style={{
                        color: form.getValues('protocol')
                          ? '#000000'
                          : 'rgba(0, 0, 0,0.6)',
                      }}
                    >
                      <SelectValue
                        placeholder={t(
                          'profile.payment.crypto.placeholder.protocol'
                        )}
                      />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="z-[99999]">
                    {bankList.map((item: any, index: number) => {
                      return (
                        <SelectItem key={index} value={item.protocol}>
                          <div className="flex items-center gap-x-3">
                            {item.protocol}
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
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  {bankInfoList.length <= 0 ? (
                    <Input
                      autoComplete="off"
                      placeholder={t(
                        'profile.payment.crypto.placeholder.cardNumber'
                      )}
                      {...field}
                    />
                  ) : (
                    <div className="p-2">
                      {`${t('settings.home.hello')} : ${bankInfoList?.[0]?.address}`}
                    </div>
                  )}
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="nickName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    autoComplete="off"
                    placeholder={t('profile.payment.crypto.placeholder.alias')}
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

export default UsdtSetp1
