import { useEffect, useMemo, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { useLocale } from '@/hp/component/Locale'
import { useRouter } from 'next/navigation'
import { Day, Status } from '@/hp/querys/order'
import styles from '../styles/filter.module.scss'
import cs from 'classnames'
import Image from 'next/image'

export default function Filter() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const [dayDetailVisible, setDayDetailVisible] = useState(false)
  const [statusDetailVisible, setStatusDetailVisible] = useState(false)

  const t = useLocale()
  const { gameType, status, day } = useMemo(() => {
    const gameType = Number(searchParams?.get('gameType'))
    const status = Number(searchParams?.get('status')) ?? 2
    const day =
      status === Status.NoPaid
        ? Day.All
        : Number(searchParams?.get('day')) ?? Day.Today
    return {
      gameType,
      status,
      day,
    }
  }, [searchParams])

  const dayList = useMemo(
    () =>
      status === 0
        ? [{ text: t('profile.funding.all'), value: Day.All }]
        : [
            { text: t('profile.funding.today'), value: Day.Today },
            {
              text: t('profile.funding.yesterday'),
              value: Day.Yesterday,
            },
            {
              text: t('profile.funding.7days'),
              value: Day.SevenDays,
            },
          ],
    [status, t]
  )

  const dayText = useMemo(() => {
    return dayList.find((item) => item.value === day)?.text
  }, [day, dayList])

  const statusList = useMemo(
    () =>
      [1, 6].includes(gameType)
        ? [
            { text: t('betting.paid'), value: Status.Paid },
            { text: t('betting.noPaid'), value: Status.NoPaid },
          ]
        : gameType === 5
          ? [
              { text: t('betting.paid'), value: Status.Paid },
              { text: t('betting.noPaid'), value: Status.NoPaid },
              { text: t('betting.canceled'), value: Status.Canceled },
            ]
          : [
              { text: t('betting.paid'), value: Status.Paid },
              { text: t('betting.noPaid'), value: Status.NoPaid },
            ],
    [gameType, t]
  )

  const statusText = useMemo(() => {
    return statusList.find((item) => item.value === status)?.text
  }, [status, statusList])

  const handleStatusChange = (item: { text: string; value: Status }) => {
    const current = new URLSearchParams(Array.from(searchParams!.entries()))
    let dayValue = day
    // 如果切换到未结算状态
    if (item.value === Status.NoPaid) {
      dayValue = Day.All
    }
    if (item.value !== Status.NoPaid && day === Day.All) {
      dayValue = Day.Today
    }
    current.set('day', dayValue.toString())
    current.set('status', item.value.toString())
    router.replace(`${pathname}?${current.toString()}`)
    setStatusDetailVisible(false)
  }

  const handleDayChange = (item: { text: string; value: Day }) => {
    const current = new URLSearchParams(Array.from(searchParams!.entries()))

    current.set('day', item.value.toString())
    router.replace(`${pathname}?${current.toString()}`)
    setDayDetailVisible(false)
  }

  const statusRef = useRef<HTMLDivElement>(null)
  const dayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        statusRef.current &&
        !statusRef.current.contains(event.target as Node)
      ) {
        setStatusDetailVisible(false)
      }
      if (dayRef.current && !dayRef.current.contains(event.target as Node)) {
        setDayDetailVisible(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <div style={{ width: '1200px' }}>
      <div className={styles['order-filter']}>
        <div className={styles['order-filter-buttons']}>
          <div
            ref={statusRef}
            className={cs(styles['filter-button'], styles['status-filter'], {
              [styles['status-detail-visible']]: statusDetailVisible,
            })}
            onClick={() => setStatusDetailVisible(!statusDetailVisible)}
          >
            <div>{statusText}</div>
            <div className={statusDetailVisible ? styles['roate180'] : ''}>
              <Image
                className={styles['icon']}
                src="/assets/order/icon_arrow_down_filter.svg"
                alt=""
                width={24}
                height={24}
              />
            </div>
            {statusDetailVisible && (
              <div className={styles['filter-detail']}>
                <ul>
                  {statusList.map((item, index) => (
                    <li
                      key={item.value}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleStatusChange(item)
                      }}
                      className={cs({ [styles.active]: item.value === status })}
                    >
                      {item.text}
                      {item.value === status && (
                        <img
                          src="/assets/order/icon_filter_checked.svg"
                          alt=""
                          style={{ width: '24px' }}
                        />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div
            ref={dayRef}
            className={cs(styles['filter-button'], styles['day-filter'], {
              [styles['day-detail-visible']]: dayDetailVisible,
            })}
            onClick={() =>
              dayList.length > 1 && setDayDetailVisible(!dayDetailVisible)
            }
          >
            <div>{dayText}</div>
            {dayList.length > 1 && (
              <div className={dayDetailVisible ? styles['roate180'] : ''}>
                <Image
                  className={styles['icon']}
                  src="/assets/order/icon_arrow_down_filter.svg"
                  alt=""
                  width={24}
                  height={24}
                />
              </div>
            )}
            {dayList.length > 1 && dayDetailVisible && (
              <div className={styles['filter-detail']}>
                <ul>
                  {dayList.map((item, index) => (
                    <li
                      key={item.value}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDayChange(item)
                      }}
                      className={cs({ [styles.active]: item.value === day })}
                    >
                      {item.text}
                      {item.value === day && (
                        <img
                          src="/assets/order/icon_filter_checked.svg"
                          alt=""
                          style={{ width: '24px' }}
                        />
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  /* return (
    <div className={styles['filter']}>
      <DropdownMenu>
        <DropdownMenuTrigger className={styles['trigger']}>
          {statusText}
        </DropdownMenuTrigger>
        <DropdownMenuContent className="content">
          {statusList.map((item) => (
            <DropdownMenuItem
              onClick={handleStatusChange(item)}
              key={item.value}
            >
              {item.text}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger className={styles['trigger']}>
          {dayText}
        </DropdownMenuTrigger>
        {dayList.length > 1 && (
          <DropdownMenuContent>
            {dayList.map((item) => (
              <DropdownMenuItem
                onClick={handleDayChange(item)}
                key={item.value}
              >
                {item.text}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        )}
      </DropdownMenu>
    </div>
  ) */
}
