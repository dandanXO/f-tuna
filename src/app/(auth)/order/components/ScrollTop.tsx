import React, {
  useCallback,
  useEffect,
  useState,
  ReactNode,
  useRef,
} from 'react'
import styles from '../styles/scroll-top.module.scss'
import Image from 'next/image'

type Props = {
  scrollDistance?: number
  children?: ReactNode
}

const ScrollToTopButton = ({ scrollDistance = 100, children }: Props) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const toggleVisibility = useCallback(() => {
    if (scrollContainerRef?.current?.scrollTop > scrollDistance) {
      setIsVisible(true)
    } else {
      setIsVisible(false)
    }
  }, [scrollContainerRef, scrollDistance])

  // Set the top cordinate to 0
  // make scrolling smooth
  const scrollToTop = () => {
    const element = scrollContainerRef.current
    if (!element) return

    const start = element.scrollTop
    const change = -start
    const duration = 300
    let startTimestamp: number

    const easeInOutQuad = (
      currentTime: number,
      startValue: number,
      changeInValue: number,
      duration: number
    ) => {
      currentTime /= duration / 2
      if (currentTime < 1)
        return (changeInValue / 2) * currentTime * currentTime + startValue
      currentTime--
      return (
        (-changeInValue / 2) * (currentTime * (currentTime - 2) - 1) +
        startValue
      )
    }

    const animateScroll = (timestamp: number) => {
      if (startTimestamp === undefined) {
        startTimestamp = timestamp
      }
      const elapsed = timestamp - startTimestamp
      const progress = Math.min(elapsed / duration, 1)
      element.scrollTop = easeInOutQuad(progress, start, change, 1)
      if (progress < 1) {
        window.requestAnimationFrame(animateScroll)
      }
    }

    window.requestAnimationFrame(animateScroll)
  }

  useEffect(() => {
    scrollContainerRef?.current?.addEventListener('scroll', toggleVisibility)
    return () =>
      scrollContainerRef?.current?.removeEventListener(
        'scroll',
        toggleVisibility
      )
  }, [scrollContainerRef, toggleVisibility])

  return (
    <div
      style={{
        height: '100%',
        overflowY: 'scroll',
      }}
      ref={scrollContainerRef}
    >
      {children}
      {isVisible && (
        <div className={styles['scroll-to-top']} onClick={scrollToTop}>
          <Image
            src="/assets/order/icon_arrow_to_top.svg"
            alt={''}
            width={24}
            height={24}
          />
        </div>
      )}
    </div>
  )
}

export default ScrollToTopButton
