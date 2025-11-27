import React, { useMemo } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Order, OrderStatus } from '../types';
import { TrendingUp, AlertCircle, Clock, CheckCircle, Calendar } from 'lucide-react';

interface DashboardProps {
  orders: Order[];
  onNavigateToOrder: (orderId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ orders, onNavigateToOrder }) => {
  
  const stats = useMemo(() => {
    const total = orders.reduce((acc, curr) => acc + curr.price, 0);
    const completed = orders.filter(o => o.status === OrderStatus.COMPLETED).length;
    const pending = orders.filter(o => o.status === OrderStatus.PENDING).length;
    const inProgress = orders.filter(o => o.status === OrderStatus.IN_PROGRESS).length;
    
    // Nearest order logic
    const now = new Date();
    const futureOrders = orders
      .filter(o => o.status !== OrderStatus.COMPLETED && o.status !== OrderStatus.CANCELLED)
      .filter(o => new Date(o.date) >= new Date(now.setHours(0,0,0,0)))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return { total, completed, pending, inProgress, nearest: futureOrders[0] };
  }, [orders]);

  const typeData = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach(o => {
      counts[o.type] = (counts[o.type] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Обзор Деятельности</h1>
        <span className="text-sm text-gray-500">{new Date().toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Выручка (всего)</p>
              <h3 className="text-2xl font-bold text-gray-900">{stats.total.toLocaleString('ru-RU')} ₽</h3>
            </div>
            <div className="p-3 bg-green-100 rounded-full text-green-600">
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">В работе</p>
              <h3 className="text-2xl font-bold text-gray-900">{stats.inProgress}</h3>
            </div>
            <div className="p-3 bg-blue-100 rounded-full text-blue-600">
              <Clock size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Ожидают</p>
              <h3 className="text-2xl font-bold text-gray-900">{stats.pending}</h3>
            </div>
            <div className="p-3 bg-amber-100 rounded-full text-amber-600">
              <AlertCircle size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Завершено</p>
              <h3 className="text-2xl font-bold text-gray-900">{stats.completed}</h3>
            </div>
            <div className="p-3 bg-purple-100 rounded-full text-purple-600">
              <CheckCircle size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nearest Order Alert */}
        <div className="lg:col-span-2 bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl shadow-lg p-6 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-2">Ближайший монтаж</h2>
            {stats.nearest ? (
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-blue-100">
                  <Calendar size={18} />
                  <span className="font-medium">
                    {new Date(stats.nearest.date).toLocaleDateString('ru-RU')} в {stats.nearest.time}
                  </span>
                </div>
                <h3 className="text-2xl font-bold">{stats.nearest.title}</h3>
                <p className="text-blue-100">{stats.nearest.type} • {stats.nearest.address}</p>
                <div className="mt-4">
                  <span className="inline-block bg-white text-blue-900 px-3 py-1 rounded-full text-sm font-bold">
                    {stats.nearest.price.toLocaleString('ru-RU')} ₽
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-blue-100">На ближайшее время запланированных работ нет. Отличный повод найти новых клиентов!</p>
            )}
          </div>
          {/* Decorative Circle */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full"></div>
        </div>

        {/* Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
            <h3 className="text-lg font-bold text-gray-800 mb-4 self-start">Типы работ</h3>
            <div className="w-full h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={typeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {typeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-gray-500 mt-2 justify-center">
                {typeData.map((entry, index) => (
                    <div key={entry.name} className="flex items-center space-x-1">
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                        <span>{entry.name}</span>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};