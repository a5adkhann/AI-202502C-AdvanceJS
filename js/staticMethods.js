class Person {
    
    constructor(){
        console.log("I am a constructor");
    }

    sayHello(){
        console.log("Hello World");
    }

    static user(){
        console.log("I am a static method");
    }
}


const p = new Person();

p.sayHello();

Person.user();


