export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h ${mins}m`
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

export function formatYear(dateString: string): string {
  return new Date(dateString).getFullYear().toString()
}

export function getRatingColor(rating: number): string {
  if (rating >= 8) return 'text-green-500'
  if (rating >= 6) return 'text-yellow-500'
  return 'text-red-500'
}

export function getRatingBgColor(rating: number): string {
  if (rating >= 8) return 'bg-green-500'
  if (rating >= 6) return 'bg-yellow-500'
  return 'bg-red-500'
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
