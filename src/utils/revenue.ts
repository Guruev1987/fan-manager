// Revenue data utilities

export interface RevenueRecord {
  date: string;
  mfc: number;
  camsoda: number;
  chaturbate: number;
  stripchat: number;
  total: number;
  salary: number;
  paid: number;
  owed: number;
}

export function parseRevenueCSV(csvText: string): RevenueRecord[] {
  const lines = csvText.trim().split('\n');
  const records: RevenueRecord[] = [];

  // Skip header line
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const values = line.split(',');
    if (values.length < 6) continue;

    const date = values[0]?.trim();
    if (!date || date === '') continue;

    const record: RevenueRecord = {
      date,
      mfc: parseFloat(values[1]) || 0,
      camsoda: parseFloat(values[2]) || 0,
      chaturbate: parseFloat(values[3]) || 0,
      stripchat: parseFloat(values[4]) || 0,
      total: parseFloat(values[5]) || 0,
      salary: parseFloat(values[6]) || 0,
      paid: parseFloat(values[7]) || 0,
      owed: parseFloat(values[8]) || 0,
    };

    // Only add if has some data
    if (record.total > 0 || record.mfc > 0 || record.camsoda > 0 || record.chaturbate > 0 || record.stripchat > 0) {
      records.push(record);
    }
  }

  return records;
}

export function saveRevenueData(records: RevenueRecord[]): void {
  localStorage.setItem('revenueData', JSON.stringify(records));
}

export function loadRevenueData(): RevenueRecord[] {
  try {
    const data = localStorage.getItem('revenueData');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function calculateRevenueStats(records: RevenueRecord[]) {
  const totalRevenue = records.reduce((sum, r) => sum + r.total, 0);
  const totalSalary = records.reduce((sum, r) => sum + r.salary, 0);
  const totalPaid = records.reduce((sum, r) => sum + r.paid, 0);
  const totalOwed = records.reduce((sum, r) => sum + r.owed, 0);

  const workingDays = records.filter(r => r.total > 0).length;
  const avgPerDay = workingDays > 0 ? totalRevenue / workingDays : 0;

  const byPlatform = {
    mfc: records.reduce((sum, r) => sum + r.mfc, 0),
    camsoda: records.reduce((sum, r) => sum + r.camsoda, 0),
    chaturbate: records.reduce((sum, r) => sum + r.chaturbate, 0),
    stripchat: records.reduce((sum, r) => sum + r.stripchat, 0),
  };

  const bestDay = records.reduce((max, r) => r.total > max.total ? r : max, records[0] || { total: 0 });

  return {
    totalRevenue,
    totalSalary,
    totalPaid,
    totalOwed,
    workingDays,
    avgPerDay,
    byPlatform,
    bestDay,
  };
}
