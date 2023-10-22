// TODO: use getMonthsByRange instead of usages dataRange and then delete this file
export const dateRange = (from, to) => {
  const result = [];

  let start = new Date(from);
  const end = new Date(to);

  while (start <= end) {
      const m = ((start.getMonth()+1)>=10)?(start.getMonth()+1):`0${start.getMonth()+1}`;
      const d = ((start.getDate())>=10)? (start.getDate()) : `0${start.getDate()}`;
      const y = start.getFullYear();
      const date = `${y}-${m}-${d}`;

      result.push(date);

      start = new Date(start.setMonth(start.getMonth() + 1));
  }

  return result;
}