import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { analyzeSchedule } from '../services/geminiService';
import { BrainCircuit, Calendar } from 'lucide-react';

interface ScheduleProps {
  orders: Order[];
}

export const Schedule: React.FC<ScheduleProps> = ({ orders }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    setLoading(true);
    const result = await analyzeSchedule(orders);
    setAnalysis(result);
    setLoading(false);
  };

  // Group orders by date
  const groupedOrders = orders.reduce((acc, order) => {
    const date = order.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(order);
    return acc;
  }, {} as Record<string, Order[]>);

  // Sort dates
  const sortedDates = Object.keys(groupedOrders).sort();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Календарь Работ</h2>
        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50"
        >
          <BrainCircuit size={18} />
          {loading ? 'Анализирую...' : 'AI Анализ расписания'}
        </button>
      </div>

      {analysis && (
        <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 animate-fade-in">
          <h3 className="text-purple-900 font-bold mb-2">Совет помощника по планированию:</h3>
          <div className="text-gray-700 whitespace-pre-line">{analysis}</div>
        </div>
      )}

      <div className="space-y-8">
        {sortedDates.length === 0 ? (
           <div className="text-center py-12 text-gray-500">Нет запланированных работ.</div>
        ) : (
          sortedDates.map(date => (
            <div key={date}>
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px bg-gray-200 flex-1"></div>
                <h3 className="text-lg font-bold text-gray-500 flex items-center gap-2">
                  <Calendar size={18} />
                  {new Date(date).toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'long' })}
                </h3>
                <div className="h-px bg-gray-200 flex-1"></div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {groupedOrders[date]
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map(order => (
                  <div key={order.id} className={`flex items-start p-4 rounded-lg border-l-4 shadow-sm bg-white ${
                    order.status === OrderStatus.COMPLETED ? 'border-l-green-500 opacity-75' : 'border-l-blue-500'
                  }`}>
                    <div className="min-w-[80px] font-bold text-gray-800">{order.time}</div>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{order.title}</h4>
                      <p className="text-sm text-gray-600">{order.address}</p>
                      <span className="text-xs inline-block bg-gray-100 px-2 py-0.5 rounded mt-1 text-gray-500">
                        {order.type}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900">{order.price.toLocaleString('ru-RU')} ₽</div>
                      <div className={`text-xs font-medium ${
                        order.status === OrderStatus.COMPLETED ? 'text-green-600' : 'text-blue-600'
                      }`}>
                         {order.status === OrderStatus.COMPLETED ? 'Выполнено' : 'Активен'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};