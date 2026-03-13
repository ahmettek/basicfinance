import type { Asset } from '@/types';
import { AppColors } from './theme';

export const PORTFOLIO_TOTAL = 120500;
export const PORTFOLIO_MONTHLY_CHANGE = 2.4;

export const ASSETS: Asset[] = [
  {
    id: 'altin',
    name: 'Gram Altın',
    displayName: 'GRAM ALTIN',
    value: 1850,
    change: 0.4,
    share: 35,
    icon: 'AU',
    color: AppColors.gold,
  },
  {
    id: 'dolar',
    name: 'Dolar',
    displayName: 'AMERİKAN DOLARI',
    value: 28.5,
    change: 0.1,
    share: 25,
    icon: '$',
    color: AppColors.usd,
  },
  {
    id: 'euro',
    name: 'Euro',
    displayName: 'EURO',
    value: 30.1,
    change: -0.1,
    share: 20,
    icon: '€',
    color: AppColors.eur,
  },
];

export const PORTFOLIO_SEGMENTS = [
  { label: 'ALTIN', color: AppColors.gold, share: 35 },
  { label: 'USD', color: AppColors.usd, share: 25 },
  { label: 'EUR', color: AppColors.eur, share: 20 },
  { label: 'DİĞER', color: AppColors.other, share: 20 },
];

export interface NewsMarketItem {
  symbol: string;
  change: number;
}

export interface NewsItem {
  id: string;
  timestamp: string;
  headline: string;
  marketData: NewsMarketItem[];
  thumbnailColor: string;
}

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    timestamp: '2 gün önce',
    headline: 'Yeni dönemin portföy dengesi: 60/20/20 stratejisi',
    marketData: [{ symbol: 'BTC', change: -1.76 }],
    thumbnailColor: '#E5E7EB',
  },
  {
    id: '2',
    timestamp: '2 gün önce',
    headline: "Haftanın Manşetleri: Uber'in Getir hamlesi, BIST 100 rekoru",
    marketData: [
      { symbol: 'XRP', change: 0.84 },
      { symbol: 'SOL', change: -2.1 },
    ],
    thumbnailColor: '#DBEAFE',
  },
  {
    id: '3',
    timestamp: '2 gün önce',
    headline:
      'Bugün 3 milyar dolarlık Bitcoin ve Ethereum opsiyonlarının vadesi dolacak',
    marketData: [
      { symbol: 'BTC', change: -1.76 },
      { symbol: 'ETH', change: -5.48 },
    ],
    thumbnailColor: '#1E3A5F',
  },
  {
    id: '4',
    timestamp: '3 gün önce',
    headline: 'Ethereum uzun vadeli yatırımcıları birikime devam ediyor',
    marketData: [],
    thumbnailColor: '#7B68EE',
  },
  {
    id: '5',
    timestamp: '3 gün önce',
    headline: "Tether ABD Hazine tahvili alımlarında ilk 10'a girebilir",
    marketData: [{ symbol: 'USDT', change: -0.13 }],
    thumbnailColor: '#D1FAE5',
  },
];
