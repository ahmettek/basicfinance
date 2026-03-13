export type AssetId = 'altin' | 'dolar' | 'euro';

export interface Asset {
  id: AssetId;
  name: string;
  displayName: string;
  value: number;
  change: number;
  share: number;
  icon: string;
  color: string;
}

export interface Debt {
  id: string;
  name: string;
  amount: number;
  dueDate?: string;
  createdAt: string;
}

export interface Investment {
  id: string;
  name: string;
  amount: number;
  type: string;
  createdAt: string;
}
