'use client'
import { useUserBalance } from '@/hp/querys/user'
import { formatToThousands } from '@/hp/helper/money'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

export default function Balance({ userId }: { userId: number }) {
  const { data, refetch, isFetching } = useUserBalance(userId)
  const pathname = usePathname()

  const isActive = pathname === '/wallet'
  return (
    <div className="balance-wrap">
      <button
        className={isFetching ? 'rotating' : ''}
        onClick={() => refetch()}
      >
        <Image
          src="/assets/header/refresh-icon.svg"
          alt="Refresh"
          width={24}
          height={24}
        />
      </button>
      <div className="flex items-center">
        <p>
          {data && formatToThousands(Math.round(data.balance))}{' '}
          {data && data.coin}
        </p>
        <Link href="/wallet" className="ml-[10px]">
          <Image
            src={`/assets/header/${isActive ? 'cashout-selected' : 'cashout'}.png`}
            alt="LOGO"
            width={30}
            height={30}
          />
        </Link>
      </div>
    </div>
  )
}
