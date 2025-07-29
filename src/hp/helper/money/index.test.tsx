import { describe, test, expect } from 'vitest'
import { formatToThousands } from '.'

describe('formatToThousands', () => {
  test('should format integer numbers correctly', () => {
    expect(formatToThousands(1000)).toBe('1,000')
    expect(formatToThousands(1000000)).toBe('1,000,000')
  })

  test('should handle null values by returning "0"', () => {
    expect(formatToThousands(null)).toBe('0')
  })

  test('should keep decimal part unchanged', () => {
    expect(formatToThousands(1234.5678)).toBe('1,234.5678')
  })

  test('should return "0" for non-numeric values', () => {
    expect(formatToThousands('not a number')).toBe('0')
  })
})
