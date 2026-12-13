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
      console.log(
        checkDate.getFullYear(),
        checkDate.getMonth(),
        checkDate.getDate(),
        trimmedDate,
      );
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