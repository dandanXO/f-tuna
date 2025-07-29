import { IOrderOrder, OrderAPI } from '@/hp/service/order/types'
import styles from '../styles/category-item.module.scss'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import cs from 'classnames'
import { useMemo } from 'react'
import { amountFilter } from '@/utils/common'
import Image from 'next/image'
import { useQueryClient } from '@tanstack/react-query'
import { getGameImgUrl } from '@/app/utils'

type Props = {
  order: IOrderOrder
  loading: boolean
}

export default function CategoryItem({ order, loading }: Props) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const queryClient = useQueryClient()

  const { day, status, gameId } = useMemo(() => {
    return {
      day: Number(searchParams?.get('day')),
      status: Number(searchParams?.get('status')),
      gameId: Number(searchParams?.get('gameId')),
    }
  }, [searchParams])
  const handleChangeGame = (item: IOrderOrder) => async () => {
    const current = new URLSearchParams(Array.from(searchParams!.entries()))
    current.set('gameId', item!.gameId!.toString())
    current.set('imgURL', getGameImgUrl(item.gameInfo?.logoList))
    queryClient.removeQueries({
      queryKey: [OrderAPI.OrderDetail, day, status, gameId],
    })
    router.replace(`${pathname}?${current.toString()}`)
  }

  /* const getGameImgUrl = (logoList: IOrderGameLogo[]) => {
    // 语言 1:英文 2:越语 3:中文
    const mapper = {
      [LANGUAGES.ENG]: 1,
      [LANGUAGES.VN]: 2,
      [LANGUAGES.CMN]: 3,
    }
    const lang = mapper[Cookies.get('lang') as LANGUAGES]
    console.log('lang:', lang)
    if (logoList && logoList.length) {
      // 查找出当前语言，H5的 deviceType 和 类型为 缩略图的图片(type 3)
      const url =
        logoList.find(
          (v) =>
            v.deviceType === DEVICETYPES.PC &&
            v.type === 3 &&
            v.language === lang
        )?.logoUrl || ''
      if (url) {
        return domainFilter(url)
      }
    }
    return ''
  } */

  const moneyClass = useMemo(
    () =>
      order.profit < 0
        ? styles['lose']
        : order.profit == 0
          ? styles['equal']
          : styles['win'],
    [order]
  )

  return (
    <li
      onClick={handleChangeGame(order)}
      className={cs(styles['category-item'], {
        [styles['active']]: gameId === order?.gameId,
      })}
    >
      <div className={styles['game-pic']}>
        <Image
          src={getGameImgUrl(order.gameInfo?.logoList)}
          alt=""
          width={25}
          height={25}
          unoptimized
        />
      </div>
      <div className={styles['info']}>
        <div className={cs([styles['info-t'], moneyClass])}>
          <div className={styles['win-money']}>
            {amountFilter(order?.profit)} VND
          </div>
          <div className={styles['bet-counts']}>{order?.orders} </div>
        </div>
        <div className={styles['info-b']}>
          <div className={styles['text']}>bet</div>
          <div className={styles['bet-money']}>
            {amountFilter(order?.validBetAmount)} VND
          </div>
          <div>
            <Image
              src="/assets/order/icon_arrow_right_black.svg"
              alt={''}
              width={5}
              height={5}
            />
          </div>
          <div className={styles['game-name']}>{order?.gameInfo?.name}</div>
        </div>
      </div>
      <div className={styles['icon-enter']}>
        <Image src="/assets/order/enter.svg" alt={''} width={24} height={24} />
      </div>
    </li>
  )
}
