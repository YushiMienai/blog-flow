export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export const formatExcerpt = (text: string, length: number = 150): string => {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}
