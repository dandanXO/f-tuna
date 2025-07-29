'use client'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import styles from './styles/general.module.scss'
import './styles/submit.scss'
import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Authentication } from '@/hp/component/Authenticate'
import dayjs from 'dayjs'
import { Calendar as CalendarIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
// @ts-ignore
import DatePicker from 'react-datepicker'

import 'react-datepicker/dist/react-datepicker.css'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useUpdateUserBirthday } from '@/hp/querys/user'
import { useLocale } from '@/hp/component/Locale'
import { localCache } from '@fenix/sdk/dist/utils/cache'
const formSchema = z.object({})

// 生日格式化
const formatDate = (inputDate: string | number | undefined = '') => {
  let str = String(inputDate)
  if (str.length !== 8) {
    // 输入的日期字符串长度不正确
    return 'Invalid Date'
  }
  const year = str.substring(0, 4)
  const month = str.substring(4, 6)
  const day = str.substring(6, 8)

  return `${year}-${month}-${day}`
}

// 计算最小日期，限制为 18 岁之前
const minDate = new Date()
const maxDate = new Date()
maxDate.setFullYear(minDate.getFullYear() - 18)
minDate.setFullYear(1940)
const year = maxDate.getFullYear() // 获取当前年份
const month = maxDate.getMonth() + 1 // 获取当前月份（注意月份从 0 开始，所以要加 1）
const day = maxDate.getDate() // 获取当前是几号
export default function General() {
  const { mutate: updateUserBirthday } = useUpdateUserBirthday()
  const [birthday, setBirthday] = React.useState(
    new Date(year + '-' + month + '-' + day)
  )
  const t = useLocale()
  const userData = localCache.getCache('user') || {}
  const setBitrhday = (e: any) => {
    setBirthday(new Date(e))
  }
  const setDate = () => {
    const dstr = dayjs(birthday).format('YYYYMMDD')
    if (dstr.length === 8) {
      updateUserBirthday(
        {
          birthday: Number(dstr),
        },
        {
          onSuccess: ({ data }) => {
            userData.userInfo.birthday = dstr
            localCache.setCache('user', {
              userInfo: userData.userInfo,
            })
            // console.log('data:', data)
          },
        }
      )
    }
  }
  return (
    <div className={styles['general']}>
      <Form {...useForm<z.infer<typeof formSchema>>({})}>
        <form className="space-y-6">
          <FormField
            name="userName"
            render={() => (
              <FormItem>
                <FormLabel>{t('settings.home.username')}</FormLabel>
                <FormControl>
                  <div className={styles['general-input']}>
                    <Authentication
                      deny={() => <div>&nbsp;</div>}
                      allow={({ user }) => (
                        <div className={styles['general-text']}>
                          {user.userName}
                        </div>
                      )}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name="telephone"
            render={() => (
              <FormItem>
                <FormLabel>{t('settings.home.phoneNumber')}</FormLabel>
                <FormControl>
                  <div className={styles['general-input']}>
                    <Authentication
                      deny={() => <div>&nbsp;</div>}
                      allow={({ user }) => (
                        <div className={styles['general-text']}>
                          {user.telephone}
                        </div>
                      )}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name="createTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('settings.home.registerDate')}</FormLabel>
                <FormControl>
                  <div className={styles['general-input']}>
                    <Authentication
                      deny={() => <div>&nbsp;</div>}
                      allow={({ user }) => (
                        <div className={styles['general-text']}>
                          {dayjs(user.createTime).format('YYYY-MM-DD HH:mm')}
                        </div>
                      )}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name="birthday"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('settings.home.birthday')}</FormLabel>
                <FormControl>
                  <div className={styles['general-input']}>
                    <div
                      className={
                        styles[
                          userData?.userInfo?.birthday
                            ? 'general-text'
                            : 'general-text-birthday'
                        ]
                      }
                    >
                      {userData?.userInfo?.birthday ? (
                        formatDate(userData.userInfo.birthday)
                      ) : (
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={'outline'}
                                className={cn(
                                  'w-[488px] pl-3 text-left font-normal text-muted-foreground'
                                )}
                              >
                                {''}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                              </Button>
                            </FormControl>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <DatePicker
                              selected={birthday}
                              onChange={setBitrhday}
                              minDate={minDate}
                              maxDate={maxDate}
                              dateFormat="yyyy-MM-dd"
                              peekNextMonth
                              showMonthDropdown
                              showYearDropdown
                              dropdownMode="select"
                            />
                            <div
                              className="data-birthday-submit"
                              onClick={() => setDate()}
                            >
                              {t('global.confirm')}
                            </div>
                          </PopoverContent>
                        </Popover>
                      )}
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </form>
      </Form>
    </div>
  )
}
