// 數字轉換為千分位金額格式 eg: 1000 => 1,000
export function formatToThousands(value: number | string | null): string {
  if (value === null || isNaN(Number(value))) {
    return '0'
  }
  const parts = value.toString().split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}
