import Product from "./Product";

export default class DigitalProduct extends Product {
    private fileSize: number;

    constructor(sku: string, name: string, price: number, fileSize: number) {
        super(sku, name, price);
        this.fileSize = fileSize;
    }

    getPriceWithTax() {
        return this.price;   
    }

    get fileSizeInMb() {
        return `This file size is ${this.fileSize}mb`;
    }

    displayDetails() {
        return `${this.sku}, ${this.name}, ${this.price}, ${this.fileSize}`;
    }

}