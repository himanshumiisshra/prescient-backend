import express, { Request, Response } from 'express';
import cors from 'cors';
import { InMemoryCartRepository } from './repositories/InMemoryCartRepository';
import { CartService } from './services/CartService';
import { CartController } from './controllers/CartController';

const app = express();
app.use(cors());
app.use(express.json());


const cartRepository = new InMemoryCartRepository();
const cartService = new CartService(cartRepository);
const cartController = new CartController(cartService);

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', message: 'Nexus Cart API is running' });
});


app.get('/api/cart', cartController.getItems);
app.post('/api/cart', cartController.addItem);
app.put('/api/cart/:id', cartController.updateItem);
app.delete('/api/cart/:id', cartController.deleteItem);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Nexus Cart API running on http://localhost:${PORT}`);
  console.log(`Enterprise Layered Architecture initialized`);
});