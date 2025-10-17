import Product from './Product';

export default class PhysicalProduct extends Product {
  weight: number;

  constructor(sku: string, name: string, price: number, weight: number){
    super(sku, name, price);
    this.weight = weight;
    }

    getPriceWithTax():number {
      return this.price * (1 + .1);
    }

    get productWeight():string {
      return`${this.weight / 2.205} kg`;
    }

    displayDetails() {
        return `${this.sku}, ${this.name}, ${this.price}, ${this.productWeight}`;
    }
}