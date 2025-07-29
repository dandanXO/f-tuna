'use client'
import Header from './Header'
import Marquee from './Marquee'
import { AuthProvider, ILoginResponse } from '@/hp/component/Authenticate'
import { LocaleProvider } from '../../hp/component/Locale'
import hpAxios from '@/hp/utils/hpAxios'
import { ReactNode, useEffect, useRef } from 'react'
import { initWebClientAxios } from './initAxios'
import { localCache } from '@fenix/sdk/dist/utils/cache'
import styles from './styles.module.scss'
import { initFingerPrint } from '../utils'
import Footer from '@/components/footer'
import { initDataReport } from '@/hp/utils/recordEvent/dataReport'
import Cookies from 'js-cookie'
import { usePathname, useRouter } from 'next/navigation'
import Download from '@/app/home/components/Download'
import { checkEndpoints } from '@fenix/sdk/dist/utils/domain'
import NoticePopup, { NoticePopupProvider } from '@/app/_initApp/NoticePopup'
import { GameProvider } from '@/app/_initApp/Header/index'

// process.env.NEXT_PUBLIC_ENV === 'production' && checkEndpoints()

initWebClientAxios(hpAxios)
initFingerPrint()

export default function InitApp({
  children,
  content,
}: Readonly<{
  children: ReactNode
  content: {
    [k: string]: string
  }
}>) {
  const deviceId = Cookies.get('deviceId')
  const pathname = usePathname()
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  const setGtagConfig = (userId?: number, deviceId?: string) => {
    if (!userId && !deviceId) return

    let config = {}
    if (userId) {
      config = Object.assign(config, { userId })
    }
    if (deviceId) {
      config = Object.assign(config, { deviceId })
    }
    window.gtag?.('config', process.env.NEXT_PUBLIC_GA_ID as string, {
      ...config,
      agent: window.vipAgents ? window.vipAgents[0]?.name : '',
    })
  }

  const handleLogin = async (data: ILoginResponse) => {
    localCache.setCache('user', { userInfo: data })
    hpAxios.defaults.headers.common['Authorization'] = data.token

    setGtagConfig(data.id, deviceId)
  }

  const handleLogout = async () => {
    localCache.deleteCache('user')
  }

  let initData: { userInfo?: ILoginResponse } = {}
  if (typeof window !== 'undefined') {
    try {
      initData = localCache.getCache('user') || {}
      hpAxios.defaults.headers.common['Authorization'] =
        initData.userInfo?.token
    } catch (e) {
      initData = {}
    }
  }

  useEffect(() => {
    setGtagConfig(initData.userInfo?.id, deviceId)
  }, [initData.userInfo?.id, deviceId])

  useEffect(() => {
    initDataReport()
  }, [])

  useEffect(() => {
    if (window.scrollY > 0) {
      ref.current?.classList.add(styles['sticky-supported'])
    } else {
      ref.current?.classList.remove(styles['sticky-supported'])
    }
    if (!ref.current) return

    const handleScroll = () => {
      if (window.scrollY > 0) {
        ref.current?.classList.add(styles['sticky-supported'])
      } else {
        ref.current?.classList.remove(styles['sticky-supported'])
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <LocaleProvider lang={content}>
      <AuthProvider
        onLogin={handleLogin}
        onLogout={handleLogout}
        initialUser={initData?.userInfo}
      >
        <NoticePopupProvider>
          <GameProvider>
            <div className={styles['main-bg']}>
              <div className={styles['main-header-bg']}></div>
              <div className={styles['main-container']}>
                <Marquee />
                <div className={styles['main-header-ele']} ref={ref}>
                  <Header />
                </div>
                {children}
              </div>

              <Download />

              {/* 公告和用户消息强提示弹框 */}
              <NoticePopup />
            </div>
            <Footer />
          </GameProvider>
        </NoticePopupProvider>
      </AuthProvider>
    </LocaleProvider>
  )
}
