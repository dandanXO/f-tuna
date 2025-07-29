import { Button } from '@/components/ui/button'
import styles from './styles/buttonNavigation.module.scss'
import Image from 'next/image'
import * as React from 'react'
import { useLocale } from '@/hp/component/Locale'

export interface IButton {
  name: string
  img: string
  path: string
  target?: string
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  choseItem: (path: IButton) => void
  actived: string
}

const ButtonNavigation: React.FC<ButtonProps> = ({ choseItem, actived }) => {
  const t = useLocale()
  const buttons: IButton[] = [
    {
      name: t('settings.home.message'),
      img: 'message.svg',
      path: '/profile/message',
      target: 'message',
    },
    {
      name: t('promotion.dailyCheckin.title'),
      img: 'checkin.svg',
      path: '/profile/dailyCheckin',
      target: 'dailyCheckin',
    },
    {
      name: t('settings.home.transaction'),
      img: 'transaction.svg',
      path: '/wallet',
      target: 'wallet',
    },
    {
      name: t('settings.home.vip'),
      img: 'vip.svg',
      path: '/profile/vip',
      target: 'vip',
    },
    {
      name: t('settings.home.address'),
      img: 'banking.svg',
      path: '/profile/banking',
      target: 'banking',
    },
    {
      name: t('settings.home.help'),
      img: 'helpCenter.svg',
      path: '/help',
      target: 'help',
    },
  ]

  return (
    <React.Fragment>
      <div className={styles['buttons-inline']}>
        {buttons.map((item) => (
          <Button
            key={item.name}
            variant="outline"
            className={
              item.target === actived
                ? styles['actived']
                : styles['normal-buts']
            }
            onClick={() => choseItem(item)}
          >
            <Image
              src={'/assets/profile/buttons/' + item.img}
              alt="Refresh"
              width={24}
              height={24}
            />
            {item.name}
          </Button>
        ))}
      </div>
    </React.Fragment>
  )
}

export default ButtonNavigation
