// ── NUMBER FORMATTERS ──────────────────────────────────────────────
export function formatPrice(value: number, decimals?: number): string {
  if (value >= 10000) return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (value >= 100) return value.toFixed(decimals ?? 2);
  if (value >= 1) return value.toFixed(decimals ?? 4);
  return value.toFixed(decimals ?? 5);
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}

export function formatCurrency(cents: number, currency: string = 'USD'): string {
  if (cents === 0) return 'Free';
  const amount = cents / 100;
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelativeTime(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}

export function formatNumber(num: number): string {
  if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toString();
}

// ── SIGNAL HELPERS ─────────────────────────────────────────────────
export function getSignalStatusColor(status: string): string {
  switch (status) {
    case 'Active': return 'text-[#00FF9F]';
    case 'Hit TP1':
    case 'Hit TP2':
    case 'Hit TP3': return 'text-[#00FF9F]';
    case 'Hit SL': return 'text-[#FF0A3E]';
    case 'Closed': return 'text-[#6B6B7B]';
    default: return 'text-[#6B6B7B]';
  }
}

export function getSignalStatusBg(status: string): string {
  switch (status) {
    case 'Active': return 'bg-[#00FF9F]/10 text-[#00FF9F] border border-[#00FF9F]/20';
    case 'Hit TP1':
    case 'Hit TP2':
    case 'Hit TP3': return 'bg-[#00FF9F]/10 text-[#00FF9F] border border-[#00FF9F]/20';
    case 'Hit SL': return 'bg-[#FF0A3E]/10 text-[#FF0A3E] border border-[#FF0A3E]/20';
    case 'Closed': return 'bg-[#3A3A4A]/30 text-[#6B6B7B] border border-[#3A3A4A]';
    default: return 'bg-[#3A3A4A]/30 text-[#6B6B7B] border border-[#3A3A4A]';
  }
}

export function getChangeColor(value: number): string {
  return value >= 0 ? 'text-[#00FF9F]' : 'text-[#FF0A3E]';
}

export function getChangeBg(value: number): string {
  return value >= 0 ? 'bg-[#00FF9F]/10' : 'bg-[#FF0A3E]/10';
}
