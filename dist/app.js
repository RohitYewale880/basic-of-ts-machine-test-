"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const rxjs_1 = require("rxjs");
let cl = console.log;
let product1 = {
    productId: 123,
    productName: "Egg",
    price: 75,
    ingrediants: {
        protine: "22g",
        carb: "345"
    }
};
let product2 = {
    productId: 123,
    productName: "Mutton",
    price: 750,
    ingrediants: {
        protine: "22g",
        carb: "345"
    }
};
let productarr = [
    product1,
    product2,
    {
        productId: 123,
        productName: "Mutton",
        price: 750,
        ingrediants: {
            protine: "22g",
            carb: "345"
        }
    },
    {
        productId: 123,
        productName: "Mutton",
        price: 750,
        ingrediants: {
            protine: "22g",
            carb: "345"
        }
    }
];
//promise
function fetchproduct(id) {
    return Promise.resolve(product1);
}
fetchproduct(123)
    .then((data) => cl(data))
    .catch((err) => cl(err));
function fetchproducts() {
    return Promise.resolve(productarr);
}
fetchproducts()
    .then((data) => cl(data))
    .catch((err) => cl(err));
//observable
function fetchproduct1(id) {
    return (0, rxjs_1.of)(product1);
}
fetchproduct1(1)
    .subscribe({
    next: (data => cl(data)),
    error: (err => {
        cl(err);
    })
});
function fetchproducts1() {
    return (0, rxjs_1.of)(productarr);
}
fetchproducts1()
    .subscribe({
    next: (data => cl(data)),
    error: (err => {
        cl(err);
    })
});
//# sourceMappingURL=app.js.map