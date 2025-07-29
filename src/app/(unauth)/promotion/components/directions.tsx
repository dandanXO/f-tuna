import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'
import styles from './directions.module.scss'

type DirectionsProps = {
  time?: string
  participants?: string // 参与对象
  platforms?: string
  afterItems?: { icon: string; label: string; value: string }[]
}

const Directions = ({
  time,
  participants,
  platforms = '',
  afterItems = [],
}: DirectionsProps) => {
  const t = useLocale()
  return (
    <div className={styles.promoDirections}>
      <div className={styles.directionItem}>
        <Image
          alt="icon"
          src={'/promotion/details/timeSVG.svg'}
          width="20"
          height="20"
        />
        <span>{t('promotion.detailsDesc.time')}</span>
        <span>
          {time ? time : t('promotion.detailsDesc.longTermEffective')}
        </span>
      </div>
      <div className={styles.directionItem}>
        <Image
          alt="icon"
          src={'/promotion/details/userSVG.svg'}
          width="20"
          height="20"
        />
        <span>{t('promotion.detailsDesc.howToParticipate')}</span>
        <span>
          {participants ? participants : t('promotion.detailsDesc.allMembers')}
        </span>
      </div>
      <div className={styles.directionItem}>
        <Image
          alt="icon"
          src={'/promotion/details/blockSVG.svg'}
          width="20"
          height="20"
        />
        <span>{t('promotion.detailsDesc.applicablePlatforms')}</span>
        <span>
          {platforms ? platforms : t('promotion.detailsDesc.allPlatforms')}
        </span>
      </div>

      {afterItems.map((item, index) => (
        <div className={styles.directionItem} key={index}>
          <Image alt="icon" src={item.icon} width="20" height="20" />
          <span>{item.label}</span>
          <span>{item.value}</span>
        </div>
      ))}
    </div>
  )
}

export default Directions
