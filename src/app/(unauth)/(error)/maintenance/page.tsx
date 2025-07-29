'use client'

import React, { useEffect, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import styles from './styles.module.scss'
import classNames from 'classnames'
import { useLocale } from '@/hp/component/Locale'
import usePlatformMaintain from '@/hp/querys/app'
import dayjs from 'dayjs'
import { useAuthenticate } from '@/hp/component/Authenticate'
import toast from 'react-hot-toast'

function MaintenancePage() {
  const t = useLocale()
  const router = useRouter()

  const { data, isFetched } = usePlatformMaintain()

  const { user } = useAuthenticate()

  const time = useMemo(() => {
    return dayjs(data?.endTime).format('YYYY.MM.DD, hh:mm A')
  }, [data?.endTime])

  const handleChatwoot = () => {
    if (window && window.$chatwoot) {
      if (user) {
        window.$chatwoot.setUser(`${user.id}`, { name: user.userName })
      }
      window.$chatwoot.toggle('open')
    } else {
      toast.error('Chatwoot is not available')
    }
  }

  useEffect(() => {
    const navList = document.querySelector('.header')
    navList?.setAttribute('style', 'pointer-events: auto')
    if (data?.status) {
      navList?.setAttribute('style', 'pointer-events: none')
    }
    return () => {
      navList?.setAttribute('style', 'pointer-events: auto')
    }
  }, [data])

  if (!isFetched) {
    return
  }
  return (
    <div className={styles['content']}>
      <img
        className={styles['error-image']}
        src="/assets/error-page/maintenance.svg"
        alt=""
      />
      <div className={styles['error-desc']}>
        {data?.status ? (
          <>
            <div className={styles['error-title']}>
              {t('errorPage.maintenance')}
            </div>
            <div className={styles['error-time']}>{time}</div>
            <div className={styles['error-tips']}>
              <div
                className={styles['tip-text']}
                dangerouslySetInnerHTML={{
                  __html: t('errorPage.maintenance.tips'),
                }}
              ></div>
              <div className={styles['img-box']} onClick={handleChatwoot}>
                <img src="/assets/error-page/customer_service_red.svg" />
              </div>
            </div>
          </>
        ) : (
          <div className={styles['empty']}>
            {t('errorPage.maintenance.hasEnded')}
          </div>
        )}
      </div>
      {!data?.status && (
        <button
          className={classNames('van-button', styles['commonBtn'])}
          onClick={() => router.replace('/')}
        >
          {t('errorPage.maintenance.backHome')}
        </button>
      )}
    </div>
  )
}

export default MaintenancePage
