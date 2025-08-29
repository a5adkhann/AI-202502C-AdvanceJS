class Parent{
    constructor(name){
        this.name = name;
        console.log(`Parent Constructor ${this.name}`);
    }
    sayHello(){
        console.log("Parent Method");
    }
}

class Child extends Parent{
    constructor(){
        super("Ahmed");
        console.log("Child Constrcutor");
    }
    sayHello(){
        super.sayHello();
        console.log("Child Method");
    }
}

const p = new Parent("Ali");
// p.sayHello();

const c = new Child();
c.sayHello();