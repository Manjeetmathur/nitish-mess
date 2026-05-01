export type Role = 'student' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: Role;
  hostelId?: string;
  roomNo?: string;
  dietaryPreference?: 'veg' | 'non-veg';
  balance: number;
  createdAt: string;
}

export type MealType = 'breakfast' | 'lunch' | 'dinner';

export interface Meal {
  id: string;
  date: string;
  type: MealType;
  menu: string[];
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  isSpecial?: boolean;
}

export type BookingStatus = 'booked' | 'cancelled' | 'attended';

export interface Booking {
  id: string;
  userId: string;
  mealId: string;
  status: BookingStatus;
  attendedAt?: string;
  createdAt: string;
}

export type PaymentMethod = 'upi' | 'card' | 'cash';
export type PaymentStatus = 'pending' | 'completed';

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  month: string;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  timestamp: string;
}

export interface Complaint {
  id: string;
  userId: string;
  subject: string;
  message: string;
  status: 'pending' | 'resolved';
  rating?: number;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  itemName: string;
  quantity: number;
  unit: string;
  lastRestockedAt: string;
}

export interface WasteRecord {
  id: string;
  date: string;
  mealType: string;
  amountKg: number;
  reason?: string;
}
