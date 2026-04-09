import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { WeightEntry } from '../../../types/workout';
import { parseDate } from '../../../utils/calculations';

interface WeightChartProps {
  entries: WeightEntry[];
}

const formatXAxis = (dateStr: string): string => {
  const d = parseDate(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()}`;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const d = parseDate(label);
    const dateStr = `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
    return (
      <div style={{
        background: '#1a1a1a',
        border: '1px solid #333',
        borderRadius: 6,
        padding: '8px 12px',
        fontSize: 13,
        color: '#e0e0e0',
      }}>
        <div style={{ color: '#888', marginBottom: 2, fontSize: 11 }}>{dateStr}</div>
        <div style={{ color: '#27eab6', fontWeight: 600 }}>
          {payload[0].value} {payload[0].payload.unit}
        </div>
      </div>
    );
  }
  return null;
};

const WeightChart = ({ entries }: WeightChartProps) => {
  // Sort by date, take last 60 entries
  const sorted = [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-60);

  if (sorted.length < 2) {
    return (
      <div style={{
        height: 180,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#444',
        fontSize: 13,
        border: '1px dashed #222',
        borderRadius: 10,
      }}>
        记录至少 2 天体重后显示趋势图
      </div>
    );
  }

  const weights = sorted.map(e => e.weight);
  const minW = Math.min(...weights);
  const maxW = Math.max(...weights);
  const padding = Math.max((maxW - minW) * 0.3, 1);

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={sorted} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis
          dataKey="date"
          tickFormatter={formatXAxis}
          tick={{ fill: '#666', fontSize: 11 }}
          axisLine={{ stroke: '#2a2a2a' }}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          domain={[minW - padding, maxW + padding]}
          tick={{ fill: '#666', fontSize: 11 }}
          axisLine={{ stroke: '#2a2a2a' }}
          tickLine={false}
          tickFormatter={v => v.toFixed(1)}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="weight"
          stroke="#27eab6"
          strokeWidth={2}
          dot={{ fill: '#27eab6', r: 3, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: '#27eab6' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default WeightChart;
