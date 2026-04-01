export interface Campaign {
  id: string;
  title: string;
  subtitle: string;
  imageColor: string;
  tag?: string;
}

export interface Partner {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface QuickAction {
  id: string;
  label: string;
  route: string;
}

export const MOCK_CAMPAIGNS: Campaign[] = [
  { id: '1', title: 'Double LabCoins', subtitle: 'Earn 2x coins on every purchase this week', imageColor: '#C0392B', tag: 'Limited' },
  { id: '2', title: 'Free Cold Brew', subtitle: 'Get a free cold brew with any food order', imageColor: '#2C3E50', tag: 'New' },
  { id: '3', title: 'Morning Bundle', subtitle: 'Espresso + croissant for 89 TL', imageColor: '#8E44AD', tag: 'Popular' },
  { id: '4', title: 'Refer a Friend', subtitle: 'Both get 50 LabCoins when they sign up', imageColor: '#16A085' },
];

export const MOCK_PARTNERS: Partner[] = [
  { id: '1', name: 'Artukbey', icon: 'cafe-outline', color: '#C0392B' },
  { id: '2', name: 'Bakery', icon: 'restaurant-outline', color: '#E67E22' },
  { id: '3', name: 'Roastery', icon: 'flame-outline', color: '#7F8C8D' },
  { id: '4', name: 'Matcha', icon: 'leaf-outline', color: '#27AE60' },
  { id: '5', name: 'Cold Brew', icon: 'snow-outline', color: '#2980B9' },
];

export const MOCK_QUICK_ACTIONS: QuickAction[] = [
  { id: '1', label: 'Deposit TL', route: 'Wallet' },
  { id: '2', label: 'Send Gift', route: 'GiftCards' },
  { id: '3', label: 'My QR', route: 'QRPayment' },
  { id: '4', label: 'Coupons', route: 'CouponCodes' },
];
