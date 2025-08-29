class Parent{
    constructor(abc) {
        console.log(`I am a Parent constructor, my value is ${abc}`);
    }

    salary(a){
        this.a = a;
        console.log(`Parent has a salary about ${this.a}`);
    }

    details(){
        console.log("Important Information");
    }
}

class Child extends Parent{
    // constructor() {
    //     console.log("I am a Child constructor");
    // }

    study(){
        console.log("Child has to study");
    }
}


const father = new Parent("Ali");

// father.salary(65000);

const son = new Child();

son.salary(25000);
son.details();