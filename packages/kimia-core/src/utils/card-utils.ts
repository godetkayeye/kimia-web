export const exportCardToken = (url: string, spl = '/') => {
  const parts = url.split(spl)
  return parts[parts.length - 1]
}
