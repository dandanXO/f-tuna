'use client'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form'
import styles from './styles/general.module.scss'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Switch } from '@/components/ui/switch'
import { useSetWithdrawVal } from '@/hp/querys/user'
import {
  Authentication,
  ILoginResponse,
  useAuthenticate,
} from '@/hp/component/Authenticate'
import OPTDialog from '@/components/OPTDialog'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import { useLocale } from '@/hp/component/Locale'
import MobileValid from '@/app/(auth)/profile/compontents/MobileValid'
const formSchema = z.object({})

export default function General() {
  const { mutate: updateWithdrawVal } = useSetWithdrawVal()
  const [open, setOpen] = React.useState(false)
  const [mobileVisible, setMobileVisible] = useState(false)
  const [withdrawVal, setWithdrawVal] = React.useState(3)
  const userAuth = useAuthenticate()
  useEffect(() => {
    userAuth.refetch()
  }, [])
  const openDialog = (close: boolean) => {
    setOpen(close)
  }
  const onChange = (user: ILoginResponse, withdrawVal: number) => {
    if (!userAuth.user?.telephone || userAuth.user.telephone === '') {
      setMobileVisible(true)
    } else {
      openDialog(true)
      setWithdrawVal(withdrawVal)
    }
  }
  const userData = localCache.getCache('user') || {}
  const submit = (code?: string) => {
    return new Promise<void>((resolve, reject) => {
      // 保存开关状态
      if (code) {
        let withdrawVal = userData.userInfo.withdrawVal ? 0 : 1
        userData.userInfo.withdrawVal = withdrawVal
        setWithdrawVal(withdrawVal)
        updateWithdrawVal(
          {
            withdrawVal: withdrawVal,
            code,
          },
          {
            onSuccess: ({ data }) => {
              openDialog(false)

              localCache.setCache('user', {
                userInfo: userData.userInfo,
              })
              resolve()
            },
            onError: () => {
              reject()
            },
          }
        )
      }
    })
  }
  const t = useLocale()
  return (
    <div className={styles['general']}>
      <Form {...useForm<z.infer<typeof formSchema>>({})}>
        <form className="space-y-6">
          <FormField
            name="userName1"
            render={() => (
              <FormField
                name="marketing_emails"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                    <div className="space-y-0.5">
                      <FormLabel className="text-base">
                        {t('profile.user.verify')}
                      </FormLabel>
                    </div>
                    <FormControl>
                      <Switch
                        checked={!userData.userInfo?.withdrawVal}
                        onCheckedChange={() =>
                          onChange(
                            userData.userInfo,
                            userData.userInfo?.withdrawVal
                          )
                        }
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            )}
          />
        </form>
      </Form>
      <OPTDialog
        open={open}
        onOpenChange={openDialog}
        type="withdrawValEnabled"
        fetchMethod={submit}
      />
      {mobileVisible && (
        <MobileValid
          open={mobileVisible}
          onOpenChange={(open) => {
            setMobileVisible(open)
            if (!open) {
              userAuth.refetch()
            }
          }}
        />
      )}
    </div>
  )
}
