export const changeTheme = () => {
  let next = 'light'
  if (window && window.document) {
    const html = document.documentElement
    if (html) {
      const current = html.getAttribute('data-theme') || 'light'
      next = current === 'dark' ? 'light' : 'dark'
      html.setAttribute('data-theme', next)
      localStorage.setItem('theme', next)
    } else {
      console.warn('window or document is not defined')
    }
  } else {
    console.warn('window or document is not defined')
  }

  return next
}
