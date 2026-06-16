"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryCartRepository = void 0;
class InMemoryCartRepository {
    items = new Map();
    async findAll() {
        return Array.from(this.items.values());
    }
    async findById(id) {
        return this.items.get(id) || null;
    }
    async save(item) {
        this.items.set(item.id, item);
        return item;
    }
    async update(item) {
        if (!this.items.has(item.id)) {
            throw new Error("Item not found");
        }
        this.items.set(item.id, item);
        return item;
    }
    async delete(id) {
        return this.items.delete(id);
    }
}
exports.InMemoryCartRepository = InMemoryCartRepository;
