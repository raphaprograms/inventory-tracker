import PhysicalProduct from "./models/PhysicalProduct";
import DigitalProduct from "./models/DigitalProduct";

const aDigitalProduct = new DigitalProduct('12345', 'video', 5.50, 250);

const aPhysicalProduct = new PhysicalProduct('54321', 'dvd', 3, .001);

console.log(aDigitalProduct);
console.log(aPhysicalProduct);

const products: Products[] = [aDigitalProduct, aPhysicalProduct];


for (const product of products) {
  console.log(`Product info: ${product.displayDetails()} and the final price is
    ${product.getPriceWithTax()}`);
}