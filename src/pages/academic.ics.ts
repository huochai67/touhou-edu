import { terms } from '../data/calendar'

// All-day iCalendar events have an exclusive end date.
function stamp(date: string, plusDays = 0) {
  const day = new Date(date + 'T00:00:00Z')
  day.setUTCDate(day.getUTCDate() + plusDays)
  return day.toISOString().slice(0,10).replaceAll('-', '')
}
export function GET() {
  const dates = terms.flatMap(term => term.events.flatMap(event => [
    'BEGIN:VEVENT',
    'UID:' + stamp(event.date) + '@touhou.edu.kg',
    'DTSTAMP:20261201T000000Z',
    'DTSTART;VALUE=DATE:' + stamp(event.date),
    'DTEND;VALUE=DATE:' + stamp(event.end ?? event.date, 1),
    'SUMMARY:幻想乡大学 · ' + event.name,
    'LOCATION:' + event.place,
    'END:VEVENT',
  ]))
  const cal = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Gensokyo University//Calendar//ZH',
    'X-WR-CALNAME:幻想乡大学同人校历', ...dates, 'END:VCALENDAR', '',
  ].join('\r\n')
  return new Response(cal, { headers: { 'Content-Type':'text/calendar; charset=utf-8' } })
}
