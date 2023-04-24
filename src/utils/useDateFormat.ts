const months = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre'
]

export function useDateText(postDate: string) {
  const date = new Date(postDate)

  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}
