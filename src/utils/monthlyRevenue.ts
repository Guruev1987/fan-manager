// Monthly revenue utilities

export interface MonthlyRevenue {
  month: string;
  year: number;
  totalRevenue: number;
  yourShare: number;
}

export function parseMonthlyData(markdownTable: string): MonthlyRevenue[] {
  const lines = markdownTable.trim().split('\n');
  const records: MonthlyRevenue[] = [];

  // Skip header and separator lines
  for (let i = 2; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.includes('Итого') || line.includes('неполный')) continue;

    // Parse markdown table row
    const parts = line.split('|').map(p => p.trim()).filter(p => p);
    if (parts.length < 3) continue;

    const monthYear = parts[0];
    const totalRevenue = parseFloat(parts[1].replace(/\s/g, '')) || 0;
    const yourShare = parseFloat(parts[2].replace(/\s/g, '').replace(',', '.')) || 0;

    // Parse month and year
    const monthMatch = monthYear.match(/([А-Яа-я]+)\s+(\d{4})/);
    if (!monthMatch) continue;

    const monthName = monthMatch[1];
    const year = parseInt(monthMatch[2]);

    // Convert Russian month name to number
    const monthMap: Record<string, number> = {
      'Январь': 1, 'Февраль': 2, 'Март': 3, 'Апрель': 4,
      'Май': 5, 'Июнь': 6, 'Июль': 7, 'Август': 8,
      'Сентябрь': 9, 'Октябрь': 10, 'Ноябрь': 11, 'Декабрь': 12
    };

    const month = monthMap[monthName];
    if (!month) continue;

    records.push({
      month: `${monthName} ${year}`,
      year,
      totalRevenue,
      yourShare
    });
  }

  return records;
}

export function saveMonthlyData(records: MonthlyRevenue[]): void {
  localStorage.setItem('monthlyRevenue', JSON.stringify(records));
}

export function loadMonthlyData(): MonthlyRevenue[] {
  try {
    const data = localStorage.getItem('monthlyRevenue');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function calculateMonthlyStats(records: MonthlyRevenue[]) {
  const totalRevenue = records.reduce((sum, r) => sum + r.totalRevenue, 0);
  const totalShare = records.reduce((sum, r) => sum + r.yourShare, 0);
  const avgRevenue = records.length > 0 ? totalRevenue / records.length : 0;
  const avgShare = records.length > 0 ? totalShare / records.length : 0;

  const bestMonth = records.reduce((max, r) => r.totalRevenue > max.totalRevenue ? r : max, records[0] || { totalRevenue: 0 });
  const worstMonth = records.reduce((min, r) => r.totalRevenue < min.totalRevenue ? r : min, records[0] || { totalRevenue: Infinity });

  // Group by year
  const byYear: Record<number, { revenue: number; share: number; count: number }> = {};
  records.forEach(r => {
    if (!byYear[r.year]) {
      byYear[r.year] = { revenue: 0, share: 0, count: 0 };
    }
    byYear[r.year].revenue += r.totalRevenue;
    byYear[r.year].share += r.yourShare;
    byYear[r.year].count++;
  });

  // Calculate trend (last 6 months vs previous 6 months)
  const sortedRecords = [...records].sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    const monthA = parseInt(a.month.split(' ')[0]);
    const monthB = parseInt(b.month.split(' ')[0]);
    return monthA - monthB;
  });

  const recent6 = sortedRecords.slice(-6);
  const previous6 = sortedRecords.slice(-12, -6);

  const recentAvg = recent6.length > 0 ? recent6.reduce((sum, r) => sum + r.totalRevenue, 0) / recent6.length : 0;
  const previousAvg = previous6.length > 0 ? previous6.reduce((sum, r) => sum + r.totalRevenue, 0) / previous6.length : 0;
  const trend = previousAvg > 0 ? ((recentAvg - previousAvg) / previousAvg) * 100 : 0;

  return {
    totalRevenue,
    totalShare,
    avgRevenue,
    avgShare,
    bestMonth,
    worstMonth,
    byYear,
    trend,
    recentAvg,
    previousAvg
  };
}
