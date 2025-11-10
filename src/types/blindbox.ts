export interface BlindBox {
  blindBoxId: number;
  name: string;
  categoryId: number;
  categoryName?: string;
  brandId: number;
  rarity: string;
  price: number;
  releaseDate: string; // ISO date string
  stock: number;
}

export interface BlindBoxDTO {
  blindBoxId?: number;
  name: string;
  categoryId: number;
  categoryName?: string;
  brandId: number;
  rarity: string;
  price: number;
  releaseDate: string;
  stock: number;
}

export interface CreateBlindBoxRequest {
  name: string;
  categoryId: number;
  brandId: number;
  rarity: string;
  price: number;
  releaseDate: string;
  stock: number;
}

export interface UpdateBlindBoxRequest extends CreateBlindBoxRequest {
  blindBoxId: number;
}
