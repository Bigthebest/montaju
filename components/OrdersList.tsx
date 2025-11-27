import React from 'react';
import { Order, OrderStatus } from '../types';
import { MapPin, Calendar, Users, Edit2, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface OrdersListProps {
  orders: Order[];
  onEdit: (order: Order) => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({ orders, onEdit }) => {
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: return 'bg-green-100 text-green-700 border-green-200';
      case OrderStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-700 border-blue-200';
      case OrderStatus.PENDING: return 'bg-amber-100 text-amber-700 border-amber-200';
      case OrderStatus.CANCELLED: return 'bg-gray-100 text-gray-500 border-gray-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED: return <CheckCircle size={16} />;
      case OrderStatus.IN_PROGRESS: return <Clock size={16} />;
      case OrderStatus.PENDING: return <AlertCircle size={16} />;
      default: return null;
    }
  };

  const sortedOrders = [...orders].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Все заказы</h2>
      
      {sortedOrders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">Заказов пока нет. Создайте первый!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {sortedOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative group">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 w-fit ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status === OrderStatus.PENDING && 'Ожидает'}
                      {order.status === OrderStatus.IN_PROGRESS && 'В работе'}
                      {order.status === OrderStatus.COMPLETED && 'Завершено'}
                      {order.status === OrderStatus.CANCELLED && 'Отменено'}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">ID: {order.id.slice(0,6)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{order.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                    <div className="flex items-center gap-1">
                      <MapPin size={16} className="text-gray-400" />
                      {order.address}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={16} className="text-gray-400" />
                      {new Date(order.date).toLocaleDateString('ru-RU')} в {order.time}
                    </div>
                     <div className="flex items-center gap-1">
                      <Users size={16} className="text-gray-400" />
                      {order.assignedWorkerIds.length} / {order.workersRequired} раб.
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-gray-500">
                      <span className="font-semibold">{order.type}</span>
                      {order.notes && <span className="mx-2 text-gray-300">|</span>}
                      {order.notes && <span className="italic truncate">{order.notes}</span>}
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 pt-4 md:pt-0 mt-2 md:mt-0">
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{order.price.toLocaleString('ru-RU')} ₽</div>
                    <div className="text-xs text-gray-400">Сумма заказа</div>
                  </div>
                  <button 
                    onClick={() => onEdit(order)}
                    className="p-2 bg-gray-50 hover:bg-blue-50 text-gray-600 hover:text-blue-600 rounded-lg transition-colors"
                  >
                    <Edit2 size={20} />
                  </button>
                </div>
              </div>
              
              {order.aiPlan && (
                  <div className="mt-4 pt-3 border-t border-dashed border-gray-200">
                      <p className="text-xs text-blue-500 font-semibold mb-1">AI План сгенерирован</p>
                      <p className="text-xs text-gray-500 line-clamp-1">{order.aiPlan}</p>
                  </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};