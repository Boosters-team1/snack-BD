/** Asia/Seoul 기준 연·월 (legacy getDateForBudget 대체) */
export function getDateForBudget(now = new Date()) {
  const parts = (d: Date) => {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
    });
    const mapped = Object.fromEntries(
      formatter.formatToParts(d).map((p) => [p.type, p.value]),
    );
    return { year: mapped.year, month: mapped.month };
  };

  const current = parts(now);
  const prevDate = new Date(now);
  prevDate.setDate(15);
  prevDate.setMonth(prevDate.getMonth() - 1);
  const previous = parts(prevDate);
  const prevYearDate = new Date(now);
  prevYearDate.setFullYear(prevYearDate.getFullYear() - 1);
  const previousYear = parts(prevYearDate).year;

  return {
    year: current.year,
    month: current.month,
    previousYear,
    previousMonth: previous.month,
  };
}
