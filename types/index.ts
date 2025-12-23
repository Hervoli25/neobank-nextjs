export interface BalanceData {
  balance: number;
  percentageChange: number;
  progressPercentage: number;
  currency: string;
}

export interface TransactionData {
  id: string;
  merchantName: string;
  merchantIcon: string;
  date: string;
  amount: number;
  category: string;
  type: 'debit' | 'credit' | 'transfer';
}

export interface CardData {
  id: string;
  cardNumber: string;
  cardholderName: string;
  expiryMonth: number;
  expiryYear: number;
  cardType: 'physical' | 'virtual';
  cardStatus: 'active' | 'frozen' | 'cancelled';
  monthlyLimit: number;
  currentMonthSpending: number;
  onlinePaymentsEnabled: boolean;
  contactlessEnabled: boolean;
}

export interface ChartDataPoint {
  month: string;
  amount: number;
}

export interface QuickAction {
  icon: string;
  label: string;
  action: string;
}

