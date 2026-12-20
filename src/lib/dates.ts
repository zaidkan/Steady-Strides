const eventDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

const calendarDate = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatEventDate(date: string): string {
  return eventDate.format(new Date(date));
}

export function formatCalendarDate(date: string): string {
  return calendarDate.format(new Date(date));
}
