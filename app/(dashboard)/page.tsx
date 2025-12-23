import { BalanceCard } from '@/components/dashboard/balance-card';
import { CreditCard3D } from '@/components/dashboard/credit-card-3d';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { AnalyticsChart } from '@/components/dashboard/analytics-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';

// Sample data - will be replaced with API calls
const balanceData = {
  balance: 84230.50,
  percentageChange: 12.5,
  progressPercentage: 68,
  currency: 'USD',
};

const cardData = {
  cardNumber: '4532123456789012',
  cardholderName: 'JOHN DOE',
  expiryDate: '12/25',
};

const chartData = [
  { month: 'Jan', amount: 4200 },
  { month: 'Feb', amount: 3800 },
  { month: 'Mar', amount: 5100 },
  { month: 'Apr', amount: 4600 },
  { month: 'May', amount: 5800 },
  { month: 'Jun', amount: 6200 },
  { month: 'Jul', amount: 5500 },
  { month: 'Aug', amount: 6800 },
  { month: 'Sep', amount: 7200 },
  { month: 'Oct', amount: 6500 },
  { month: 'Nov', amount: 7800 },
  { month: 'Dec', amount: 8200 },
];

const recentTransactions = [
  {
    id: '1',
    merchantName: 'Apple Store',
    merchantIcon: 'lucide:apple',
    date: '2024-10-24',
    amount: -1299.00,
    category: 'electronics',
    type: 'debit' as const,
  },
  {
    id: '2',
    merchantName: 'Transfer from Jane',
    merchantIcon: 'lucide:user',
    date: '2024-10-23',
    amount: 250.00,
    category: 'income',
    type: 'credit' as const,
  },
  {
    id: '3',
    merchantName: 'Netflix Subscription',
    merchantIcon: 'lucide:tv',
    date: '2024-10-22',
    amount: -15.99,
    category: 'entertainment',
    type: 'debit' as const,
  },
  {
    id: '4',
    merchantName: 'Grocery Store',
    merchantIcon: 'lucide:shoppingCart',
    date: '2024-10-21',
    amount: -87.50,
    category: 'food',
    type: 'debit' as const,
  },
  {
    id: '5',
    merchantName: 'Salary Deposit',
    merchantIcon: 'lucide:briefcase',
    date: '2024-10-20',
    amount: 5000.00,
    category: 'income',
    type: 'credit' as const,
  },
];

export default function OverviewPage() {
  return (
    <div className="space-y-6 animate-enter">
      {/* Top Section - Balance and Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceCard {...balanceData} />
        <CreditCard3D {...cardData} />
      </div>

      {/* Quick Actions */}
      <QuickActions />

      {/* Analytics and Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart data={chartData} />
        <RecentTransactions transactions={recentTransactions} />
      </div>
    </div>
  );
}

