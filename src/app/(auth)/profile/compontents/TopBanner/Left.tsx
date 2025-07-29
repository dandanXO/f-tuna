'use client'
import Image from 'next/image'
import dayjs from 'dayjs'
import { amountFilter } from '@/utils/common'
import { useUserBalance } from '@/hp/querys/user'
import { useLocale } from '@/hp/component/Locale'
import { Authentication } from '@/hp/component/Authenticate'
import IMGButton from '@/app/(auth)/profile/compontents/ImgButton'
import { useAuthenticate } from '@/hp/component/Authenticate'
import Set from '../Set'
import styles from './styles.module.scss'

export default function Left() {
  const { user } = useAuthenticate()
  const { data, refetch, isFetching } = useUserBalance(Number(user?.id))
  const t = useLocale()
  return (
    <div className={styles['left-banner']}>
      <div className={styles['setting']}>
        <div className={styles['setting-icon']}>
          <Set />
        </div>
      </div>
      <div className={styles['wellcome']}>
        <div className={styles['user-name']}>
          {t('settings.home.hello')},
          <Authentication
            deny={() => <div>Please login</div>}
            allow={({ user }) => <div>{user.userName}</div>}
          />
        </div>
        <div className={styles['user-head']}>
          <Image fill alt="user" src="/assets/profile/user.svg" />
        </div>
      </div>
      <div className={styles['register-time']}>
        <Authentication
          deny={() => <div>Please login</div>}
          allow={({ user }) => (
            <div>
              {t('settings.home.register')}
              {user.createTime
                ? dayjs(user.createTime).format('DD-MM-YYYY')
                : ''}
            </div>
          )}
        />
      </div>
      <div className={styles['wallet']}>
        <div className={styles['wallet-title']}>
          {t('settings.home.balance')}
        </div>
        <div className={styles['wallet-input']}>
          <div className={styles['wallet-num']}>
            {data && amountFilter(data.balance)}
          </div>
          <div className={styles['wallet-icon']}>{data && data.coin}</div>
          <div className={styles['wallet-refresh']}>
            <button
              className={isFetching ? 'rotating' : ''}
              onClick={() => refetch()}
            >
              <Image
                src="/assets/profile/refresh.svg"
                alt="Refresh"
                width={12}
                height={12}
              />
            </button>
          </div>
        </div>
        <div className={styles['wallet-buts']}>
          <IMGButton
            imgSrc="/assets/profile/cash-in.svg"
            href="/wallet?tab=deposit"
            text={t('settings.home.cashIn')}
          />
          <IMGButton
            imgSrc="/assets/profile/cash-out.svg"
            href="/wallet?tab=withdraw"
            text={t('settings.home.cashOut')}
          />
        </div>
      </div>
    </div>
  )
}
