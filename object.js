// object is a collection of related data and functionality , stored key - value pairs
// key- property name
// value - data(string, number, array,  function)

// without object

let name ="rishi";
let age = 30;
let course = "react";

//with object

let student ={
    name : "DEEPAK",
    age : 29,
    course : "react"

}
// accessing the obeject values
console.log(student.name);
console.log(student.course);

// use bracket notataion as well

console.log(student["name"])


let product={
    id : 1,
    name: "laptop",
    price: 50000,
    discount: 5000,
    city: "banglore",
    finaleprice : function(){
        return this.name
    }
}

console.log(product.finaleprice());

let user={
    name : "Harshy",
    age: 18,
    hobbies: "cricket"
    
}

let values= Ob
