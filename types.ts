export enum WorkType {
  PVC_FILM = 'Накатка пленки',
  OUTDOOR_ADS = 'Наружная реклама',
  INDOOR_ADS = 'Интерьерная реклама',
  BANNER = 'Монтаж баннера',
  LIGHTBOX = 'Световые короба',
  MAINTENANCE = 'Обслуживание/Ремонт'
}

export enum OrderStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface Worker {
  id: string;
  name: string;
  role: string;
  isAvailable: boolean;
}

export interface Order {
  id: string;
  title: string;
  address: string;
  date: string; // ISO date string
  time: string;
  price: number;
  type: WorkType;
  status: OrderStatus;
  notes: string;
  workersRequired: number;
  assignedWorkerIds: string[];
  aiPlan?: string; // Cache AI generated plan
}

export interface DashboardStats {
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
  activeWorkers: number;
}