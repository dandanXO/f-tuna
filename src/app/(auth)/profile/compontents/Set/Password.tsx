'use client'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import styles from './styles/general.module.scss'
import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Input } from '@/components/baseInput'
import { validatePassword } from '@/utils/validate'
import { zodResolver } from '@hookform/resolvers/zod'
import { DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useLogout, useResetPassword } from '@/hp/querys/user'
import toast from 'react-hot-toast'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'

export default function Password() {
  const { mutate: resetPassword } = useResetPassword()
  const { mutate: logout } = useLogout()
  const t = useLocale()
  const formSchema = z.object({
    password: z.string().refine(validatePassword, {
      message: t('profile.modify.passwordHint'),
    }),
    newPassword: z.string().refine(validatePassword, {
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
      newPassword: '',
      rePassword: '',
    },
  })

  const router = useRouter()
  function onSubmitReset() {
    const { newPassword, rePassword, password } = form.getValues()
    if (newPassword === rePassword) {
      resetPassword(
        {
          newPwd: newPassword,
          oldPwd: password,
        },
        {
          onSuccess: ({ data }) => {
            logout(
              { newPwd: '', oldPwd: '' },
              {
                onSuccess: (res) => {
                  toast.success(t('profile.funding.success'))
                  localCache.deleteCache('user')
                  router.push('/login')
                },
              }
            )
          },
        }
      )
    }
  }

  const isSubmit = () => {
    const { password, newPassword, rePassword } = form.getValues()
    if (password && newPassword && rePassword) {
      return false
    }
    return true
  }

  return (
    <div className={styles['general']}>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmitReset)} className="space-y-8">
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('settings.home.oldPassword')}</FormLabel>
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
                    placeholder={t('settings.home.oldPassword')}
                    {...field}
                  />
                </FormControl>
                {!form.formState.errors.password && (
                  <FormDescription className="password-tips">
                    {t('profile.modify.passwordHint')}
                  </FormDescription>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('profile.modify.setPassword')}</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    type="password"
                    maxLength={20}
                    className={
                      form.formState.errors.newPassword
                        ? t('profile.modify.passwordHint')
                        : ''
                    }
                    placeholder={t('profile.modify.setPassword')}
                    {...field}
                  />
                </FormControl>
                {!form.formState.errors.newPassword && (
                  <FormDescription className="password-tips">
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
                <FormLabel>{t('profile.modify.comfirmPassword')}</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="off"
                    type="password"
                    maxLength={20}
                    className={
                      form.formState.errors.rePassword
                        ? t('profile.modify.passwordHint')
                        : ''
                    }
                    placeholder={t('profile.modify.comfirmPassword')}
                    {...field}
                  />
                </FormControl>
                {form.getValues('rePassword') &&
                  form.getValues('newPassword') !==
                    form.getValues('rePassword') && (
                    <FormDescription className={styles['diff-password-tips']}>
                      {t('profile.modify.passwordDifferent')}
                    </FormDescription>
                  )}
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter className={styles['from-footer']}>
            <Button
              disabled={isSubmit()}
              className="submit"
              type="submit"
              onClick={() => onSubmitReset()}
            >
              {t('profile.modify.comfirm')}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </div>
  )
}
