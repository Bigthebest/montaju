import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  Calendar, 
  Settings, 
  Menu, 
  X,
  PlusCircle
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenNewOrder: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange, onOpenNewOrder }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Главная', icon: LayoutDashboard },
    { id: 'orders', label: 'Заказы', icon: Briefcase },
    { id: 'schedule', label: 'Календарь', icon: Calendar },
    { id: 'team', label: 'Бригада', icon: Users },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white shadow-xl fixed h-full z-10">
        <div className="p-6 flex items-center justify-center border-b border-slate-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center font-bold">M</div>
            <span className="text-xl font-bold tracking-wide">МонтажПро</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button 
            onClick={onOpenNewOrder}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 transition-transform active:scale-95 shadow-lg"
          >
            <PlusCircle size={20} />
            <span>Новый заказ</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-slate-900 text-white z-20 flex items-center justify-between p-4 shadow-md">
        <span className="text-lg font-bold">МонтажПро</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-slate-900 z-10 pt-20 px-4 space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-4 py-4 rounded-lg text-lg ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 bg-slate-800'
              }`}
            >
              <item.icon size={24} />
              <span>{item.label}</span>
            </button>
          ))}
          <button 
            onClick={() => {
                onOpenNewOrder();
                setIsMobileMenuOpen(false);
            }}
            className="w-full bg-emerald-500 text-white py-4 px-4 rounded-lg flex items-center justify-center space-x-2 mt-8 font-bold"
          >
            <PlusCircle size={24} />
            <span>Добавить заказ</span>
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 mt-16 md:mt-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};