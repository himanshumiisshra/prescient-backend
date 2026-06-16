"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const InMemoryCartRepository_1 = require("./repositories/InMemoryCartRepository");
const CartService_1 = require("./services/CartService");
const CartController_1 = require("./controllers/CartController");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// --- Dependency Injection Setup ---
// If we wanted to use Mongo, we would just swap `InMemoryCartRepository` with `MongoCartRepository` here.
const cartRepository = new InMemoryCartRepository_1.InMemoryCartRepository();
const cartService = new CartService_1.CartService(cartRepository);
const cartController = new CartController_1.CartController(cartService);
// --- Routing ---
app.get('/api/cart', cartController.getItems);
app.post('/api/cart', cartController.addItem);
app.put('/api/cart/:id', cartController.updateItem);
app.delete('/api/cart/:id', cartController.deleteItem);
// --- Server Initialization ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Nexus Cart API running on http://localhost:${PORT}`);
    console.log(`📦 Enterprise Layered Architecture initialized`);
});
