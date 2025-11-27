import React, { useState } from 'react';
import { Worker } from '../types';
import { UserPlus, Trash2, User } from 'lucide-react';

interface TeamProps {
  workers: Worker[];
  onAddWorker: (worker: Worker) => void;
  onRemoveWorker: (id: string) => void;
}

export const Team: React.FC<TeamProps> = ({ workers, onAddWorker, onRemoveWorker }) => {
  const [newWorkerName, setNewWorkerName] = useState('');
  const [newWorkerRole, setNewWorkerRole] = useState('Монтажник');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkerName.trim()) return;

    const newWorker: Worker = {
      id: crypto.randomUUID(),
      name: newWorkerName,
      role: newWorkerRole,
      isAvailable: true
    };

    onAddWorker(newWorker);
    setNewWorkerName('');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Управление Бригадой</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Worker Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <UserPlus size={20} className="text-blue-600" />
              Добавить сотрудника
            </h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ФИО</label>
                <input
                  type="text"
                  required
                  placeholder="Иванов Иван"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={newWorkerName}
                  onChange={(e) => setNewWorkerName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Специализация</label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={newWorkerRole}
                  onChange={(e) => setNewWorkerRole(e.target.value)}
                >
                  <option value="Монтажник">Монтажник</option>
                  <option value="Высотник">Промышленный альпинист</option>
                  <option value="Электрик">Электрик</option>
                  <option value="Разнорабочий">Разнорабочий</option>
                  <option value="Бригадир">Бригадир</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Добавить
              </button>
            </form>
          </div>
        </div>

        {/* Workers List */}
        <div className="lg:col-span-2">
           <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-gray-50 border-b border-gray-200">
                 <tr>
                   <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Сотрудник</th>
                   <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Роль</th>
                   <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase">Статус</th>
                   <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase text-right">Действия</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                 {workers.length === 0 ? (
                   <tr>
                     <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                       Список пуст. Добавьте работников.
                     </td>
                   </tr>
                 ) : (
                   workers.map(worker => (
                     <tr key={worker.id} className="hover:bg-gray-50 transition-colors">
                       <td className="px-6 py-4 flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600">
                           <User size={16} />
                         </div>
                         <span className="font-medium text-gray-900">{worker.name}</span>
                       </td>
                       <td className="px-6 py-4 text-gray-600">{worker.role}</td>
                       <td className="px-6 py-4">
                         <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                           Доступен
                         </span>
                       </td>
                       <td className="px-6 py-4 text-right">
                         <button
                            onClick={() => onRemoveWorker(worker.id)}
                            className="text-red-400 hover:text-red-600 p-2 rounded hover:bg-red-50 transition-colors"
                         >
                           <Trash2 size={18} />
                         </button>
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
};