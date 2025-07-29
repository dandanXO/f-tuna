import { AxiosError } from 'axios'

const handleHTTPCode = (error: AxiosError) => {
  if (error.response?.status) {
    switch (error.response.status) {
      case 401:
        break
      case 403:
        break
      case 404:
        break
      default:
      // showToast(error.message)
    }
    return Promise.reject(error.response)
  }
}

export default handleHTTPCode
