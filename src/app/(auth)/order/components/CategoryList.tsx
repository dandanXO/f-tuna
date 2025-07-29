import { IOrderOrder } from '@/hp/service/order/types'
import styles from '../styles/category-list.module.scss'
import CategoryItem from './CategoryItem'
import Image from 'next/image'
import { useLocale } from '@/hp/component/Locale'
import ScrollToTopButton from './ScrollTop'
import { useEffect } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { isUndefined } from 'lodash-es'
import { getGameImgUrl } from '@/app/utils'

type Props = {
  order?: IOrderOrder[]
  loading: boolean
}

const Category = ({ order, loading }: Props) => {
  const t = useLocale()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  // 当searchParams匹配不到order的gameId,跳转到第一个gameId
  useEffect(() => {
    if (
      isUndefined(
        order?.find(
          (item) => item.gameId === Number(searchParams.get('gameId'))
        )?.gameId
      )
    ) {
      const gameId = String(order?.[0]?.gameId)
      if (gameId && isUndefined(searchParams.get('gameId'))) {
        const current = new URLSearchParams(Array.from(searchParams!.entries()))
        current.set('gameId', gameId)
        current.set(
          'imgURL',
          getGameImgUrl(order?.[0]?.gameInfo?.logoList || [])
        )
        router.replace(`${pathname}?${current.toString()}`)
      }
    }
  }, [order, pathname, router, searchParams])

  if (!order?.length) {
    return (
      <div className={styles['category-list']}>
        <div className={styles['empty']}>
          <Image
            src="/assets/order/common_empty.svg"
            alt=""
            width={67.5}
            height={75}
          />
          <p>{t('betting.noData')}</p>
        </div>
      </div>
    )
  }
  return (
    <div className={styles['category-list']}>
      <ScrollToTopButton>
        <ul>
          {order?.map((item: IOrderOrder) => (
            <CategoryItem key={item?.id} order={item} loading />
          ))}
        </ul>
      </ScrollToTopButton>
    </div>
  )
}

export default Category
