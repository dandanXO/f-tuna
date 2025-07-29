import { cookies } from 'next/headers'
import { LANGUAGES } from '@/utils/common'

const languages = {
  'en-US': {
    'glble.test': 'test',
    'glble.test2': 'Hi, my_name_is {name} and I am {age} years old.',
  },
  'vi-VN': {
    'glble.test': '测试',
    'glble.test2': 'Hi, my name is {name} and I am {age} years old.',
  },
}

export default languages

export const getLocale = async () => {
  const cookieStore = cookies()
  const lang = cookieStore.get('lang')?.value || LANGUAGES.VN
  switch (lang) {
    case 'en-US':
      return await import('./en-US').then((res) => res.default)
    case 'vi-VN':
      return await import('./vi-VN').then((res) => res.default)
    case 'zh-CN':
      return await import('./zh-CN').then((res) => res.default)
    default:
      return await import('./vi-VN').then((res) => res.default)
  }
}
