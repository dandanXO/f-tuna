import { useLocale } from '@/hp/component/Locale'

export const useGetOrderType = () => {
  const t = useLocale()

  const getOrderType = (type: number | undefined) => {
    switch (type) {
      case 0:
        return t('profile.funding.recharge')
      case 1:
        return t('profile.funding.withdrawl')
      case 2:
        return t('profile.funding.transfer')
      case 3:
        return t('profile.funding.dividend')
      case 4:
        return t('profile.funding.rechargeByOther')
      case 5:
        return t('profile.funding.addCoin')
      case 6:
        return t('profile.funding.deleteCoin')
    }
  }

  return { getOrderType }
}
