import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Activity, TrendingUp, PieChart as PieChartIcon, Download, Calendar } from 'lucide-react';
import { TacticalCard, TacticalButton } from './TacticalComponents';

const data = [
  { name: 'Mon', threats: 4, activity: 2400 },
  { name: 'Tue', threats: 3, activity: 1398 },
  { name: 'Wed', threats: 2, activity: 9800 },
  { name: 'Thu', threats: 6, activity: 3908 },
  { name: 'Fri', threats: 8, activity: 4800 },
  { name: 'Sat', threats: 5, activity: 3800 },
  { name: 'Sun', threats: 4, activity: 4300 },
];

const pieData = [
  { name: 'Authorized', value: 400 },
  { name: 'Unauthorized', value: 300 },
  { name: 'Anomalous', value: 100 },
];

const COLORS = ['#00ffaa', '#00f1fe', '#ff3e3e'];

const HEATMAP_DATA = [
  45, 22, 15, 10, 8, 12, 30, 55, 78, 92, 88, 75,
  80, 85, 90, 72, 65, 58, 70, 82, 60, 48, 35, 28,
];

export const AnalyticsScreen = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-headline font-black tracking-widest text-white uppercase">Intelligence_Analytics</h1>
        <div className="flex gap-3">
          <TacticalButton variant="ghost" className="text-[10px] py-2">
            <Calendar className="w-3 h-3 mr-2" />
            Last 7 Days
          </TacticalButton>
          <TacticalButton variant="primary" className="text-[10px] py-2">
            <Download className="w-3 h-3 mr-2" />
            Generate Report
          </TacticalButton>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          <TacticalCard title="THREAT_DETECTION_VOLUME" icon={TrendingUp} className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#ffffff40" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#ffffff40" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0c', border: '1px solid #ffffff10', fontSize: '10px' }}
                  itemStyle={{ color: '#00ffaa' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="threats" 
                  stroke="#00ffaa" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#00ffaa' }}
                  activeDot={{ r: 6, fill: '#00ffaa', stroke: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </TacticalCard>
        </div>

        <div className="col-span-12 lg:col-span-4">
          <TacticalCard title="EVENT_CLASSIFICATION" icon={PieChartIcon} className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0c', border: '1px solid #ffffff10', fontSize: '10px' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {pieData.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-[10px] font-mono">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2" style={{ backgroundColor: COLORS[i] }}></div>
                    <span className="text-text-dim uppercase">{item.name}</span>
                  </div>
                  <span className="text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </TacticalCard>
        </div>

        <div className="col-span-12">
          <TacticalCard title="NODE_ACTIVITY_HEATMAP" icon={Activity}>
            <div className="h-48 flex items-end gap-2">
              {HEATMAP_DATA.map((height, i) => (
                <div key={i} className="flex-1 flex flex-col gap-1">
                  <div className="flex-1 bg-surface-high relative group">
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-secondary-glow/40 group-hover:bg-secondary-glow transition-all"
                      style={{ height: `${height}%` }}
                    ></div>
                  </div>
                  <span className="text-[8px] font-mono text-text-dim/40 text-center">{i}h</span>
                </div>
              ))}
            </div>
          </TacticalCard>
        </div>
      </div>
    </div>
  );
};
