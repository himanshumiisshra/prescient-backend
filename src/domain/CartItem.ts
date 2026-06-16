export class CartItem {
  constructor(
    public id: string,
    public name: string,
    public price: number
  ) {}


  public updateDetails(name: string, price: number): void {
    if (price < 0) throw new Error("Price cannot be negative");
    this.name = name;
    this.price = price;
  }
}