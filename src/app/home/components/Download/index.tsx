'use client'
import React from 'react'
import styles from './styles/page.module.scss'
import { useLocale } from '@/hp/component/Locale'
import { useAuthenticate } from '@/hp/component/Authenticate'
import { getH5BaseDomain } from '@/utils/common'
import { VipCodeIndentifier } from '@/utils/constant'
import QRCodeComponent from './QRCodeComponent'
import Image from 'next/image'
import toast from 'react-hot-toast'
import { localCache } from '@fenix/sdk/dist/utils/cache'

export default function Help() {
  const { user } = useAuthenticate()
  const t = useLocale()
  // const getLink = () => {
  //   const vipCode = localStorage.getItem('vipCode')
  //   if (vipCode && vipCode.length > 0) {
  //     return `${downHost}/${vipCode}`
  //   }
  //   return downHost
  // }

  const getDownloadLink = () => {
    let domain = getH5BaseDomain()
    let link = domain + '/download'
    let vipCode
    if (typeof Window !== 'undefined') {
      vipCode = localStorage.getItem(VipCodeIndentifier)
    }
    if (vipCode && vipCode.length > 0) {
      link = link + `/${vipCode}`
    }
    return link
  }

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

  const onClickAffiliate = () => {
    // const url = localCache.getCache('endpoint')
    //   ? `https://affiliate.${localCache.getCache('endpoint')}`
    //   : 'https://affiliate.ab77.com/'
    const url = 'https://affiliate.ab77.com/'
    window.open(url, '_blank')
    // window.open('https://ab77aff.com/', '_blank')
  }

  return (
    <div className={styles['warp']}>
      <div
        className={styles['download-home']}
        // onClick={() => window.open(getLink(), '_blank')}
      >
        <div className={styles['qrcode-warp']}>
          <div className={styles['qrcode']}>
            <QRCodeComponent url={getDownloadLink() || ''} />
          </div>
        </div>
        <div className={styles['download-img']}>
          <Image
            src="/assets/home/download.svg"
            width="18"
            height="16"
            alt={'icon'}
          />
        </div>
        <div className={styles['download-title']}>{t('home.down.text')}</div>
      </div>
      <div className={styles['download-home']} onClick={onClickAffiliate}>
        <div className={styles['download-img']}>
          <Image
            src="/assets/home/link.svg"
            width="18"
            height="16"
            alt={'icon'}
          />
        </div>
        <div className={styles['download-title']}>
          {t('home.down.affiliate')}
        </div>
      </div>
      <div className={styles['download-home']} onClick={() => handleChatwoot()}>
        <div className={styles['download-img']}>
          <Image
            src="/assets/home/support.svg"
            width="18"
            height="16"
            alt={'icon'}
          />
        </div>
        <div className={styles['download-title']}>{t('home.down.contact')}</div>
      </div>
    </div>
  )
}
