import React from 'react'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './style.module.scss'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
const goBack = () => {
  window.history.back()
}

// 使用示例：
// console.log(getHistoryWithoutUrl('https://example.com'));
const Breadcrumbs = () => {
  const pathnames = usePathname()
  const splitedPaths = pathnames.split('/').filter((x) => x)
  const t = useLocale()
  // 如果是一级页面，不展示面包屑
  //改版增加：游戏入口页也不展示
  if (
    (splitedPaths.length <= 1 &&
      splitedPaths[0] !== 'help' &&
      splitedPaths[0] !== 'about') ||
    (splitedPaths[0] === 'home' && splitedPaths[1] === 'gameSelector')
  ) {
    return null
  }
  return (
    <div className={styles['breadcrumbs']}>
      {(splitedPaths.length > 1 ||
        splitedPaths[0] === 'help' ||
        splitedPaths[0] === 'about') && (
        <>
          {splitedPaths[0] !== 'help' && splitedPaths[0] !== 'about' ? (
            <Link
              href={`/${splitedPaths.slice(0, splitedPaths.length - 1).join('/')}`}
              className={styles['back-link']}
            >
              <Image
                src="/assets/components/back.svg"
                alt={''}
                width={24}
                height={24}
              />
              {t('profile.payment.transaciton.back')}
            </Link>
          ) : (
            <div onClick={() => goBack()} className={styles['back-link']}>
              <Image
                src="/assets/components/back.svg"
                alt={''}
                width={24}
                height={24}
              />
              {t('profile.payment.transaciton.back')}
            </div>
          )}
          <span style={{ margin: '0 10px' }}>|</span>
        </>
      )}
      {splitedPaths.map((value, index) => {
        const to = `/${splitedPaths.slice(0, index + 1).join('/')}`

        // 创建 title
        const title = `breadcrumb.${splitedPaths.slice(0, index + 1).join('.')}`
        return (
          <span key={to}>
            {index !== 0 && ' > '}
            {index === splitedPaths.length - 1 ? (
              <span>{t(title)}</span>
            ) : (
              <Link href={to}>{t(title)}</Link>
            )}
          </span>
        )
      })}
    </div>
  )
}

export default Breadcrumbs
