// class Person{
//     verfication() {
//         alert("Yes, he is verified");
//     }
// }
// const usman = new Person();
// usman.verfication();


class Form{
    submittedUser(name){
        this.name = name;
        console.log(`${this.name} is submitted`);
    }

    fillDetails(name){
        this.name = name;
        console.log(`${this.name} has filled details`);
    }
    cancelledUser(name){
        this.name = name;
        console.log(`${this.name} is cancelled`);
    }
}

const nizam = new Form();
const usman = new Form();
const danish = new Form();
const arham = new Form();


nizam.submittedUser("Malik Nizam");
usman.fillDetails("Usman Nadeem");
danish.fillDetails("Danish");
arham.cancelledUser("Arham");














