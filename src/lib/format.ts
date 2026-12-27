const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(value: string): string {
  const [year, month] = value.split('-');
  return month ? `${months[Number(month) - 1]} ${year}` : year;
}

/** "2020-10", "2023-10" gives "Oct 2020 to Oct 2023"; no end gives "Since ..." */
export function formatPeriod(start?: string, end?: string): string {
  if (!start) return '';
  return end ? `${formatDate(start)} to ${formatDate(end)}` : `Since ${formatDate(start)}`;
}

type Dated = { data: { start?: string; end?: string } };

/** Most recent end date first. Ongoing entries use their start date; undated ones go last. */
export function byMostRecent(a: Dated, b: Dated): number {
  const key = ({ data }: Dated) => data.end ?? data.start ?? '';
  return key(b).localeCompare(key(a));
}

export const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;
