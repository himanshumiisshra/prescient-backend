"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartService = void 0;
const CartItem_1 = require("../domain/CartItem");
const uuid_1 = require("uuid");
class CartService {
    cartRepository;
    // Dependency Injection: The service doesn't care if this is MongoDB, Postgres, or Memory
    constructor(cartRepository) {
        this.cartRepository = cartRepository;
    }
    async getAllItems() {
        return this.cartRepository.findAll();
    }
    async addItem(name, price) {
        if (!name || price == null) {
            throw new Error("Invalid item payload: Name and Price are required.");
        }
        const newItem = new CartItem_1.CartItem((0, uuid_1.v4)(), name, price);
        return this.cartRepository.save(newItem);
    }
    async updateItem(id, name, price) {
        const existingItem = await this.cartRepository.findById(id);
        if (!existingItem) {
            throw new Error("Item not found for update.");
        }
        // Utilizing Domain logic
        existingItem.updateDetails(name, price);
        return this.cartRepository.update(existingItem);
    }
    async removeItem(id) {
        const success = await this.cartRepository.delete(id);
        if (!success) {
            throw new Error("Could not delete item: Item not found.");
        }
    }
}
exports.CartService = CartService;
