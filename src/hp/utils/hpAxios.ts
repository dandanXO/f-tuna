import { getApiHost } from '@fenix/sdk/dist/utils/domain'
import axios from 'axios'

const hpAxios = axios.create()

// 添加请求拦截器
hpAxios.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      hpAxios.defaults.baseURL = getApiHost()
    }
    // 返回配置对象
    return config
  },
  (error) => {
    // 对请求错误做些什么
    return Promise.reject(error)
  }
)
// todo: 待优化，确认哪些抽取到公共部分，哪些放到业务部分
hpAxios.interceptors.response.use(
  (response) => {
    return response.data // 直接返回數據部分
  },
  (error) => {
    return Promise.reject(error)
  }
)
export default hpAxios
