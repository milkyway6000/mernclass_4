

let user={
    name : "Harshy",
    age: 18,
    hobbies: "cricket"
    
}
// return array of keys
let key = Object.keys(user);
console.log(key);

// return array of values
let value= Object.values(user);
console.log(value);

// key value pairs

let entries = Object.entries(user);
console.log(entries);

// OBJECT FREEZE MAKES SUBJECT COMPLETELY IMMUTABLE

let settings={
    theme : "dark"
}

Object.freeze(settings);

settings.theme ="light";
console.log(settings.theme)