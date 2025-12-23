import { TransactionTable } from '@/components/transactions/transaction-table';
import { TransactionData } from '@/types';

// Sample transaction data - will be replaced with API calls
const transactions: TransactionData[] = [
  {
    id: '1',
    merchantName: 'Apple Store',
    merchantIcon: 'lucide:apple',
    date: '2024-10-24',
    amount: -1299.00,
    category: 'electronics',
    type: 'debit',
  },
  {
    id: '2',
    merchantName: 'Transfer from Jane',
    merchantIcon: 'lucide:user',
    date: '2024-10-23',
    amount: 250.00,
    category: 'income',
    type: 'credit',
  },
  {
    id: '3',
    merchantName: 'Netflix Subscription',
    merchantIcon: 'lucide:tv',
    date: '2024-10-22',
    amount: -15.99,
    category: 'entertainment',
    type: 'debit',
  },
  {
    id: '4',
    merchantName: 'Grocery Store',
    merchantIcon: 'lucide:shoppingCart',
    date: '2024-10-21',
    amount: -87.50,
    category: 'food',
    type: 'debit',
  },
  {
    id: '5',
    merchantName: 'Salary Deposit',
    merchantIcon: 'lucide:briefcase',
    date: '2024-10-20',
    amount: 5000.00,
    category: 'income',
    type: 'credit',
  },
  {
    id: '6',
    merchantName: 'Amazon Purchase',
    merchantIcon: 'lucide:shoppingBag',
    date: '2024-10-19',
    amount: -156.99,
    category: 'shopping',
    type: 'debit',
  },
  {
    id: '7',
    merchantName: 'Spotify Premium',
    merchantIcon: 'lucide:music',
    date: '2024-10-18',
    amount: -9.99,
    category: 'entertainment',
    type: 'debit',
  },
  {
    id: '8',
    merchantName: 'Restaurant',
    merchantIcon: 'lucide:utensils',
    date: '2024-10-17',
    amount: -45.50,
    category: 'food',
    type: 'debit',
  },
  {
    id: '9',
    merchantName: 'Gas Station',
    merchantIcon: 'lucide:fuel',
    date: '2024-10-16',
    amount: -52.00,
    category: 'other',
    type: 'debit',
  },
  {
    id: '10',
    merchantName: 'Freelance Payment',
    merchantIcon: 'lucide:laptop',
    date: '2024-10-15',
    amount: 1200.00,
    category: 'income',
    type: 'credit',
  },
];

export default function TransactionsPage() {
  return (
    <div className="space-y-6 animate-enter">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Transactions</h1>
        <p className="text-gray-400">View and manage all your transactions</p>
      </div>

      <TransactionTable transactions={transactions} />
    </div>
  );
}

