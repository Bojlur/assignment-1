//problem-1:

function filterEvenNumbers(numbers: number[]): number[] {
    return numbers.filter(num => num % 2 === 0);
}

// Example usage:
const nums = [1, 2, 3, 4, 5, 6];
const evenNums = filterEvenNumbers(nums);
// console.log(evenNums);

//problem-2:

function reverseString(str: string): string {
    return str.split('').reverse().join('');
}

const originalString = "typescript"
const reversedString = reverseString(originalString);
// console.log(reversedString); 

//problem-3: 
type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string | number | unknown{
    if (typeof value === 'string') {
        return "String";
    } else if (typeof value === 'number') {
        return "Number";
    } else {
        return "Unknown type";
    }
}

// console.log(checkType("Hello"));
// console.log(checkType(42));

//Problem-4: 

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

// Sample Input:
const user = { id: 1, name: "John Doe", age: 21 };
const userName = getProperty(user, "name");

// console.log(userName);

//Problem-5: 

interface IBook{
    title: string;
    author: string;
    publishedYear:number
};

function toggleReadStatus(book: IBook): IBook & { isRead: boolean } {
    return { ...book, isRead: true }; 
}  
// Sample Input:
const myBook = { 
    title: "TypeScript Guide",
    author: "Jane Doe", 
    publishedYear: 2024 
};
const updatedBook = toggleReadStatus(myBook);

// console.log(updatedBook);

//Problem-6: 
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
};
// Sample Input:
const student = new Student("Alice", 20, "A");
// console.log(student.getDetails());

// problem-7:
function getIntersection(arr1: number[], arr2: number[]): number[] {
    return arr1.filter(num => arr2.includes(num));
}
// Sample Input:
const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
const intersection = getIntersection(array1, array2);
// console.log(intersection);   