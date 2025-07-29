import { useLocale } from '@/hp/component/Locale'

export const useContentStatus = (status: number = 0, progressText?: string) => {
  const t = useLocale()

  switch (status) {
    case 0:
      return {
        text: t('promotion.details.notAchieved'),
        className: 'not-achieved',
      }
    case 1:
      return {
        text: t('promotion.details.reviewing'),
        className: 'reviewing',
      }
    case 2:
      return {
        text: t('promotion.details.claimBonus'),
        className: 'active',
      }
    case 4:
      return {
        text: t('promotion.details.receiving'),
        className: 'achieved',
      }
    case 6:
      return {
        text: t('promotion.details.received'),
        className: 'achieved',
      }
    case 8:
      return {
        text: t('promotion.details.rejected'),
        className: 'rejected',
      }
    case 12:
      return {
        text: t('promotion.details.invalid'),
        className: 'not-achieved',
      }
    case 14:
      return {
        text: progressText,
        className: 'progress',
      }
  }
}
