class Person {

    constructor(){
        console.log("I am a constructor");
    }

    verified() {
        console.log("Verification is completed");
    }
}


class Material {

    constructor(){
        console.log("I am a constructor");
    }
    
    marker(){
        console.log("My marker is black");
    }
}




const p = new Person();
const m = new Material();


m.marker();

// p.verified();