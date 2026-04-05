// import { of } from 'rxjs';
const cl = console.log;
let event1 = {
    name: 'marriage',
    date: new Date("2023-02-01"),
    organizer: 'snehal',
    attendees: 12,
    isFree: true,
    duration: 2,
    location: [{
            city: 'mumbai',
            venue: 'park'
        }]
};
let event2 = {
    name: 'marriage',
    date: new Date("2023-02-01"),
    organizer: 'snehal',
    attendees: 12,
    duration: 2,
    location: null
};
let EVENTS = [
    event1,
    event2,
    {
        name: 'marriage',
        date: new Date("2023-02-01"),
        organizer: 'snehal',
        attendees: 12,
        duration: 2,
        location: null
    }
];
//using promise
function fetchevent(id) {
    return Promise.resolve(event1);
}
fetchevent(123)
    .then(data => {
    cl(data);
});
function fetchevents() {
    return Promise.resolve(EVENTS);
}
fetchevents()
    .then(data => {
    cl(data);
});
// using observable
function fetchevent1(id) {
    return of(event1);
}
fetchevent1(345)
    .subscribe({
    next: data => {
        cl(data);
    },
    error: err => {
        cl(err);
    }
});
let user1 = {
    fname: 'snehal',
    lname: 'patil',
    email: 's@gamilcom',
    contact: 566543345,
    Address: [{
            city: 'pune',
            pincode: 45676
        }]
};
let user2 = {
    fname: 'snehal',
    lname: 'patil',
    email: 's@gamilcom',
    contact: 566543345,
    Address: null
};
let USERS = [
    user1,
    user2,
    {
        fname: 'snehal',
        lname: 'patil',
        email: 's@gamilcom',
        contact: 566543345,
        Address: [{
                city: 'pune',
                pincode: 45676
            }]
    }
];
//promise
function fetchuser(id) {
    return Promise.resolve(user1);
}
fetchuser(34)
    .then(data => {
    cl(data);
});
function fetchusers() {
    return Promise.resolve(USERS);
}
fetchusers()
    .then(data => {
    cl(data);
});


//observable
function fetchuser1(id) {
    return of(user1);
}
fetchevent1(45)
    .subscribe({
    next: (data => {
        cl(data);
    }),
    error: (err => {
        cl(err);
    })
});
function fetchevent1s() {
    return of(USERS);
}
fetchevent1s()
    .subscribe({
    next: (data => {
        cl(data);
    }),
    error: (err => {
        cl(err);
    })
});
let product1 = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: 'Shipped'
};
function login(product) {
    if (product.state == 'In-Stock') {
        cl('redirect to dashboard');
    }
    if (product.state == 'Out-Of-Stock') {
        cl('redirect to dashboard');
    }
    if (product.state == 'Limited') {
        cl('redirect to dashboard');
    }
    if (product.state == 'Pending') {
        cl('redirect to dashboard');
    }
    if (product.state == 'Shipped') {
        cl('redirect to dashboard');
    }
}
product1.state = 'Shipped';
cl(login(product1));
// enum
var productstatee;
(function (productstatee) {
    productstatee["In-Stock"] = "In-Stock";
    productstatee["Out-Of-Stock"] = "Out-Of-Stock";
    productstatee["Limited"] = "Limited";
    productstatee["Pending"] = "Pending";
    productstatee["Shipped"] = "shipped";
    productstatee["Deliverd"] = "Deliverd";
})(productstatee || (productstatee = {}));
let product11 = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: productstatee.Deliverd,
};
let product12 = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: productstatee.Shipped,
};
let product13 = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: productstatee.Pending,
};
function log(pro) {
    if (pro.state == 'Pending') {
        cl('redirect to dashboard');
    }
    if (pro.state == 'shipped') {
        cl('redirect to dashboard');
    }
    if (pro.state == 'Limited') {
        cl('redirect to dashboard');
    }
    if (pro.state == 'Out-Of-Stock') {
        cl('redirct to dashboard');
    }
}
product11.state = productstatee.Deliverd;
cl(log(product11));
//tuple
let info = ["jhon doe", 123];
info = ['jhon Doe', 444];
info = ["fdggge", 345];
function findLocation(cord) {
    //findc the geolocation
}
