import Product from "../models/Product";


export default function calculateTax(product: Product): string {
    return `${product.getPriceWithTax}`;
}