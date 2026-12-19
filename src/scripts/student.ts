import { courses, schools } from '../data/school'

const timetableKey = 'gensokyo.schedule.v1'
const studentKey = 'gensokyo.card.v1'

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function schedule() {
  const saved = read(timetableKey)
  return courses.filter(c => Array.isArray(saved) && saved.includes(c.id))
}

export function toggleCourse(id: string) {
  const ids = schedule().map(c => c.id)
  const next = ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]
  return write(timetableKey, next)
}

export type Student = { name: string, school: string, number: string }
export function getCard(): Student | null {
  const data = read(studentKey) as Partial<Student> | null
  if (data && typeof data.name === 'string' && data.name.trim() && data.name.length <= 16 &&
      typeof data.number === 'string' && /^GS-\d{7}$/.test(data.number) &&
      schools.some(s => s.id === data.school)) return data as Student
  return null
}
export function saveCard(student: Student | null) {
  return write(studentKey, student)
}
export const storageError = '浏览器无法保存数据，请允许此网站使用本地存储后重试。'
