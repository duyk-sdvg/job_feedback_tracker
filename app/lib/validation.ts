export function isValidOptionalDate(date: unknown) {
  const regularStrIsoFormat = /^\d{4}\-\d{1,2}\-\d{1,2}$/;
  const regularStrEuFormat = /^\d{1,2}\.\d{1,2}\.\d{4}$/;
  if (date === null) return true;
  if (typeof date === "string") {
    const trimmedDate = date.trim();

    if (trimmedDate === "") return true;

    if (regularStrIsoFormat.test(trimmedDate)) {
      const [year, month, day] = trimmedDate.split("-");
      const checkDate = new Date(Number(year), Number(month) - 1, Number(day));
      if (
        checkDate.getFullYear() === Number(year) &&
        checkDate.getMonth() + 1 === Number(month) &&
        checkDate.getDate() === Number(day)
      ) {
        return true;
      }
    }
    if (regularStrEuFormat.test(trimmedDate)) {
      const [day, month, year] = trimmedDate.split(".");
      const checkDate = new Date(Number(year), Number(month) - 1, Number(day));
      if (
        checkDate.getFullYear() === Number(year) &&
        checkDate.getMonth() + 1 === Number(month) &&
        checkDate.getDate() === Number(day)
      ) {
        return true;
      }
    }
  }
  return false;
}

export function isValidOptionalSalary(salary: unknown) {
  const regularStrSalary = /^\d*$/;
  if (salary === null) return true;
  if (typeof salary !== "string") return false;
  const trimSalary = salary.trim();
  if (trimSalary === "") return true;
  if (regularStrSalary.test(trimSalary)) {
    return true;
  }
  return false;
}

export function isValidOptionalTime(time: unknown, date: unknown) {
  const regularStrTime = /^\d{1,2}\:\d{1,2}$/;
  if (time === null) return true;
  if (typeof time !== "string") return false;
  const trimTime = time.trim();
  if (trimTime === "") return true;
  if (regularStrTime.test(trimTime) && date !== null) {
    const [hour, minute] = trimTime.split(":");
    if (
      Number(hour) >= 0 &&
      Number(hour) < 24 &&
      Number(minute) < 60 &&
      Number(minute) >= 0
    )
      return true;
  }
  return false;
}
