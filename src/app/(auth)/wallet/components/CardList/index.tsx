import styles from './style.module.scss'
import { Card, Usdt } from '@/hp/service/withdraw/types'
import useEmblaCarousel from 'embla-carousel-react'
import { useRouter } from 'next/navigation'
import { domainFilter } from '@/app/utils'
import { useCallback, useEffect, useState } from 'react'
import { useLocale } from '@/hp/component/Locale'
import Image from 'next/image'

const CardItem = ({
  data,
  active,
  activeTab,
}: {
  data: Card
  active: boolean
  activeTab: string
}) => {
  return (
    <div
      className={`${styles['withdraw-card-item']} ${active && styles.active}`}
    >
      <div
        className={`flex justify-between ${activeTab !== 'Fiat' ? styles['cryptoStyle'] : ''}`}
      >
        <Image
          src={
            activeTab === 'Fiat'
              ? domainFilter(data.bankLogo)
              : domainFilter(data.logo)
          }
          className={styles.img}
          alt="bankLogo"
          width={36}
          height={36}
          unoptimized
        />

        {activeTab === 'Fiat' ? (
          <p className={styles['card-no']}>{data.cardNo}</p>
        ) : (
          <div>
            <div>
              {data.protocol} ({data.nickName})
            </div>
            <p className={styles['card-no']}>{data.address}</p>
          </div>
        )}
      </div>
      <span>{data.bankName}</span>
    </div>
  )
}

const CardList = ({
  list = [],
  selectedIndex,
  activeTab,
  ...restProps
}: {
  list: Card[] | Usdt[]
  selectedIndex: number
  activeTab: string
  onChange: (card: Card) => void
}) => {
  const t = useLocale()

  const router = useRouter()

  const [emblaRef, emblaApi] = useEmblaCarousel({ dragFree: true })

  const [activeIndex, setActiveIndex] = useState(0)

  const onChange = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index)
      setActiveIndex(index)
      const card = list.find((v, i) => index === i)
      card && restProps.onChange(card)
    },
    [emblaApi, list]
  )

  useEffect(() => {
    onChange(selectedIndex)
  }, [selectedIndex, list])

  return (
    <div className={styles['withdraw-cards']}>
      {list.length ? (
        <section className={styles['embla']}>
          <div className={styles['embla__viewport']} ref={emblaRef}>
            <div className={styles['embla__container']}>
              {list.map((item, index) => (
                <div
                  className={styles['embla__slide']}
                  key={item.cardId}
                  onClick={() => onChange(index)}
                >
                  <CardItem
                    data={item}
                    active={index === activeIndex}
                    activeTab={activeTab}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <div
          onClick={() => router.push(`/profile/banking?activeTab=${activeTab}`)}
          className={styles['withdraw-cards-empty']}
        >
          <i />
          <p>{t('wallet.withdraw.noCard')}</p>
        </div>
      )}
    </div>
  )
}

export default CardList
