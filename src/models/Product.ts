// Base class for products

export default class Product {
    sku: string;
    name: string;
    price: number;

    constructor(sku: string, name: string, price: number) {
        this.sku = sku;
        this.name = name;
        this.price = price;
    }

    displayDetails() {
        return `${this.sku}, ${this.name}, ${this.price}`;
    }

    getPriceWithTax() {
        return this.price * (.08 + 1);
    }
}
