'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/baseInput'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { validateAccount, validatePassword } from '@/utils/validate'
import { AlertCircle } from 'lucide-react'
import Forgotten from '@/app/(unauth)/login/forgotten'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import toast from 'react-hot-toast'
import { useNoticePopup } from '@/app/_initApp/NoticePopup'

const Username = () => {
  const auth = useAuthenticate()
  const router = useRouter()
  const t = useLocale()
  const formSchema = z.object({
    userName: z.string().refine(validateAccount, {
      message: t('login.username.rule'),
    }),
    password: z.string().refine(validatePassword, {
      message: t('reset.password.rule'),
    }),
  })
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
    defaultValues: {
      userName: '',
      password: '',
    },
  })

  const { getUserNoticePopup } = useNoticePopup()

  function onSubmit(values: z.infer<typeof formSchema>) {
    auth.loginMutation.mutate(
      {
        isPhoneLogin: false,
        data: values,
      },
      {
        onSuccess: (data) => {
          // 登录后获取用户消息强弹窗数据
          getUserNoticePopup()
          toast.dismiss()
          toast.success(t('login.loginSuccessToast'))
          router.push('/')
        },
      }
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                <FormDescription>{t('login.username.rule')}</FormDescription>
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
                  type="password"
                  autoComplete="off"
                  maxLength={20}
                  className={
                    form.getFieldState('password').error
                      ? 'focus-within:border-rose-600 border-rose-600'
                      : ''
                  }
                  placeholder={t('placeholder.password')}
                  {...field}
                />
              </FormControl>
              {!form.formState.errors.password && (
                <FormDescription>{t('reset.password.rule')}</FormDescription>
              )}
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

export default Username
