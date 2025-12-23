import { CardVisual } from '@/components/cards/card-visual';
import { CardControls } from '@/components/cards/card-controls';
import { CardData } from '@/types';

// Sample card data - will be replaced with API calls
const cardData: CardData = {
  id: '1',
  cardNumber: '4532123456789012',
  cardholderName: 'JOHN DOE',
  expiryMonth: 12,
  expiryYear: 2025,
  cardType: 'physical',
  cardStatus: 'active',
  monthlyLimit: 10000,
  currentMonthSpending: 3450.75,
  onlinePaymentsEnabled: true,
  contactlessEnabled: true,
};

export default function CardsPage() {
  return (
    <div className="space-y-6 animate-enter">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">My Cards</h1>
        <p className="text-gray-400">Manage your cards and spending limits</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CardVisual card={cardData} />
        <CardControls card={cardData} />
      </div>
    </div>
  );
}

