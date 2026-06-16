import { ICartRepository } from './ICartRepository';
import { CartItem } from '../domain/CartItem';

export class InMemoryCartRepository implements ICartRepository {
  private items: Map<string, CartItem> = new Map();

  public async findAll(): Promise<CartItem[]> {
    return Array.from(this.items.values());
  }

  public async findById(id: string): Promise<CartItem | null> {
    return this.items.get(id) || null;
  }

  public async save(item: CartItem): Promise<CartItem> {
    this.items.set(item.id, item);
    return item;
  }

  public async update(item: CartItem): Promise<CartItem> {
    if (!this.items.has(item.id)) {
      throw new Error("Item not found");
    }
    this.items.set(item.id, item);
    return item;
  }

  public async delete(id: string): Promise<boolean> {
    return this.items.delete(id);
  }
}