import { writable, derived, get } from 'svelte/store';

export type TransactionStatus =
  | 'waiting_payment'
  | 'payment_confirmed'
  | 'item_shipped'
  | 'item_received'
  | 'completed'
  | 'disputed'
  | 'cancelled'
  | 'refunded';

export type UserRole = 'buyer' | 'seller' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  verified: boolean;
}

export interface Transaction {
  id: string;
  title: string;
  description: string;
  amount: number;
  buyerId: string;
  sellerId: string;
  status: TransactionStatus;
  createdAt: Date;
  updatedAt: Date;
  paymentDeadline: Date;
  shippingProof?: string;
  receivingProof?: string;
  notes?: string;
  category: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

// Mock users
export const users: User[] = [
  {
    id: 'user-1',
    name: 'Ahmad Rizky',
    email: 'ahmad@email.com',
    role: 'buyer',
    phone: '+62812345678',
    verified: true
  },
  {
    id: 'user-2',
    name: 'Siti Nurhaliza',
    email: 'siti@email.com',
    role: 'seller',
    phone: '+62898765432',
    verified: true
  },
  {
    id: 'user-admin',
    name: 'Admin Rekber',
    email: 'admin@rekber.com',
    role: 'admin',
    verified: true
  }
];

// Current user store
export const currentUser = writable<User>(users[0]);

// Transactions store
function createTransactionStore() {
  const initialTransactions: Transaction[] = [
    {
      id: 'TRX-ABC123',
      title: 'iPhone 15 Pro Max 256GB',
      description: 'iPhone 15 Pro Max warna Natural Titanium, kondisi baru sealed.',
      amount: 18500000,
      buyerId: 'user-1',
      sellerId: 'user-2',
      status: 'payment_confirmed',
      createdAt: new Date('2025-01-15'),
      updatedAt: new Date('2025-01-16'),
      paymentDeadline: new Date('2025-01-18'),
      category: 'Elektronik'
    },
    {
      id: 'TRX-DEF456',
      title: 'MacBook Air M3 15"',
      description: 'MacBook Air M3 15 inch, 16GB RAM, 512GB SSD.',
      amount: 22000000,
      buyerId: 'user-1',
      sellerId: 'user-2',
      status: 'waiting_payment',
      createdAt: new Date('2025-01-14'),
      updatedAt: new Date('2025-01-14'),
      paymentDeadline: new Date('2025-01-17'),
      category: 'Elektronik'
    },
    {
      id: 'TRX-GHI789',
      title: 'Nike Air Jordan 1 Retro High OG',
      description: 'Sneakers Nike Air Jordan 1 size 42, masih baru.',
      amount: 3500000,
      buyerId: 'user-1',
      sellerId: 'user-2',
      status: 'completed',
      createdAt: new Date('2025-01-10'),
      updatedAt: new Date('2025-01-13'),
      paymentDeadline: new Date('2025-01-13'),
      category: 'Fashion'
    },
    {
      id: 'TRX-JKL012',
      title: 'PlayStation 5 Slim Digital',
      description: 'PS5 Slim Digital Edition, garansi resmi.',
      amount: 5800000,
      buyerId: 'user-1',
      sellerId: 'user-2',
      status: 'item_shipped',
      createdAt: new Date('2025-01-12'),
      updatedAt: new Date('2025-01-14'),
      paymentDeadline: new Date('2025-01-15'),
      category: 'Gaming'
    }
  ];

  const { subscribe, update, set } = writable<Transaction[]>(initialTransactions);

  return {
    subscribe,
    addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
      const id = `TRX-${Date.now().toString(36).toUpperCase()}`;
      const now = new Date();
      update(transactions => [
        ...transactions,
        { ...transaction, id, createdAt: now, updatedAt: now }
      ]);
      return id;
    },
    updateTransaction: (id: string, updates: Partial<Transaction>) => {
      update(transactions =>
        transactions.map(t =>
          t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
        )
      );
    },
    getTransactionById: (id: string) => {
      return get(transactions).find(t => t.id === id);
    }
  };
}

export const transactions = createTransactionStore();

// Notifications store
function createNotificationStore() {
  const initialNotifications: Notification[] = [
    {
      id: 'notif-1',
      title: 'Pembayaran Diterima',
      message: 'Pembayaran untuk TRX-ABC123 telah dikonfirmasi.',
      type: 'success',
      read: false,
      createdAt: new Date('2025-01-16')
    },
    {
      id: 'notif-2',
      title: 'Pengiriman Terkonfirmasi',
      message: 'Penjual telah mengirim barang untuk TRX-JKL012.',
      type: 'info',
      read: false,
      createdAt: new Date('2025-01-14')
    },
    {
      id: 'notif-3',
      title: 'Transaksi Selesai',
      message: 'Transaksi TRX-GHI789 telah berhasil diselesaikan.',
      type: 'success',
      read: true,
      createdAt: new Date('2025-01-13')
    }
  ];

  const { subscribe, update } = writable<Notification[]>(initialNotifications);

  return {
    subscribe,
    addNotification: (notification: Omit<Notification, 'id' | 'createdAt' | 'read'>) => {
      const id = `notif-${Date.now()}`;
      update(notifications => [
        { ...notification, id, read: false, createdAt: new Date() },
        ...notifications
      ]);
    },
    markAsRead: (id: string) => {
      update(notifications =>
        notifications.map(n => (n.id === id ? { ...n, read: true } : n))
      );
    },
    markAllAsRead: () => {
      update(notifications =>
        notifications.map(n => ({ ...n, read: true }))
      );
    },
    unreadCount: derived({ subscribe }, ($notifications) => {
      return $notifications.filter(n => !n.read).length;
    })
  };
}

export const notifications = createNotificationStore();
