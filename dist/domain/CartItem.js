"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartItem = void 0;
class CartItem {
    id;
    name;
    price;
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
    // OOP Encapsulation: Example of domain logic belonging to the entity
    updateDetails(name, price) {
        if (price < 0)
            throw new Error("Price cannot be negative");
        this.name = name;
        this.price = price;
    }
}
exports.CartItem = CartItem;
