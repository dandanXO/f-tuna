import BaseCopy from '@/components/BaseCopy'
import './style.scss'

interface IField {
  label: string
  field: string
  value?: any
  hideCopyButton?: boolean
  isTime?: boolean
}

const DetailsCellGroup = ({ fields }: { fields: IField[] }) => {
  const filteredFields = fields.filter((item) => item.value)
  return (
    <div className="detail-cell-group">
      {filteredFields.map(
        (item, index) =>
          item.value && (
            <div
              key={index}
              className={`details-cell ${(index + 1) % 2 !== 0 ? 'details-cell__highlight' : ''}`}
            >
              <div className="detail-cell-label">{item.label}</div>
              <div className="detail-cell-content">
                <span>{item.value}</span>
                {!item.hideCopyButton && item.value && (
                  <BaseCopy value={item.value} />
                )}
              </div>
            </div>
          )
      )}
    </div>
  )
}

export default DetailsCellGroup
