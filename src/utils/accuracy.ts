/**
 * 乘法精确运算处理
 * @param arg1 - 乘数1
 * @param arg2 - 乘数2
 * @returns 乘法运算结果
 */
export const accMul = (arg1: number, arg2: number): number => {
  let m: number = 0
  const s1: string = arg1.toString()
  const s2: string = arg2.toString()

  try {
    m += s1.split('.')[1].length
  } catch (e) {}

  try {
    m += s2.split('.')[1].length
  } catch (e) {}

  return (
    (Number(s1.replace('.', '')) * Number(s2.replace('.', ''))) /
    Math.pow(10, m)
  )
}
/**
 * 加法精确运算处理
 * @param arg1 - 加数1
 * @param arg2 - 加数2
 * @returns 加法运算结果
 */
export const accAdd = (arg1: number, arg2: number): number => {
  let r1: number, r2: number, m: number

  try {
    r1 = arg1.toString().split('.')[1].length
  } catch (e) {
    r1 = 0
  }

  try {
    r2 = arg2.toString().split('.')[1].length
  } catch (e) {
    r2 = 0
  }

  m = Math.pow(10, Math.max(r1, r2))

  return (arg1 * m + arg2 * m) / m
}
/**
 * 除法精确运算处理
 * @param arg1 - 被除数
 * @param arg2 - 除数
 * @returns 除法运算结果
 */
export const accDiv = (arg1: number, arg2: number): number => {
  let t1: number = 0
  let t2: number = 0
  let r1: number
  let r2: number

  try {
    t1 = arg1.toString().split('.')[1].length
  } catch (e) {}

  try {
    t2 = arg2.toString().split('.')[1].length
  } catch (e) {}

  r1 = Number(arg1.toString().replace('.', ''))
  r2 = Number(arg2.toString().replace('.', ''))

  return (r1 / r2) * Math.pow(10, t2 - t1)
}
/**
 * 减法精确运算处理
 * @param arg1 - 被减数
 * @param arg2 - 减数
 * @returns 减法运算结果
 */
export const accSub = (arg1: number, arg2: number): number => {
  let r1: number, r2: number, m: number, n: number

  try {
    r1 = arg1.toString().split('.')[1].length
  } catch (e) {
    r1 = 0
  }

  try {
    r2 = arg2.toString().split('.')[1].length
  } catch (e) {
    r2 = 0
  }

  m = Math.pow(10, Math.max(r1, r2))
  // 动态控制精度长度
  n = Math.max(r1, r2)

  return Number(((arg1 * m - arg2 * m) / m).toFixed(n))
}
