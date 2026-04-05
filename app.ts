import { Observable, of } from 'rxjs';
const cl = console.log;


//type alias

type TLocation = {
    city: string;
    venue: string;
};

type TEvent = {
    name: string;
    date: Date;
    organizer: string;
    attendees: number;
    isFree?: boolean;
    duration: number;
    location: TLocation[] | null;
};

let event1: TEvent = {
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
}

let event2: TEvent = {
    name: 'marriage',
    date: new Date("2023-02-01"),
    organizer: 'snehal',
    attendees: 12,
    duration: 2,
    location: null
}

let EVENTS: Array<TEvent> = [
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
]
//using promise

function fetchevent(id: number): Promise<TEvent> {
    return Promise.resolve(event1)

}
fetchevent(123)
    .then(data => {
        cl(data)
    })
function fetchevents(): Promise<TEvent[]> {
    return Promise.resolve(EVENTS)
}
fetchevents()
    .then(data => {
        cl(data)
    })

// using observable

function fetchevent1(id: number): Observable<TEvent> {
    return of(event1)
}
fetchevent1(345)
    .subscribe({
        next: data => {
            cl(data)
        },
        error: err => {
            cl(err)
        }
    })


//interface

interface IAddress {
    city: string;
    pincode: number
}
interface Iuser {
    fname: string;
    lname: string;
    email: string;
    contact: number;
    Address: IAddress[] | null;
}

let user1: Iuser = {
    fname: 'snehal',
    lname: 'patil',
    email: 's@gamilcom',
    contact: 566543345,
    Address: [{
        city: 'pune',
        pincode: 45676
    }]
}
let user2: Iuser = {
    fname: 'snehal',
    lname: 'patil',
    email: 's@gamilcom',
    contact: 566543345,
    Address: null
}

let USERS: Array<Iuser> = [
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

]

//promise
function fetchuser(id: number): Promise<Iuser> {
    return Promise.resolve(user1)
}
fetchuser(34)
    .then(data => {
        cl(data)
    })

function fetchusers(): Promise<Iuser[]> {
    return Promise.resolve(USERS)
}
fetchusers()
    .then(data => {
        cl(data)
    })

//observable

function fetchuser1(id: number): Observable<Iuser> {
    return of(user1)
}
fetchevent1(45)
    .subscribe({
        next: (data => {
            cl(data)
        }),
        error: (err => {
            cl(err)
        })
    })

function fetchevent1s(): Observable<Iuser[]> {
    return of(USERS)
}
fetchevent1s()
    .subscribe({
        next: (data => {
            cl(data)
        }),
        error: (err => {
            cl(err)
        })
    })


// union of type literal

type productstate = 'In-Stock' | 'Out-Of-Stock' | 'Limited' | 'Pending' | 'Shipped'

interface Iproduct {
    id: string;
    name: string;
    brand: string;
    price: number;
    stock: number;
    isDiscount: boolean;
    specification: string[];
    reviews?: Array<string>;
    state: productstate;
}

let product1: Iproduct = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: 'Shipped'

}

function login(product: Iproduct) {
    if (product.state == 'In-Stock') {
        cl('redirect to dashboard')
    }
    if (product.state == 'Out-Of-Stock') {
        cl('redirect to dashboard')
    }
    if (product.state == 'Limited') {
        cl('redirect to dashboard')
    }
    if (product.state == 'Pending') {
        cl('redirect to dashboard')
    }
    if (product.state == 'Shipped') {
        cl('redirect to dashboard')
    }
}
product1.state = 'Shipped'
cl(login(product1))


// enum

enum productstatee {
    "In-Stock" = "In-Stock",
    "Out-Of-Stock" = "Out-Of-Stock",
    Limited = 'Limited',
    Pending = 'Pending',
    Shipped = 'shipped',
    Deliverd = 'Deliverd'

}

interface Iproductt {
    id: string;
    name: string;
    brand: string;
    price: number;
    stock: number;
    isDiscount: boolean;
    specification: string[];
    reviews?: Array<string>;
    state: productstatee;
}

let product11: Iproductt = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: productstatee.Deliverd,

}

let product12: Iproductt = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: productstatee.Shipped,
}

let product13: Iproductt = {
    id: 'df34',
    name: 'mobile',
    brand: 'samsung',
    price: 455654,
    stock: 4,
    isDiscount: true,
    specification: ['16gb', '10rom', '120mp'],
    reviews: ['very good ', 'much buy'],
    state: productstatee.Pending,
}

function log(pro : Iproductt){
    if(pro.state == 'Pending'){
        cl('redirect to dashboard')
    }
    if(pro.state == 'shipped'){
        cl('redirect to dashboard')
    }
    if(pro.state == 'Limited'){
        cl('redirect to dashboard')
    }
    if(pro.state == 'Out-Of-Stock'){
        cl('redirct to dashboard')
    }
}

product11.state = productstatee.Deliverd
cl(log(product11))


//tuple
let info : [String , Number] = ["jhon doe" , 123]

info = ['jhon Doe',444]
info = ["fdggge", 345]


function findLocation(cord :[number, number]){
    //findc the geolocation
}
