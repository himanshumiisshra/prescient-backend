import { Request, Response } from 'express';
import { CartService } from '../services/CartService';

export class CartController {
  constructor(private readonly cartService: CartService) {}

  public getItems = async (req: Request, res: Response): Promise<void> => {
    try {
      const items = await this.cartService.getAllItems();
      res.status(200).json(items);
    } catch (error) {
      res.status(500).json({ message: "Internal server error", error: (error as Error).message });
    }
  };

  public addItem = async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, price } = req.body;
      const newItem = await this.cartService.addItem(name, price);
      res.status(201).json(newItem);
    } catch (error) {
      res.status(400).json({ message: (error as Error).message });
    }
  };

  public updateItem = async (req: Request, res: Response): Promise<void> => {
    try {

      const id = req.params.id as string;
      const { name, price } = req.body;
      
      const updatedItem = await this.cartService.updateItem(id, name, price);
      res.status(200).json(updatedItem);
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  };

  public deleteItem = async (req: Request, res: Response): Promise<void> => {
    try {
    
      const id = req.params.id as string;
      
      await this.cartService.removeItem(id);
      res.status(204).send(); 
    } catch (error) {
      res.status(404).json({ message: (error as Error).message });
    }
  };
}