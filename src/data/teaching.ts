import { readFile } from 'node:fs/promises';
import { parse } from 'csv-parse/sync';

interface TeachingRow {
  course: string;
  study_level: string;
  contact_hours: string;
}

interface SupervisionRow {
  dimension: 'activity' | 'level';
  category: string;
  td_equivalent_hours: string;
}

export interface TeachingSlice {
  label: string;
  hours: number;
}

function addHours(totals: Map<string, number>, key: string, value: string) {
  const hours = Number(value);
  if (!key || !value || !Number.isFinite(hours) || hours < 0) {
    throw new Error(`Invalid teaching hours for "${key}": "${value}"`);
  }
  totals.set(key, (totals.get(key) ?? 0) + hours);
}

export async function getTeachingCharts() {
  const [teachingCsv, supervisionCsv] = await Promise.all([
    readFile('public/data/teaching.csv', 'utf8'),
    readFile('public/data/teaching-supervision.csv', 'utf8'),
  ]);
  const options = { columns: true, bom: true, trim: true, skip_empty_lines: true };
  const teaching = parse<TeachingRow>(teachingCsv, options);
  const supervision = parse<SupervisionRow>(supervisionCsv, options);
  const totals = { activity: new Map<string, number>(), level: new Map<string, number>() };

  for (const row of teaching) {
    addHours(totals.activity, row.course, row.contact_hours);
    addHours(totals.level, row.study_level, row.contact_hours);
  }
  for (const row of supervision) {
    addHours(totals[row.dimension], row.category, row.td_equivalent_hours);
  }

  return {
    activity: Array.from(totals.activity, ([label, hours]): TeachingSlice => ({ label, hours })),
    level: Array.from(totals.level, ([label, hours]): TeachingSlice => ({ label, hours })),
  };
}
