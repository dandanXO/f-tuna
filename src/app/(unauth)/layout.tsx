'use client'
import { usePathname } from 'next/navigation'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  // 后续优惠列表和其他活动也做全屏背景图  修改此处条件判断
  const isPromotionDetails = pathname?.includes('/promotion')

  return (
    <div
      className={`${isPromotionDetails ? 'w-[100%]' : 'w-[1200px] mt-5'} flex justify-center`}
    >
      {children}
    </div>
  )
}
