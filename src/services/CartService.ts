import { ICartRepository } from '../repositories/ICartRepository';
import { CartItem } from '../domain/CartItem';
import { v4 as uuidv4 } from 'uuid';

export class CartService {
 
  constructor(private readonly cartRepository: ICartRepository) {}

  public async getAllItems(): Promise<CartItem[]> {
    return this.cartRepository.findAll();
  }

  public async addItem(name: string, price: number): Promise<CartItem> {
    if (!name || price == null) {
      throw new Error("Invalid item payload: Name and Price are required.");
    }
    
    const newItem = new CartItem(uuidv4(), name, price);
    return this.cartRepository.save(newItem);
  }

  public async updateItem(id: string, name: string, price: number): Promise<CartItem> {
    const existingItem = await this.cartRepository.findById(id);
    if (!existingItem) {
      throw new Error("Item not found for update.");
    }

  
    existingItem.updateDetails(name, price);
    return this.cartRepository.update(existingItem);
  }

  public async removeItem(id: string): Promise<void> {
    const success = await this.cartRepository.delete(id);
    if (!success) {
      throw new Error("Could not delete item: Item not found.");
    }
  }
}