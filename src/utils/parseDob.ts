import { parse } from 'date-fns';

export function parseHpDob(s?: string | null): Date | null {
  if (!s) return null;
  const formats = ['dd-MM-yyyy', 'd-M-yyyy', 'dd/MM/yyyy', 'd/M/yyyy'];
  for (const f of formats) {
    const dt = parse(s, f, new Date());
    if (!Number.isNaN(dt.getTime())) return dt; 
  }
  return null; 
}
