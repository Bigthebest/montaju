import React, { useState, useEffect } from 'react';
import { X, Save, Wand2 } from 'lucide-react';
import { Order, OrderStatus, WorkType, Worker } from '../types';
import { generateInstallationPlan } from '../services/geminiService';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (order: Order) => void;
  workers: Worker[];
  initialOrder?: Order | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, onSave, workers, initialOrder }) => {
  const [formData, setFormData] = useState<Partial<Order>>({
    title: '',
    address: '',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    price: 0,
    type: WorkType.PVC_FILM,
    status: OrderStatus.PENDING,
    notes: '',
    workersRequired: 1,
    assignedWorkerIds: [],
    aiPlan: ''
  });

  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (initialOrder) {
      setFormData(initialOrder);
    } else {
      setFormData({
        id: crypto.randomUUID(),
        title: '',
        address: '',
        date: new Date().toISOString().split('T')[0],
        time: '09:00',
        price: 0,
        type: WorkType.PVC_FILM,
        status: OrderStatus.PENDING,
        notes: '',
        workersRequired: 1,
        assignedWorkerIds: [],
        aiPlan: ''
      });
    }
  }, [initialOrder, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'workersRequired' ? Number(value) : value
    }));
  };

  const handleWorkerToggle = (workerId: string) => {
    setFormData(prev => {
      const current = prev.assignedWorkerIds || [];
      if (current.includes(workerId)) {
        return { ...prev, assignedWorkerIds: current.filter(id => id !== workerId) };
      } else {
        return { ...prev, assignedWorkerIds: [...current, workerId] };
      }
    });
  };

  const handleGeneratePlan = async () => {
    if (!formData.type || !formData.address) {
      alert("Заполните тип работ и адрес для генерации плана.");
      return;
    }
    setIsGenerating(true);
    const plan = await generateInstallationPlan(formData as Order);
    setFormData(prev => ({ ...prev, aiPlan: plan }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Order);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {initialOrder ? 'Редактировать заказ' : 'Новый заказ'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Название заказа</label>
              <input
                type="text"
                name="title"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Например: Вывеска 'Кофе'"
                value={formData.title}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Тип работ</label>
              <select
                name="type"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.type}
                onChange={handleChange}
              >
                {Object.values(WorkType).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Адрес</label>
              <input
                type="text"
                name="address"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Ул. Ленина, д. 1"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Цена (руб)</label>
              <input
                type="number"
                name="price"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Дата</label>
              <input
                type="date"
                name="date"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.date}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Время</label>
              <input
                type="time"
                name="time"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.time}
                onChange={handleChange}
              />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Статус</label>
               <select
                name="status"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.status}
                onChange={handleChange}
              >
                <option value={OrderStatus.PENDING}>Ожидает</option>
                <option value={OrderStatus.IN_PROGRESS}>В работе</option>
                <option value={OrderStatus.COMPLETED}>Завершено</option>
                <option value={OrderStatus.CANCELLED}>Отменено</option>
              </select>
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Примечания</label>
             <textarea
                name="notes"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Особые условия, коды домофона, контактное лицо..."
                value={formData.notes}
                onChange={handleChange}
             />
          </div>

          {/* AI Plan Section */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
             <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-blue-900 flex items-center gap-2">
                  <Wand2 size={18} /> AI Помощник монтажника
                </h3>
                <button
                  type="button"
                  onClick={handleGeneratePlan}
                  disabled={isGenerating}
                  className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {isGenerating ? 'Думаю...' : 'Сгенерировать план работ'}
                </button>
             </div>
             {formData.aiPlan ? (
               <div className="text-sm text-gray-700 whitespace-pre-wrap bg-white p-3 rounded border border-blue-100 max-h-40 overflow-y-auto">
                 {formData.aiPlan}
               </div>
             ) : (
               <p className="text-xs text-blue-400 italic">
                 Нажмите кнопку, чтобы получить список инструментов и инструкцию по безопасности для этого заказа.
               </p>
             )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Назначить бригаду (Нужно: {formData.workersRequired})
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {workers.map(worker => (
                <div 
                  key={worker.id}
                  onClick={() => handleWorkerToggle(worker.id)}
                  className={`p-2 rounded border cursor-pointer text-sm transition-all select-none ${
                    formData.assignedWorkerIds?.includes(worker.id)
                      ? 'bg-blue-100 border-blue-500 text-blue-800 font-medium'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {worker.name} ({worker.role})
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Save size={18} /> Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};