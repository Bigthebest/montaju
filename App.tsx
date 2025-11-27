import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { OrderModal } from './components/OrderModal';
import { OrdersList } from './components/OrdersList';
import { Team } from './components/Team';
import { Schedule } from './components/Schedule';
import { Order, Worker } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

  // Persisted state
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('mp_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [workers, setWorkers] = useState<Worker[]>(() => {
    const saved = localStorage.getItem('mp_workers');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Алексей Смирнов', role: 'Бригадир', isAvailable: true },
      { id: '2', name: 'Дмитрий Козлов', role: 'Монтажник', isAvailable: true }
    ];
  });

  // Effects to save data
  useEffect(() => {
    localStorage.setItem('mp_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('mp_workers', JSON.stringify(workers));
  }, [workers]);

  const handleOpenNewOrder = () => {
    setCurrentOrder(null);
    setIsOrderModalOpen(true);
  };

  const handleEditOrder = (order: Order) => {
    setCurrentOrder(order);
    setIsOrderModalOpen(true);
  };

  const handleSaveOrder = (order: Order) => {
    if (currentOrder) {
      setOrders(prev => prev.map(o => o.id === order.id ? order : o));
    } else {
      setOrders(prev => [...prev, order]);
    }
  };

  const handleAddWorker = (worker: Worker) => {
    setWorkers(prev => [...prev, worker]);
  };

  const handleRemoveWorker = (id: string) => {
    setWorkers(prev => prev.filter(w => w.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard orders={orders} onNavigateToOrder={(id) => { setActiveTab('orders'); }} />;
      case 'orders':
        return <OrdersList orders={orders} onEdit={handleEditOrder} />;
      case 'schedule':
        return <Schedule orders={orders} />;
      case 'team':
        return <Team workers={workers} onAddWorker={handleAddWorker} onRemoveWorker={handleRemoveWorker} />;
      default:
        return <Dashboard orders={orders} onNavigateToOrder={() => {}} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      onOpenNewOrder={handleOpenNewOrder}
    >
      {renderContent()}
      
      <OrderModal 
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        onSave={handleSaveOrder}
        workers={workers}
        initialOrder={currentOrder}
      />
    </Layout>
  );
};

export default App;