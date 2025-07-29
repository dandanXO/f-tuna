import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import * as React from 'react'
import styles from './styles/page.module.scss'
import General from '@/app/(auth)/profile/compontents/Set/General'
import Password from '@/app/(auth)/profile/compontents/Set/Password'
import Security from '@/app/(auth)/profile/compontents/Set/Security'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import { useAuthenticate } from '@/hp/component/Authenticate'
export default function Set() {
  const [active, setActive] = React.useState('general')
  const { logoutMutation } = useAuthenticate()
  const { mutate: logout } = logoutMutation

  const t = useLocale()

  const meuns = [
    {
      name: t('settings.home.general'),
      key: 'general',
    },
    {
      name: t('settings.home.passwordInfo'),
      key: 'password',
    },
    {
      name: t('settings.home.security'),
      key: 'security',
    },
  ]
  const hancClick = (key: string) => {
    setActive(key)
  }
  const router = useRouter()
  const goLogout = () => {
    logout(null, {
      onSuccess: () => {
        return router.replace('/login')
      },
    })
  }

  const version = React.useMemo(() => {
    if (typeof document === 'undefined') return
    const commit_sha = document
      .querySelector('meta[name="commit_sha"]')
      ?.getAttribute('content')
    const date = document
      .querySelector('meta[name="commit_date"]')
      ?.getAttribute('content')

    return commit_sha && date && `v${date}.${commit_sha}`
  }, [])

  return (
    <Dialog>
      <DialogTrigger asChild>
        <img src="/assets/profile/set.svg" />
      </DialogTrigger>
      <DialogContent className="sm:max-w-[850px]">
        <DialogHeader>
          <DialogTitle>{t('settings.home.setting')}</DialogTitle>
        </DialogHeader>
        <div className={styles['setting']}>
          <div className={styles['setting-home']}>
            <div className={styles['left-menus']}>
              {meuns.map((item, index) => (
                <div
                  key={index}
                  onClick={() => hancClick(item.key)}
                  className={
                    active === item.key
                      ? styles['menu-item-active']
                      : styles['menu-item']
                  }
                >
                  {item.name}
                </div>
              ))}
              <div className={styles['logout-bts']}>
                <Button
                  className="submit"
                  type="submit"
                  onClick={() => goLogout()}
                >
                  {t('profile.user.signOut')}
                  <Image
                    src="/assets/profile/icon_logout.svg"
                    width={12}
                    height={8}
                    alt=""
                    className="icon"
                  />
                </Button>
              </div>
            </div>
            <div className={styles['right-from']}>
              {active === 'general' && <General />}
              {active === 'password' && <Password />}
              {active === 'security' && <Security />}
            </div>
          </div>
          {version && <div className={styles['setting-bottom']}>{version}</div>}
        </div>
      </DialogContent>
    </Dialog>
  )
}
