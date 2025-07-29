import styles from './DetailsRule.module.scss'

const DetailsRule = ({
  ruleTexts = [],
  title = 'THỂ LỆ SỰ KIỆN',
  titleCenter = false,
}: {
  ruleTexts: string[]
  title?: string
  titleCenter?: boolean
}) => {
  return (
    <>
      {ruleTexts.length > 0 && (
        <div className={styles.ruleContainer}>
          <h2
            className={`${styles.promotionRuleTitle} ${titleCenter ? styles.alignCenter : ''}`}
          >
            {title}
          </h2>
          {ruleTexts.map((text, index) => (
            <pre key={index} className={styles.promotionRuleSection}>
              {text}
            </pre>
          ))}
        </div>
      )}
    </>
  )
}

export default DetailsRule
