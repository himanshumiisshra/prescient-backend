"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartController = void 0;
class CartController {
    cartService;
    constructor(cartService) {
        this.cartService = cartService;
    }
    getItems = async (req, res) => {
        try {
            const items = await this.cartService.getAllItems();
            res.status(200).json(items);
        }
        catch (error) {
            res.status(500).json({ message: "Internal server error", error: error.message });
        }
    };
    addItem = async (req, res) => {
        try {
            const { name, price } = req.body;
            const newItem = await this.cartService.addItem(name, price);
            res.status(201).json(newItem);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    };
    updateItem = async (req, res) => {
        try {
            // FIX: Explicitly cast req.params.id as a string
            const id = req.params.id;
            const { name, price } = req.body;
            const updatedItem = await this.cartService.updateItem(id, name, price);
            res.status(200).json(updatedItem);
        }
        catch (error) {
            res.status(404).json({ message: error.message });
        }
    };
    deleteItem = async (req, res) => {
        try {
            // FIX: Explicitly cast req.params.id as a string
            const id = req.params.id;
            await this.cartService.removeItem(id);
            res.status(204).send(); // 204 No Content for successful deletion
        }
        catch (error) {
            res.status(404).json({ message: error.message });
        }
    };
}
exports.CartController = CartController;
