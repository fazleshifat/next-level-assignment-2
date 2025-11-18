const formatValue = (value: string | number | boolean) => {
    if (typeof value === "string") {
        return (value.toUpperCase())
    }
    if (typeof value === "number") {
        return value * 10;
    }
    if (typeof value === "boolean") {
        return !value;
    }
}






const getLength = (value: string | any[]) => {
    if (typeof value === "string") {
        return value.length;
    }
    if (Array.isArray(value)) {
        return value.length;
    }
}







class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}








type Item = {
    title: string;
    rating: number;
};

const filterByRating = (items: Item[]): Item[] => {
    return items.filter(item => item.rating >= 4);
}










type User = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
};


const filterActiveUsers = (users: User[]): User[] => {
    return users.filter(user => user.isActive);
}








interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (book: Book): void => {
    const availability = book.isAvailable ? "Yes" : "No";
    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);
}









const getUniqueValues = (array1: (number | string)[], array2: (number | string)[]): (number | string)[] => {
    const result: (number | string)[] = [];

    for (let a = 0; a < array1.length; a++) {
        let found = false;
        for (let b = 0; b < result.length; b++) {
            if (array1[a] === result[b]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = array1[a];
        }
    }

    for (let a = 0; a < array2.length; a++) {
        let found = false;
        for (let b = 0; b < result.length; b++) {
            if (array2[a] === result[b]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = array2[a];
        }
    }

    return result;
}






type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
};

const calculateTotalPrice = (products: Product[]): number => {
    return products.reduce((total, product) => {
        const productTotal = product.price * product.quantity;
        const discountedTotal = product.discount
            ? productTotal * (1 - product.discount / 100)
            : productTotal;
        return total + discountedTotal;
    }, 0);
};

const products: Product[] = [
    { name: 'Pen', price: 10, quantity: 2 },
    { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
    { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];

console.log(calculateTotalPrice(products));
