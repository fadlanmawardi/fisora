import type { LucideIcon } from 'lucide-react';

export type Role = 'user' | 'admin' | 'super';

export interface NavItem {
  label: string;
  href: string;
  icon?: LucideIcon;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  stock: number;
  sold: number;
  status: 'terjual' | 'belum-terjual';
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  joinedAt: string;
  lastActive: string;
}

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  scope: 'admin' | 'super';
  status: 'active' | 'inactive';
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  category: 'User' | 'Product' | 'Order' | 'Payment' | 'System';
}

export interface Order {
  id: string;
  product: string;
  customer: string;
  date: string;
  amount: number;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string;
  orders: number;
  totalSpent: number;
}

export interface Budget {
  id: string;
  name: string;
  limit: number;
  used: number;
}

export interface SavingsGoal {
  id: string;
  title: string;
  target: number;
  current: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  time: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  messages: ChatMessage[];
}
