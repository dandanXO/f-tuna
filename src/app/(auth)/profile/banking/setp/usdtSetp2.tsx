'use client'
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
import Image from 'next/image'
import React, { Fragment, useContext } from 'react'
import { VisibleContext } from '../page'
import { ArrowLeft } from 'lucide-react'

const UsdtSetp2 = () => {
  const t = useLocale()
  const { visible, setVisible, setp, setSetp, formData, bankItemData } =
    useContext(VisibleContext)

  const form = useForm({
    defaultValues: {
      protocol: formData.protocol,
      address: formData.address,
      nickName: formData.nickName,
    },
  })
  function onSubmit() {
    setSetp(3)
  }
  return (
    <Fragment>
      <div className="title">
        <span className="step">
          <span className="l">{t('profile.payment.transaction.step2')}</span>
          <span className="r">
            {t('profile.payment.transaciton.confirmation')}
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
                <FormControl>
                  <Input autoComplete="off" disabled={true} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input autoComplete="off" disabled={true} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          />
          <FormField
            control={form.control}
            name="nickName"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input autoComplete="off" disabled={true} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="from-footer">
            <Button className="callback" onClick={() => setSetp(1)}>
              <ArrowLeft size={16} strokeWidth={4} />
              {t('profile.payment.transaciton.back')}
            </Button>
            <Button disabled={false} className="submit" type="submit">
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

export default UsdtSetp2
