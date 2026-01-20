
export enum Role {
  DUELIST = 'Duelist',
  INITIATOR = 'Initiator',
  CONTROLLER = 'Controller',
  SENTINEL = 'Sentinel'
}

export enum Rank {
  UNRANKED = 'Unranked',
  IRON = 'Iron',
  BRONZE = 'Bronze',
  SILVER = 'Silver',
  GOLD = 'Gold',
  PLATINUM = 'Platinum',
  DIAMOND = 'Diamond',
  ASCENDANT = 'Ascendant',
  IMMORTAL = 'Immortal',
  RADIANT = 'Radiant'
}

export interface UserProfile {
  id: string;
  email: string;
  favoriteAgent: string;
  role: Role;
  rank: Rank;
  username: string;
}

export interface Fortune {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  agent: string;
  playstyle: string;
  mood: string;
  luckyMap: string;
  quote: string;
  detailedAdvice: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Radiant';
}

export interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
}
