const fs = require("fs");
let data = fs.readFileSync("data.json");
data = JSON.parse(data);

let customers = data.customers;
let purchases = data.products;

console.table(customers);
console.table(purchases);
