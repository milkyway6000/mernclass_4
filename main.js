// JSON IS A JAVASCRIPT OBJECT NOTATION.... LIGHTWEIGHT DATA FORMAT USED TO STORE AND EXCHANGE DATA BETWEEN CLIENT AND SERVER
// JAVASCRIPT OBJECT

let user = {
    name : "rama",
    age : 25,
    isActive : true

}

// json
let jsondata = '{"name": "rama","age": 25,"isActive":true}';

// convert json string to js object use JSON.parse()

let users = JSON.parse(jsondata);
console.log(users.name);

let person={
    name : "rishika",
    age : 25
}

let jsdata= JSON.stringify(person);

console.log(jsdata)

// javascript object
let response = {
    status : "success",
    data :{
        id :101,
        name : "laptop",
        price: 50000

    }
}
console.log(respons
    e.data.name)