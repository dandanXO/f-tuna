import { useState, useEffect } from 'react'
import dayjs from 'dayjs'

export const useCountDown = (initialTime: number): string => {
  const [countDown, setCountDown] = useState<number>(initialTime)
  const [countDownStr, setCountDownStr] = useState<string>('')

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCountDown((prevCountDown: number) => {
        if (prevCountDown > 0) {
          return prevCountDown - 1000
        } else {
          clearInterval(intervalId)
          return 0
        }
      })
    }, 1000)

    return () => clearInterval(intervalId)
  }, [])

  useEffect(() => {
    if (countDown > 0) {
      const minute = dayjs(countDown).minute().toString().padStart(2, '0')
      const second = dayjs(countDown).second().toString().padStart(2, '0')
      setCountDownStr(`${minute}: ${second}`)
    } else {
      setCountDownStr('')
    }
  }, [countDown])

  return countDownStr
}
