'use client'
import { useAuthenticate } from '@/hp/component/Authenticate'
import styles from './style.module.scss'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

const gameProviderLogos = [
  '/assets/footer/new/ag.png',
  '/assets/footer/new/bbw.png',
  '/assets/footer/new/bg.png',
  '/assets/footer/new/dg.png',
  '/assets/footer/new/es.png',
]

const gameProviderLogos2 = [
  '/assets/footer/new/jili.png',
  '/assets/footer/new/r88.png',
  '/assets/footer/new/saba.png',
  '/assets/footer/new/tc.png',
  '/assets/footer/new/v8.png',
]

const middleContentLogos = [
  '/assets/footer/curacao.svg',
  '/assets/footer/licenses.svg',
]

const bottomContentLogos = [
  '/assets/footer/new/bidv.png',
  '/assets/footer/new/acb.png',
  '/assets/footer/new/vpb.png',
  '/assets/footer/new/sacom.png',
  '/assets/footer/new/vcb.png',
  '/assets/footer/new/tcb.png',
  '/assets/footer/new/vib.png',
  '/assets/footer/new/vietin.png',
  '/assets/footer/new/zalo.png',
  '/assets/footer/new/momo.png',
  '/assets/footer/new/vplay.png',
  '/assets/footer/new/vnpay.png',
]

const followUsLogos = [
  {
    img: '/assets/footer/follow-f.svg',
    href: 'https://www.facebook.com/ab77.vietnam',
  },
  {
    img: '/assets/footer/follow-o.svg',
    href: 'https://www.youtube.com/@AB77VN.Official',
  },
  {
    img: '/assets/footer/follow-x.svg',
    href: 'https://x.com/AB77_Vietnam/media?mx=2',
  },
]

export default function Footer() {
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useAuthenticate()

  // todo: should base on env
  // @ts-ignore
  if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_ENV === 'test') {
    import('@fenix/sdk').then((module) => {
      module.debug.addDebugButton()
    })
  }

  const linkAbout = () => {
    router.push('/about')
  }

  const linkHelp = () => {
    router.push('/help')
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

  const isPromotion = pathname?.includes('/promotion')
  const isHomePage = pathname === '/' || pathname === '/home'

  return (
    <div className={`${styles['footer']} ${isPromotion ? 'mt-0' : ''}`}>
      <div className={styles['top-contents']}>
        <div className={styles['top-contents-left']}>
          <Image
            src="/assets/footer/title.svg"
            alt="title"
            width="80"
            height="37"
          />
          <div className={styles['left-context']}>
            <p>Sòng bạc trực tuyến được cấp phép & Thương hiệu đã đăng ký.</p>
            <p>Bản quyền @2024 AB77. Đã đặt.</p>
          </div>
        </div>
        <div className={styles['top-contents-right']}>
          <div className={styles['tab-left']}>
            <div className={styles['tab-names']}>AB77</div>
            <div className={styles['tab-a-list']}>
              <p className={styles['link-able']} onClick={handleChatwoot}>
                Liên hệ
              </p>
              <p className={styles['link-able']} onClick={linkAbout}>
                Về chúng tôi
              </p>
              <p className={styles['link-able']} onClick={linkHelp}>
                Câu hỏi thường gặp
              </p>
            </div>
          </div>
          <div className={styles['tab-mind']}>
            <div className={styles['tab-names']}>Mạng xã hội</div>
            <div className={styles['tab-a-list']}>
              {followUsLogos.map((logo, index) => (
                <Image
                  width="25"
                  height={100}
                  alt="logo"
                  key={index}
                  className={styles['link-able-img']}
                  onClick={() => window.open(logo.href, '_blank')}
                  src={logo.img}
                />
              ))}
            </div>
          </div>
          <div className={styles['tab-right']}>
            <div className={styles['tab-names']}>Đối tác</div>
            <div className={styles['tab-logo-icons']}>
              {gameProviderLogos.map((logo, index) => (
                <Image
                  width={110}
                  height={63}
                  className={styles['logo-icon']}
                  alt="logo"
                  key={index}
                  src={logo}
                />
              ))}
            </div>
            <div className={styles['tab-logo-icons']}>
              {gameProviderLogos2.map((logo, index) => (
                <Image
                  width={110}
                  height={63}
                  className={styles['logo-icon']}
                  alt="logo"
                  key={index}
                  src={logo}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={styles['divider']}></div>
      <div className={styles['middle-contents']}>
        <div>
          <Image
            width={200}
            height={58}
            // className={styles['logo-icon']}
            alt="gaming curacao"
            src={middleContentLogos[0]}
          />
        </div>
        <div className={styles['vertical-divider']}></div>
        <div className={styles['licences-container']}>
          <div className={styles['licence-title']}>
            <p>Gaming Licenses</p>
            <Image
              width={24}
              height={24}
              // className={styles['logo-icon']}
              alt="licenses"
              src={middleContentLogos[1]}
            />
          </div>

          <p className={styles['licence-content']}>
            AB77 được Chính phủ Curacao quản lý và cấp phép và hoạt động theo
            Giấy phép Chính của Nhà cung cấp Dịch vụ Trò chơi.
          </p>
        </div>
      </div>
      <div className={styles['divider']}></div>
      <div className={styles['botom-contents']}>
        {!isHomePage && (
          <div className={styles['icons']}>
            {bottomContentLogos.map((logo, index) => (
              <Image
                width={80}
                height={80}
                className={styles['logo-icon']}
                alt="logo"
                key={index}
                src={logo}
              />
            ))}
          </div>
        )}
        <div>
          Thương hiệu iGaming được chứng nhận cho chiến thắng có xác suất cao
          mỗi vòng cược. Được công nhận trên khắp thế giới, AB77 đang chuẩn bị
          cho các dự án giải trí toàn cầu.
        </div>
      </div>
    </div>
  )
}
