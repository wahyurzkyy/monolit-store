export type CartLine = {
  productId: string;
  size: string;
  color: string;
  qty: number;
};

export type CartState = {
  lines: CartLine[];
};
