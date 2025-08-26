import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
  ResponsiveContainer,
  Label,
} from 'recharts';
import type { House } from '../types/hp';
import type {
  ValueType,
  NameType,
  Payload,
} from 'recharts/types/component/DefaultTooltipContent';

export type ChartPoint = {
  house: Exclude<House, ''>; 
  label: string;            
  count: number;            
};

const COLORS: Record<Exclude<House, ''>, string> = {
  Gryffindor: '#d32f2f',
  Slytherin: '#388e3c',
  Ravenclaw: '#1976d2',
  Hufflepuff: '#fbc02d',
};

type PolarViewBoxLike = { cx: number; cy: number };
function hasPolarCoords(vb: unknown): vb is PolarViewBoxLike {
  return typeof vb === 'object' && vb !== null && 'cx' in vb && 'cy' in vb;
}

function toPrimitive(v: ValueType): string | number | undefined {
  if (typeof v === 'string' || typeof v === 'number') return v;
  if (Array.isArray(v)) {
    const first = v[0];
    if (typeof first === 'string' || typeof first === 'number') return first;
  }
  return undefined;
}

function hasNumericCount(x: unknown): x is { count: number } {
  if (typeof x !== 'object' || x === null) return false;
  if (!('count' in x)) return false;
  const c = (x as { count?: unknown }).count;
  return typeof c === 'number';
}

type PieDatum = ChartPoint & { value: number }; 

export default function HousesChart({ data }: { data: ChartPoint[] }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const pieData: PieDatum[] = data.map((d) => ({
    ...d,
    value: d.count === 0 ? 0.0001 : d.count,
  }));
  const tooltipFormatter = (
    value: ValueType,
    _name: NameType,
    item: Payload<ValueType, NameType>
  ) => {
    const payloadUnknown: unknown = (item as { payload?: unknown }).payload;
    const real: number | string | undefined = hasNumericCount(payloadUnknown)
      ? payloadUnknown.count
      : toPrimitive(value);
    return `${real ?? ''} студентов`;
  };

  return (
    <div style={{ width: '100%', height: 420 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={pieData}
            dataKey="value"   
            nameKey="label"    
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={120}
            stroke="#fff"
            strokeWidth={2}
            minAngle={2}    
          >
            {pieData.map((d) => (
              <Cell key={d.house} fill={COLORS[d.house]} />
            ))}
            <Label
              position="center"
              content={(props: { viewBox?: unknown }) => {
                if (!hasPolarCoords(props.viewBox) || total === 0) return null;
                const { cx, cy } = props.viewBox;
                return (
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{ fontSize: 16, fontWeight: 600 }}
                  >
                    {total}
                  </text>
                );
              }}
            />
          </Pie>
          <Tooltip formatter={tooltipFormatter} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
