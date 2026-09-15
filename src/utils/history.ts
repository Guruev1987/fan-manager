interface HistoryItem {
  id: string;
  timestamp: number;
  type: 'today' | 'fan' | 'break';
  content: string;
  context?: string;
  favorite: boolean;
}

export function addToHistory(
  type: 'today' | 'fan' | 'break',
  content: string,
  context?: string
): void {
  try {
    const data = localStorage.getItem('generationHistory');
    const history: HistoryItem[] = data ? JSON.parse(data) : [];

    const newItem: HistoryItem = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      type,
      content,
      context,
      favorite: false,
    };

    // Add to beginning
    history.unshift(newItem);

    // Keep only last 500 items
    if (history.length > 500) {
      history.splice(500);
    }

    localStorage.setItem('generationHistory', JSON.stringify(history));
  } catch (e) {
    console.error('Failed to save to history:', e);
  }
}
