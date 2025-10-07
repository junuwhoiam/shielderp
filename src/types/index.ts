import { LucideIcon } from "lucide-react";

export interface SummaryCardData {
  title: string;
  value: string;
  icon: LucideIcon;
  iconBgColor: string;
  change: string;
  changeType: 'increase' | 'decrease';
  reportUrl: string;
}

export interface QuickActionData {
    label: string;
    icon: LucideIcon;
    url: string;
    bgColor: string;
}

export interface NavItem {
    label: string;
    icon: LucideIcon;
    path: string;
}

export type PartyType = 'customer' | 'supplier';
export type BalanceStatus = 'due' | 'advance' | 'settled';

export interface Party {
  id: string;
  name: string;
  phone: string;
  balance: number;
  type: PartyType;
}

export interface Product {
  id: string;
  name: string;
  sellingPrice: number;
  buyingPrice: number;
  stock: number;
  hsnCode?: string;
}

export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  rate: number;
  tax: number; // as a percentage
}

export type InvoiceStatus = 'Paid' | 'Due' | 'Overdue';
export type BillStatus = 'Paid' | 'Due' | 'Overdue';

export interface Invoice {
  id: string;
  invoiceNumber: string;
  partyId: string;
  partyName: string;
  invoiceDate: Date;
  dueDate: Date;
  items: InvoiceItem[];
  totalAmount: number;
  status: InvoiceStatus;
  notes?: string;
  discount: {
    type: 'percentage' | 'flat';
    value: number;
  };
}

export interface PurchaseBill {
  id: string;
  billNumber: string;
  partyId: string;
  partyName: string;
  billDate: Date;
  dueDate: Date;
  items: InvoiceItem[];
  totalAmount: number;
  status: BillStatus;
  notes?: string;
}

export interface StockItemSummary {
  id: string;
  name: string;
  buyingPrice: number;
  sellingPrice: number;
  initialStock: number;
  stockIn: number;
  stockOut: number;
  currentStock: number;
  stockValue: number;
}

export type PaymentTransactionType = 'in' | 'out';
export type PaymentMethod = 'Cash' | 'Bank' | 'UPI';

export interface Payment {
  id: string;
  type: PaymentTransactionType;
  partyId: string;
  partyName: string;
  date: Date;
  amount: number;
  method: PaymentMethod;
}
