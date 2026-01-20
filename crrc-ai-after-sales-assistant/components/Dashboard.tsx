import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AlertCircle, CheckCircle, Clock, TrendingUp, Activity, Server, FileText } from 'lucide-react';

const dataRepair = [
  { name: 'Mon', faults: 4, solved: 3 },
  { name: 'Tue', faults: 7, solved: 6 },
  { name: 'Wed', faults: 5, solved: 5 },
  { name: 'Thu', faults: 9, solved: 7 },
  { name: 'Fri', faults: 6, solved: 4 },
  { name: 'Sat', faults: 3, solved: 3 },
  { name: 'Sun', faults: 2, solved: 2 },
];

const dataTypes = [
  { name: 'Electrical', value: 40 },
  { name: 'Mechanical', value: 30 },
  { name: 'Software', value: 20 },
  { name: 'Hydraulic', value: 10 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-slate-800">Operational Overview</h2>
        <div className="text-sm text-slate-500">Last updated: Just now</div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
            <AlertCircle size={24} />
          </div>
          <div>
            <div className="text-slate-500 text-sm font-medium">Active Faults</div>
            <div className="text-2xl font-bold text-slate-800">12</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-green-50 rounded-lg text-green-600">
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="text-slate-500 text-sm font-medium">Resolved Today</div>
            <div className="text-2xl font-bold text-slate-800">8</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
            <TrendingUp size={24} />
          </div>
          <div>
            <div className="text-slate-500 text-sm font-medium">Finance Requests</div>
            <div className="text-2xl font-bold text-slate-800">¥1.2M</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-amber-50 rounded-lg text-amber-600">
            <Activity size={24} />
          </div>
          <div>
            <div className="text-slate-500 text-sm font-medium">System Health</div>
            <div className="text-2xl font-bold text-slate-800">98.5%</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Fault vs Resolution Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataRepair}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  cursor={{fill: '#f1f5f9'}}
                />
                <Bar dataKey="faults" name="New Faults" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="solved" name="Resolved" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Fault Category Distribution</h3>
          <div className="h-64 flex flex-col justify-center items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {dataTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 w-full mt-4">
              {dataTypes.map((entry, index) => (
                <div key={index} className="flex items-center text-xs text-slate-600">
                  <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: COLORS[index] }}></span>
                  {entry.name} ({entry.value}%)
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-slate-800">Recent Diagnostic Tasks</h3>
          <button className="text-blue-600 text-sm hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 text-slate-500 text-sm">
                <th className="pb-3 font-medium">Task ID</th>
                <th className="pb-3 font-medium">Device Type</th>
                <th className="pb-3 font-medium">Issue</th>
                <th className="pb-3 font-medium">AI Model</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 font-medium text-slate-700">#TR-2024-891</td>
                <td className="py-3 text-slate-600">CRH380B Traction</td>
                <td className="py-3 text-slate-600">Inverter Overheat</td>
                <td className="py-3 text-slate-600 flex items-center gap-1">
                   <Server size={14} className="text-blue-400" /> Gemini-Pro
                </td>
                <td className="py-3"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">Resolved</span></td>
                <td className="py-3 text-slate-500">10 mins ago</td>
              </tr>
              <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 font-medium text-slate-700">#TR-2024-892</td>
                <td className="py-3 text-slate-600">Bogie System</td>
                <td className="py-3 text-slate-600">Vibration Anomaly</td>
                <td className="py-3 text-slate-600 flex items-center gap-1">
                   <Server size={14} className="text-blue-400" /> Gemini-Flash
                </td>
                <td className="py-3"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">Diagnosing</span></td>
                <td className="py-3 text-slate-500">25 mins ago</td>
              </tr>
               <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                <td className="py-3 font-medium text-slate-700">#TR-2024-890</td>
                <td className="py-3 text-slate-600">Pantograph</td>
                <td className="py-3 text-slate-600">Wear detected</td>
                <td className="py-3 text-slate-600 flex items-center gap-1">
                   <Server size={14} className="text-blue-400" /> YOLO-v8
                </td>
                <td className="py-3"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">Pending Finance</span></td>
                <td className="py-3 text-slate-500">1 hour ago</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
