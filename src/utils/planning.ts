// Planning utilities based on historical data

import { MonthlyRevenue } from './monthlyRevenue';

export interface PlanningForecast {
  month: string;
  year: number;
  predictedRevenue: number;
  confidence: number; // 0-100
  recommendation: string;
}

export interface SeasonalPattern {
  month: number; // 1-12
  avgRevenue: number;
  trend: 'up' | 'down' | 'stable';
  strength: number; // 0-100
}

export function analyzeSeasonalPatterns(records: MonthlyRevenue[]): SeasonalPattern[] {
  const patterns: SeasonalPattern[] = [];
  
  for (let month = 1; month <= 12; month++) {
    const monthData = records.filter(r => {
      const monthName = r.month.split(' ')[0];
      const monthMap: Record<string, number> = {
        'Январь': 1, 'Февраль': 2, 'Март': 3, 'Апрель': 4,
        'Май': 5, 'Июнь': 6, 'Июль': 7, 'Август': 8,
        'Сентябрь': 9, 'Октябрь': 10, 'Ноябрь': 11, 'Декабрь': 12
      };
      return monthMap[monthName] === month;
    });

    if (monthData.length === 0) continue;

    const avgRevenue = monthData.reduce((sum, r) => sum + r.totalRevenue, 0) / monthData.length;
    
    // Calculate trend (compare last 2 years if available)
    const recentYears = monthData.filter(r => r.year >= 2025);
    const olderYears = monthData.filter(r => r.year < 2025);
    
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (recentYears.length > 0 && olderYears.length > 0) {
      const recentAvg = recentYears.reduce((sum, r) => sum + r.totalRevenue, 0) / recentYears.length;
      const olderAvg = olderYears.reduce((sum, r) => sum + r.totalRevenue, 0) / olderYears.length;
      
      if (recentAvg > olderAvg * 1.05) trend = 'up';
      else if (recentAvg < olderAvg * 0.95) trend = 'down';
    }

    // Calculate strength (consistency)
    const variance = monthData.reduce((sum, r) => sum + Math.pow(r.totalRevenue - avgRevenue, 2), 0) / monthData.length;
    const stdDev = Math.sqrt(variance);
    const strength = Math.max(0, 100 - (stdDev / avgRevenue) * 100);

    patterns.push({
      month,
      avgRevenue: Math.round(avgRevenue),
      trend,
      strength: Math.round(strength)
    });
  }

  return patterns;
}

export function generateForecast(
  records: MonthlyRevenue[],
  monthsAhead: number = 3
): PlanningForecast[] {
  const forecasts: PlanningForecast[] = [];
  const patterns = analyzeSeasonalPatterns(records);
  
  // Calculate overall trend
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
  const trendFactor = previousAvg > 0 ? recentAvg / previousAvg : 1;

  // Get current date
  const now = new Date();
  let currentMonth = now.getMonth() + 1;
  let currentYear = now.getFullYear();

  const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 
                      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];

  for (let i = 0; i < monthsAhead; i++) {
    const pattern = patterns.find(p => p.month === currentMonth);
    
    if (pattern) {
      // Base prediction on seasonal pattern
      let predictedRevenue = pattern.avgRevenue;
      
      // Apply trend factor
      predictedRevenue = predictedRevenue * trendFactor;
      
      // Calculate confidence based on pattern strength and data availability
      const dataPoints = records.filter(r => {
        const monthName = r.month.split(' ')[0];
        const monthMap: Record<string, number> = {
          'Январь': 1, 'Февраль': 2, 'Март': 3, 'Апрель': 4,
          'Май': 5, 'Июнь': 6, 'Июль': 7, 'Август': 8,
          'Сентябрь': 9, 'Октябрь': 10, 'Ноябрь': 11, 'Декабрь': 12
        };
        return monthMap[monthName] === currentMonth;
      }).length;
      
      const confidence = Math.min(100, (pattern.strength * 0.7) + (dataPoints * 5));

      // Generate recommendation
      let recommendation = '';
      if (pattern.trend === 'up') {
        recommendation = '📈 Растущий месяц - увеличь активность';
      } else if (pattern.trend === 'down') {
        recommendation = '📉 Падающий месяц - сфокусируйся на удержании';
      } else {
        recommendation = '➡️ Стабильный месяц - поддерживай текущий уровень';
      }

      if (confidence < 50) {
        recommendation += ' (низкая уверенность)';
      }

      forecasts.push({
        month: `${monthNames[currentMonth - 1]} ${currentYear}`,
        year: currentYear,
        predictedRevenue: Math.round(predictedRevenue),
        confidence: Math.round(confidence),
        recommendation
      });
    }

    // Move to next month
    currentMonth++;
    if (currentMonth > 12) {
      currentMonth = 1;
      currentYear++;
    }
  }

  return forecasts;
}

export function generatePlanningTips(records: MonthlyRevenue[]): string[] {
  const tips: string[] = [];
  const patterns = analyzeSeasonalPatterns(records);
  
  // Find best and worst months
  const bestMonth = patterns.reduce((max, p) => p.avgRevenue > max.avgRevenue ? p : max, patterns[0]);
  const worstMonth = patterns.reduce((min, p) => p.avgRevenue < min.avgRevenue ? p : min, patterns[0]);
  
  const monthNames = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 
                      'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];

  tips.push(`🏆 Твой лучший месяц - ${monthNames[bestMonth.month - 1]} (средний доход $${bestMonth.avgRevenue.toLocaleString()})`);
  tips.push(`📉 Самый слабый месяц - ${monthNames[worstMonth.month - 1]} (средний доход $${worstMonth.avgRevenue.toLocaleString()})`);

  // Find strong months (high consistency)
  const strongMonths = patterns.filter(p => p.strength > 70);
  if (strongMonths.length > 0) {
    const monthList = strongMonths.map(p => monthNames[p.month - 1]).join(', ');
    tips.push(`💪 Самые стабильные месяцы: ${monthList} - планируй заранее`);
  }

  // Calculate yearly trend
  const yearlyData: Record<number, number[]> = {};
  records.forEach(r => {
    if (!yearlyData[r.year]) yearlyData[r.year] = [];
    yearlyData[r.year].push(r.totalRevenue);
  });

  const years = Object.keys(yearlyData).map(Number).sort();
  if (years.length >= 2) {
    const lastYear = yearlyData[years[years.length - 1]].reduce((a, b) => a + b, 0);
    const prevYear = yearlyData[years[years.length - 2]].reduce((a, b) => a + b, 0);
    const change = ((lastYear - prevYear) / prevYear) * 100;
    
    if (change > 0) {
      tips.push(`📈 Годовой рост: +${change.toFixed(1)}% - продолжай в том же духе!`);
    } else {
      tips.push(`📉 Годовой спад: ${change.toFixed(1)}% - проанализируй стратегию`);
    }
  }

  // Average monthly income
  const avgMonthly = records.reduce((sum, r) => sum + r.totalRevenue, 0) / records.length;
  tips.push(`💰 Средний месячный доход: $${Math.round(avgMonthly).toLocaleString()} - используй как базу для планирования`);

  return tips;
}
