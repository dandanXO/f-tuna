let baseurl: string
let timeout: number

// const env = import.meta.env

baseurl = process.env.NEXT_PUBLIC_BASE_API as string
timeout = 10000

export { baseurl, timeout }
