/** The Christmas look shows from 1 December to 6 January, then switches itself off. */
function isChristmasSeason(date: Date) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

export const CHRISTMAS = isChristmasSeason(new Date());
