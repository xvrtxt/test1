const name = "Bermet";
const age = 20;
const isStudent = true;
const hobbies = ["Piano", "Drawing", "Photography"];

console.log(name);
console.log(age);
console.log(isStudent);
console.log(hobbies);

const num1 = 50;
const num2 = 10;

console.log("Сумма:", num1 + num2);
console.log("Разность:", num1 - num2);
console.log("Произведение:", num1 * num2);
console.log("Частное:", num1 / num2);


{
    const name = "John";
    const age = 20;

    console.log(`${name} is ${age} years old`);
}

let personAge = 20;

if (personAge < 13) {
    console.log("Ребенок");
} else if (personAge <= 17) {
    console.log("Подросток");
} else if (personAge <= 65) {
    console.log("Взрослый");
} else {
    console.log("Пенсионер");
}


function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log("Четное");
    } else {
        console.log("Нечетное");
    }
}

checkEvenOdd(10);
checkEvenOdd(7);
checkEvenOdd(24);
checkEvenOdd(15);

let visitorAge = 15;
let height = 170;

if (visitorAge < 5) {
    console.log("Слишком мал");
} else if (visitorAge >= 5 && visitorAge <= 12) {
    console.log("Добро пожаловать");
} else if (visitorAge >= 13 && visitorAge <= 18 && height > 160) {
    console.log("Добро пожаловать");
} else {
    console.log("Не разрешено");
}


for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`);
}

function sumNumbers(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }

    return sum;
}

console.log(sumNumbers(5));
console.log(sumNumbers(10));


let count = 20;

while (count >= 1) {
    console.log(count);
    count--;
}

const grades = [5, 4, 3, 5, 2, 4, 5];

let sum = 0;
let max = grades[0];

for (let i = 0; i < grades.length; i++) {
    console.log(grades[i]);

    sum += grades[i];

    if (grades[i] > max) {
        max = grades[i];
    }
}

let average = sum / grades.length;

console.log("Сумма оценок:", sum);
console.log("Средняя оценка:", average);
console.log("Максимальная оценка:", max);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        console.log(numbers[i]);
    }
}

const cities = ["Бишкек", "Ош", "Каракол", "Токмок"];

function findCity(arr, city) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === city) {
            return i;
        }
    }

    return -1;
}

console.log(findCity(cities, "Бишкек"));
console.log(findCity(cities, "Каракол"));
console.log(findCity(cities, "Нарын"));

const student = {
    name: "Bermet",
    age: 20,
    courses: ["JavaScript", "HTML", "CSS"],
    isActive: true
};

console.log(student);

student.age++;

console.log("Новый возраст:", student.age);

for (let i = 0; i < student.courses.length; i++) {
    console.log(student.courses[i]);
}

const product = {
    name: "Ноутбук",
    price: 45000,
    quantity: 2
};

function getTotalCost(product) {
    let total = product.price * product.quantity;

    console.log("Общая стоимость:", total);
}

getTotalCost(product);

const books = [
    {
        title: "Маленький принц",
        author: "Антуан де Сент-Экзюпери",
        year: 1943
    },
    {
        title: "Гордость и предубеждение",
        author: "Джейн Остин",
        year: 1813
    },
    {
        title: "Гарри Поттер",
        author: "Джоан Роулинг",
        year: 1997
    }
];

let oldestBook = books[0];

for (let i = 0; i < books.length; i++) {
    console.log(books[i]);

    if (books[i].year < oldestBook.year) {
        oldestBook = books[i];
    }
}

console.log("Самая старая книга:", oldestBook);

const calculateDiscount = (price, discount) => {
    return price - (price * discount / 100);
};

console.log(calculateDiscount(1000, 20));
console.log(calculateDiscount(5000, 10));
console.log(calculateDiscount(2000, 50));


function getGrade(score) {
    if (score >= 80 && score <= 100) {
        return "A";
    } else if (score >= 60 && score < 80) {
        return "B";
    } else if (score >= 40 && score < 60) {
        return "C";
    } else if (score >= 0 && score < 40) {
        return "F";
    } else {
        return "Некорректный балл";
    }
}

console.log(getGrade(95));
console.log(getGrade(75));
console.log(getGrade(45));
console.log(getGrade(25));

function getMaxNumber(arr) {
    if (arr.length === 0) {
        return undefined;
    }

    let max = arr[0];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

console.log(getMaxNumber([1, 5, 8, 3]));
console.log(getMaxNumber([20, 40, 15, 100]));
console.log(getMaxNumber([-5, -2, -10]));