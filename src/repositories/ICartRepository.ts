import { CartItem } from '../domain/CartItem';

export interface ICartRepository {
  findAll(): Promise<CartItem[]>;
  findById(id: string): Promise<CartItem | null>;
  save(item: CartItem): Promise<CartItem>;
  update(item: CartItem): Promise<CartItem>;
  delete(id: string): Promise<boolean>;
}