import { useGetSelectActivityRule } from '@/hp/querys/promotion'
const Rule = () => {
  const { data: rule } = useGetSelectActivityRule()
  const { description } = rule?.data[0] || { description: '' }
  return (
    <div className="rule-container">
      <h2 className="promotion-rule-title">THỂ LỆ SỰ KIỆN</h2>
      <div
        className="promotion-rule-section"
        contentEditable={false}
        dangerouslySetInnerHTML={{
          __html: description || '',
        }}
      ></div>
    </div>
  )
}

export default Rule
