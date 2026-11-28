const krFormatter = new Intl.NumberFormat('nb-NO')

/** 1900 -> "kr 1 900" */
export function formatKr(amount: number): string {
  return `kr\u00A0${krFormatter.format(amount)}`
}

/** "90150437 / 97506944" -> ["90150437", "97506944"] */
export function splitPhones(value: string): string[] {
  return value
    .split('/')
    .map((part) => part.trim())
    .filter(Boolean)
}

/** "90150437" -> "901 50 437" */
export function formatPhone(value: string): string {
  const digits = value.replace(/\s/g, '')
  if (digits.length !== 8) return value
  return digits.replace(/(\d{3})(\d{2})(\d{3})/, '$1 $2 $3')
}
