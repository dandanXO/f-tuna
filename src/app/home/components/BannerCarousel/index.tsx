import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { EmblaOptionsType } from 'embla-carousel'
import { useDotButton } from './BannerCarouselButton'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { IBanner } from '@/hp/service/promotion/types'
import { usePrevNextButtons } from './BannerCarouselArrowButton'
import './styles.scss'
import { domainFilter } from '@/utils/common'

import { ReactSVG } from 'react-svg'
import Autoplay from 'embla-carousel-autoplay'
import cs from 'classnames'

type PropType = {
  banners: IBanner[] | undefined
  options?: EmblaOptionsType
}

const EmblaCarousel: React.FC<PropType> = (props) => {
  const router = useRouter()
  const { banners, options } = props
  // console.log('banners: ', banners)

  const [emblaRef, emblaApi] = useEmblaCarousel(options, [
    Autoplay({
      playOnInit: true,
      delay: 5000,
      stopOnInteraction: false,
      stopOnFocusIn: false,
    }),
  ])

  const { selectedIndex, scrollSnaps, onDotButtonClick } =
    useDotButton(emblaApi)

  const handleLink = (url: string) => {
    const isInternalLink = url?.startsWith('/')
    if (!url) {
      return
    }
    if (isInternalLink) {
      router.push(url)
    } else {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick,
  } = usePrevNextButtons(emblaApi)
  return (
    <section className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {banners &&
            banners.map((banner, index) => (
              <div
                key={index}
                onClick={() => handleLink(banner.jumpLink)}
                className={cs([
                  'embla__slide',
                  {
                    jumpable: banner.jumpLink,
                  },
                ])}
              >
                <div className="embla__slide__number">
                  <div className="container">
                    <div className="left">
                      <div className="title-box">
                        <div className="title">{banner?.pcTitle}</div>
                        <div className="sub-title">{banner?.pcSubTitle}</div>
                      </div>
                      {banner?.jumpLink && (
                        <div className="button">
                          Khám phá ngay
                          <ReactSVG
                            color="#27272A"
                            src="/assets/home/banner/icon_arrow_right.svg"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <Image
                    src={domainFilter(banner.bannerUrl)}
                    alt={`banner`}
                    fill
                    quality={100}
                    unoptimized
                    style={{
                      objectFit: 'cover', // cover, contain, none
                    }}
                  />
                  {/* <div className="banner-text">
                    <div className="title">Dành cho người mới</div>
                    <div className="subtitle">
                      Nạp tiền lần đầu/lần nạp lại, tiền thưởng lên đến 3 triệu
                      đồng
                    </div>
                    <div
                      className="btn"
                      onClick={() => handleLink(banner.jumpLink)}
                    >
                      Xem ngay
                      <Image
                        src={'/assets/home/banner/icon_arrow_right.svg'}
                        width={24}
                        height={24}
                        alt=""
                      />
                    </div>
                  </div> */}
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* <div className="embla__controls">
        <div className="embla__buttons" style={{ visibility: 'hidden' }}>
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        <div className="embla__dots">
          {scrollSnaps.map((_, index) => (
            <DotButton
              key={index}
              onClick={() => onDotButtonClick(index)}
              className={'embla__dot'.concat(
                index === selectedIndex ? ' embla__dot--selected' : ''
              )}
            />
          ))}
        </div>
      </div> */}
    </section>
  )
}

export default EmblaCarousel
