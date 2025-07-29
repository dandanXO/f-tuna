'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { localCache } from '@fenix/sdk/dist/utils/cache'

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const router = useRouter()
  useEffect(() => {
    const token = localCache.getCache('user')?.userInfo?.token // 假设使用 localCache 存储登录令牌
    console.log('userInfo', token)
    if (!token) {
      // 用户未登录，重定向到登录页面
      router.push('/login')
    }
  }, [router])
  return <>{children}</>
}
