let json='{"name":"rama","age":25,"city": "banglore"}'

// to convert json string to json object

let obj = JSON.parse(json);

// iterate object....for...in
for(let key in obj){
    console.log(key, obj[key])
}

console.log(obj)

// jsoon array

let jsonarray='["HTML","CSS","JAVASCRIPT"]'

let skills = JSON.parse(jsonarray)

for(let i=0; i<skills.length; i++)
{
    console.log(skills[i])
}
console.log(skills);