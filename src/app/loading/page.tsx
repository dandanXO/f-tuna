'use client'

import React from 'react'
import BaseLoading from '@/components/BaseLoading'
const LoadingPage = () => {
  return (
    <div className="w-[1200px] flex justify-center  top-[50%] translate-y-[-100%] absolute">
      <BaseLoading fixed={false} />
    </div>
  )
}

export default LoadingPage
