export type Asset = "BRL" | "BTC" | "ETH" | "USDT";
export type MovementType = "DEPOSIT" | "WITHDRAW";
export type UserStatus = "ACTIVE" | "PENDING" | "BLOCKED";

export type User = {
  id: string;
  name: string;
  email: string;
  status: UserStatus;
  createdAt: string;   // ISO
  lastActiveAt: string; // ISO
};

export type Movement = {
  id: string;
  userId: string;
  type: MovementType;
  asset: Asset;
  amount: number;
  note?: string;
  createdAt: string; // ISO
};