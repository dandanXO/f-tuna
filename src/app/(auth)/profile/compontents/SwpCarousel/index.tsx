import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { EmblaOptionsType } from 'embla-carousel'
import { DotButton, useDotButton } from './SwpCarouselButton'
import Autoplay from 'embla-carousel-autoplay'
import styles from './page.module.scss'
import { useLocale } from '@/hp/component/Locale'
import cs from 'classnames'

type PropType = {
  options?: EmblaOptionsType
}

interface IBanner {
  sort: number
  bannerUrl: string
  title: string
  target: string
  text: string
  jumpLink: string
}

const SwpCarousel = ({ options }: PropType) => {
  const t = useLocale()
  const banners: IBanner[] = [
    {
      sort: 0,
      bannerUrl: '/assets/profile/banner/vip.png',
      title: 'Cấp độ VIP với nhiều đặc quyền hấp dẫn',
      text: 'Xem ngay',
      jumpLink: '/profile/vip',
      target: '_self',
    },
    {
      sort: 1,
      bannerUrl: '/assets/profile/banner/download.png',
      title: 'Phiên bản ứng dụng mới nhất',
      text: 'Cho bạn trải nghiệm tối ưu',
      jumpLink: 'https://download.ab77.com',
      target: '_blank',
    },
  ]

  const [emblaRef, emblaApi] = useEmblaCarousel(options, [
    Autoplay({ playOnInit: options?.loop, delay: 5000 }),
  ])

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi)

  const jumpClick = (item: IBanner) => {
    if (item.target === '_self') {
      window.location.href = item.jumpLink
    } else {
      window.open(item.jumpLink, '_blank')
    }
  }

  return (
    <section className={styles['embla']}>
      <div className={styles['embla__viewport']} ref={emblaRef}>
        <div className={styles['embla__container']}>
          {banners &&
            banners.map((banner, index) => (
              <div
                className={styles['embla__slide']}
                key={index}
                onClick={() => jumpClick(banner)}
              >
                <div
                  className={styles['embla__slide__number']}
                  style={{ backgroundImage: `url(${banner.bannerUrl})` }}
                >
                  <div className={styles['embla__slide__content']}>
                    <div className={styles['embla__slide__title']}>
                      {banner.title}
                    </div>
                    <div className={styles['embla__slide__text']}>
                      {banner.text}
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      <div className={styles['embla__controls']}>
        <div className={styles['embla__dots']}>
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={cs(
                styles['embla__dot'],
                styles[index === selectedIndex ? 'embla__dot--selected' : '']
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SwpCarousel
