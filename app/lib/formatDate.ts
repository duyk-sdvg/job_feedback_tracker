export function formatDate(date: string) {
  if (date.includes("-")) return date;
  if (date.includes(".")) {
    const [day, mount, year] = date.split(".");
    return `${year}-${mount}-${day}`;
  }
}
