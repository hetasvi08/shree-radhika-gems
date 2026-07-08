import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  BarChart3,
  Boxes,
  CheckCircle2,
  Download,
  Image as ImageIcon,
  Package,
  RefreshCw,
  Star,
  Trophy,
  CalendarRange,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import type { ComponentType } from 'react';
import type { RootState, AppDispatch } from '../../store';
import { fetchAnalytics } from '../../features/admin/analyticsSlice';

const GOLD = '#C9A227';
const BORDER = '#E5E7EB';
const TEXT = '#374151';
const MUTED = '#6B7280';

const PIE_COLORS = ['#C9A227', '#B89120', '#D4AF37', '#8A6D1F', '#E2C15E', '#F1E6C5'];

const rangeOptions = [
  { label: 'Last 3 months', value: '3m' },
  { label: 'Last 6 months', value: '6m' },
  { label: 'Last 12 months', value: '12m' },
];

type RangeValue = '3m' | '6m' | '12m';

type AnalyticsData = NonNullable<RootState['adminAnalytics']['data']>;

const StatSkeleton = () => (
  <div className="animate-pulse rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-3">
        <div className="h-4 w-24 rounded-full bg-gray-200" />
        <div className="h-8 w-20 rounded-full bg-gray-200" />
        <div className="h-3 w-16 rounded-full bg-gray-100" />
      </div>
      <div className="h-12 w-12 rounded-full bg-gray-100" />
    </div>
  </div>
);

const ChartSkeleton = ({ title }: { title: string }) => (
  <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
    <div className="mb-4 flex items-center justify-between">
      <div className="h-5 w-40 rounded-full bg-gray-200" />
      <div className="h-8 w-24 rounded-full bg-gray-100" />
    </div>
    <div className="h-[320px] animate-pulse rounded-[1.25rem] bg-gray-50" aria-label={title} />
  </div>
);

const escapeXml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value);
const tooltipFormatter = (value: unknown, label: string) => [
  formatNumber(Number(value ?? 0)),
  label,
] as [string, string];

const StatCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  accent = false,
}: {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: ComponentType<{ className?: string }>;
  accent?: boolean;
}) => (
  <div
    className={`rounded-[1.75rem] border p-6 shadow-sm transition-shadow hover:shadow-md ${
      accent ? 'border-[#E8D9A4] bg-gradient-to-br from-[#FFF9EA] to-white' : 'border-[#E5E7EB] bg-white'
    }`}
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[#6B7280]">{title}</p>
        <p className="mt-3 text-3xl font-semibold tracking-tight text-[#374151]">{value}</p>
        {subtitle ? <p className="mt-2 text-xs font-medium text-[#9CA3AF]">{subtitle}</p> : null}
      </div>
      <div className={`flex h-12 w-12 items-center justify-center rounded-full ${accent ? 'bg-[#C9A227]' : 'bg-[#F8F3E8]'}`}>
        <Icon className={`h-6 w-6 ${accent ? 'text-white' : 'text-[#C9A227]'}`} />
      </div>
    </div>
  </div>
);

const StatMetric = ({
  data,
  title,
  icon,
  accent = false,
}: {
  data: AnalyticsData;
  title: string;
  icon: ComponentType<{ className?: string }>;
  accent?: boolean;
}) => {
  const value =
    title === 'Total Products' ? data.totalProducts :
    title === 'Active Products' ? data.activeProducts :
    title === 'Out of Stock' ? data.outOfStock :
    title === 'Featured Products' ? data.featuredProducts :
    title === 'Best Sellers' ? data.bestSellers :
    data.lowStockProducts;

  const subtitle =
    title === 'Total Products' ? 'All active inventory records' :
    title === 'Active Products' ? `${formatNumber(Math.max(data.activeProducts - data.outOfStock, 0))} currently sellable` :
    title === 'Out of Stock' ? 'Needs immediate restocking' :
    title === 'Featured Products' ? 'Highlighted in collections' :
    title === 'Best Sellers' ? 'Top-performing SKUs' :
    'Reorder soon to avoid stockouts';

  return (
    <StatCard
      title={title}
      value={formatNumber(value)}
      subtitle={subtitle}
      icon={icon}
      accent={accent}
    />
  );
};

export const AnalyticsDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, loading, error } = useSelector((state: RootState) => state.adminAnalytics);
  const [range, setRange] = useState<RangeValue>('12m');
  const [lastSynced, setLastSynced] = useState<Date | null>(null);

  useEffect(() => {
    dispatch(fetchAnalytics({ range }));
  }, [dispatch, range]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      dispatch(fetchAnalytics({ range }));
      setLastSynced(new Date());
    }, 60000);

    return () => window.clearInterval(interval);
  }, [dispatch, range]);

  useEffect(() => {
    if (data) {
      setLastSynced(new Date());
    }
  }, [data]);

  const monthlyData = useMemo(() => {
    const source = data?.monthlyAdded ?? [];
    const limit = range === '3m' ? 3 : range === '6m' ? 6 : 12;

    return source
      .slice(-limit)
      .map((entry) => ({
        month: format(new Date(entry.date), 'MMM yy'),
        count: entry.count,
      }));
  }, [data, range]);

  const categoryData = useMemo(() => {
    return (data?.productsByCategory ?? []).map((entry) => ({
      name: entry.category || 'Uncategorized',
      value: entry.count,
    }));
  }, [data]);

  const stockData = useMemo(() => {
    if (!data) return [];
    const lowStockOnly = Math.max(data.stockReport.lowStock - data.stockReport.outOfStock, 0);
    const inStock = Math.max(data.totalProducts - data.stockReport.lowStock, 0);

    return [
      { name: 'In Stock', count: inStock },
      { name: 'Low Stock', count: lowStockOnly },
      { name: 'Out of Stock', count: data.stockReport.outOfStock },
    ];
  }, [data]);

  const currentData = data;

  const handleRetry = () => {
    dispatch(fetchAnalytics({ range }));
  };

  const handlePrintExport = () => {
    if (!currentData) return;

    const popup = window.open('', '_blank', 'width=1280,height=900');
    if (!popup) {
      toast.error('Popup blocked. Allow popups to export PDF.');
      return;
    }

    const rows = [
      { label: 'Total Products', value: currentData.totalProducts },
      { label: 'Active Products', value: currentData.activeProducts },
      { label: 'Out of Stock', value: currentData.outOfStock },
      { label: 'Featured Products', value: currentData.featuredProducts },
      { label: 'Best Sellers', value: currentData.bestSellers },
      { label: 'Low Stock Products', value: currentData.lowStockProducts },
    ];

    const categoryRows = currentData.productsByCategory
      .map((item) => `<tr><td>${escapeXml(item.category || 'Uncategorized')}</td><td>${formatNumber(item.count)}</td></tr>`)
      .join('');

    const monthlyRows = monthlyData
      .map((item) => `<tr><td>${escapeXml(item.month)}</td><td>${formatNumber(item.count)}</td></tr>`)
      .join('');

    popup.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>Analytics Dashboard Export</title>
          <style>
            body { font-family: Arial, sans-serif; color: #374151; margin: 0; padding: 32px; background: #fff; }
            .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
            .brand { color: #C9A227; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; font-size: 12px; }
            h1 { margin: 8px 0 0; font-size: 28px; }
            .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin: 24px 0; }
            .card { border: 1px solid #E5E7EB; border-radius: 20px; padding: 18px; background: #FAFAFA; }
            .card .label { font-size: 12px; color: #6B7280; text-transform: uppercase; letter-spacing: .08em; }
            .card .value { margin-top: 10px; font-size: 28px; font-weight: 700; }
            .section { margin-top: 28px; }
            .section h2 { font-size: 18px; margin: 0 0 12px; }
            table { width: 100%; border-collapse: collapse; }
            td, th { border-bottom: 1px solid #E5E7EB; padding: 10px 12px; text-align: left; }
            th { color: #6B7280; font-size: 12px; text-transform: uppercase; letter-spacing: .08em; }
            .footer { margin-top: 24px; color: #9CA3AF; font-size: 12px; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="brand">Gemstone Admin</div>
              <h1>Analytics Dashboard</h1>
              <div>Exported ${new Date().toLocaleString()}</div>
            </div>
            <div>${currentData.productsByCategory.length} categories</div>
          </div>

          <div class="grid">
            ${rows.map((row) => `
              <div class="card">
                <div class="label">${escapeXml(row.label)}</div>
                <div class="value">${formatNumber(row.value)}</div>
              </div>
            `).join('')}
          </div>

          <div class="section">
            <h2>Products by Category</h2>
            <table>
              <thead><tr><th>Category</th><th>Count</th></tr></thead>
              <tbody>${categoryRows || '<tr><td colspan="2">No data available</td></tr>'}</tbody>
            </table>
          </div>

          <div class="section">
            <h2>Monthly Product Additions</h2>
            <table>
              <thead><tr><th>Month</th><th>Added</th></tr></thead>
              <tbody>${monthlyRows || '<tr><td colspan="2">No data available</td></tr>'}</tbody>
            </table>
          </div>

          <div class="footer">Use your browser print dialog to save this report as PDF.</div>
        </body>
      </html>
    `);
    popup.document.close();
    popup.focus();
    window.setTimeout(() => popup.print(), 500);
  };

  const handleImageExport = () => {
    if (!currentData) return;

    const width = 1400;
    const rowHeight = 34;
    const categoryRows = currentData.productsByCategory.length;
    const monthlyRows = monthlyData.length;
    const height = 1120 + Math.max(categoryRows, monthlyRows) * rowHeight;

    const statCards = [
      { label: 'Total Products', value: currentData.totalProducts },
      { label: 'Active Products', value: currentData.activeProducts },
      { label: 'Out of Stock', value: currentData.outOfStock },
      { label: 'Featured Products', value: currentData.featuredProducts },
      { label: 'Best Sellers', value: currentData.bestSellers },
      { label: 'Low Stock Products', value: currentData.lowStockProducts },
    ];

    const categoryList = currentData.productsByCategory
      .map((entry, index) => {
        const y = 620 + index * rowHeight;
        const pct = currentData.totalProducts > 0 ? (entry.count / currentData.totalProducts) * 100 : 0;
        return `
          <text x="60" y="${y}" fill="#374151" font-size="20">${escapeXml(entry.category || 'Uncategorized')}</text>
          <text x="1180" y="${y}" fill="#374151" font-size="20" text-anchor="end">${formatNumber(entry.count)}</text>
          <rect x="1220" y="${y - 18}" width="120" height="14" rx="7" fill="#F8F3E8" />
          <rect x="1220" y="${y - 18}" width="${Math.max(Math.min(pct * 1.2, 120), 8)}" height="14" rx="7" fill="#C9A227" />
        `;
      })
      .join('');

    const monthlyList = monthlyData
      .map((entry, index) => {
        const y = 620 + index * rowHeight;
        return `
          <text x="60" y="${y}" fill="#374151" font-size="20">${escapeXml(entry.month)}</text>
          <text x="1180" y="${y}" fill="#374151" font-size="20" text-anchor="end">${formatNumber(entry.count)}</text>
        `;
      })
      .join('');

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <defs>
          <linearGradient id="cardBg" x1="0" x2="1">
            <stop offset="0%" stop-color="#FFF9EA" />
            <stop offset="100%" stop-color="#FFFFFF" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="#FFFFFF" />
        <text x="60" y="72" fill="#C9A227" font-size="18" font-weight="700" letter-spacing="2">GEMSTONE ADMIN</text>
        <text x="60" y="118" fill="#374151" font-size="40" font-weight="700">Analytics Dashboard</text>
        <text x="60" y="152" fill="#6B7280" font-size="18">Generated ${escapeXml(new Date().toLocaleString())}</text>

        ${statCards.map((card, index) => {
          const col = index % 3;
          const row = Math.floor(index / 3);
          const x = 60 + col * 440;
          const y = 200 + row * 130;
          return `
            <rect x="${x}" y="${y}" width="400" height="108" rx="24" fill="url(#cardBg)" stroke="#E5E7EB" />
            <text x="${x + 24}" y="${y + 34}" fill="#6B7280" font-size="14" font-weight="600">${escapeXml(card.label)}</text>
            <text x="${x + 24}" y="${y + 76}" fill="#374151" font-size="32" font-weight="700">${formatNumber(card.value)}</text>
            <circle cx="${x + 356}" cy="${y + 54}" r="24" fill="#C9A227" />
          `;
        }).join('')}

        <text x="60" y="490" fill="#374151" font-size="26" font-weight="700">Products by Category</text>
        <rect x="40" y="510" width="1320" height="280" rx="28" fill="#FAFAFA" stroke="#E5E7EB" />
        ${categoryList || '<text x="60" y="610" fill="#9CA3AF" font-size="18">No category data</text>'}

        <text x="60" y="860" fill="#374151" font-size="26" font-weight="700">Monthly Product Added</text>
        <rect x="40" y="880" width="1320" height="280" rx="28" fill="#FAFAFA" stroke="#E5E7EB" />
        ${monthlyList || '<text x="60" y="980" fill="#9CA3AF" font-size="18">No monthly data</text>'}
      </svg>
    `;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `analytics-dashboard-${Date.now()}.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const stockReport = stockData;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
            <BarChart3 className="h-4 w-4" />
            Product analytics
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#374151]">Analytics Dashboard</h1>
          <p className="mt-2 text-sm text-[#6B7280]">
            Monitor gemstone product performance, stock health, and category trends.
          </p>
          <p className="mt-2 text-xs text-[#9CA3AF]">
            {lastSynced ? `Last synced ${lastSynced.toLocaleTimeString()}` : 'Auto-refreshes every 60 seconds'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] bg-white p-1">
            {rangeOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setRange(option.value as RangeValue)}
                className={`rounded-[12px] px-4 py-2 text-sm font-medium transition-colors ${
                  range === option.value
                    ? 'bg-[#C9A227] text-white'
                    : 'text-[#6B7280] hover:bg-[#F8F3E8] hover:text-[#374151]'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <button
            onClick={handlePrintExport}
            disabled={!currentData}
            className="inline-flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F8F3E8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            Export PDF
          </button>

          <button
            onClick={handleImageExport}
            disabled={!currentData}
            className="inline-flex items-center gap-2 rounded-[14px] bg-[#C9A227] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B89120] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ImageIcon className="h-4 w-4" />
            Export Image
          </button>

          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-[14px] border border-[#E5E7EB] px-4 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F8F3E8]"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-[1.5rem] border border-red-200 bg-red-50 p-5 text-red-800">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">Unable to load analytics</p>
              <p className="text-sm">{error}</p>
            </div>
            <button
              onClick={handleRetry}
              className="inline-flex items-center justify-center rounded-[14px] bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Try again
            </button>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {loading && !currentData ? (
          <>
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
            <StatSkeleton />
          </>
        ) : currentData ? (
          <>
            <StatMetric data={currentData} title="Total Products" icon={Package} accent />
            <StatMetric data={currentData} title="Active Products" icon={CheckCircle2} accent />
            <StatMetric data={currentData} title="Out of Stock" icon={AlertTriangle} />
            <StatMetric data={currentData} title="Featured Products" icon={Star} accent />
            <StatMetric data={currentData} title="Best Sellers" icon={Trophy} />
            <StatMetric data={currentData} title="Low Stock Products" icon={Boxes} />
          </>
        ) : null}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {loading && !currentData ? (
          <>
            <ChartSkeleton title="Products by Category" />
            <ChartSkeleton title="Stock Report" />
            <div className="xl:col-span-2">
              <ChartSkeleton title="Monthly Product Added" />
            </div>
          </>
        ) : currentData ? (
          <>
            <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#374151]">Products by Category</h2>
                  <p className="text-sm text-[#6B7280]">Distribution across your catalog</p>
                </div>
                <span className="rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-semibold text-[#C9A227]">
                  {categoryData.length} categories
                </span>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={112}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => tooltipFormatter(value, 'Products') as any}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: `1px solid ${BORDER}`,
                      borderRadius: '12px',
                      color: TEXT,
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#374151]">Stock Report</h2>
                  <p className="text-sm text-[#6B7280]">Inventory health overview</p>
                </div>
                <div className="rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-semibold text-[#C9A227]">
                  Total stock: {formatNumber(currentData.stockReport.totalStock)}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={stockReport}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                  <XAxis dataKey="name" tick={{ fill: MUTED, fontSize: 12 }} />
                  <YAxis tick={{ fill: MUTED, fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => tooltipFormatter(value, 'Products') as any}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: `1px solid ${BORDER}`,
                      borderRadius: '12px',
                      color: TEXT,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="count" fill={GOLD} radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="xl:col-span-2 rounded-[1.75rem] border border-[#E5E7EB] bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-[#374151]">Monthly Product Added</h2>
                  <p className="text-sm text-[#6B7280]">New products added over time</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF5E7] px-3 py-1 text-xs font-semibold text-[#C9A227]">
                  <CalendarRange className="h-3.5 w-3.5" />
                  {rangeOptions.find((option) => option.value === range)?.label}
                </span>
              </div>
              <ResponsiveContainer width="100%" height={360}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                  <XAxis dataKey="month" tick={{ fill: MUTED, fontSize: 12 }} />
                  <YAxis tick={{ fill: MUTED, fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => tooltipFormatter(value, 'Products added') as any}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: `1px solid ${BORDER}`,
                      borderRadius: '12px',
                      color: TEXT,
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="count"
                    stroke={GOLD}
                    strokeWidth={3}
                    dot={{ r: 4, fill: GOLD, strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};
