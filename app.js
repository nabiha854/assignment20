let totalAllItems = 0;

itemsArray.forEach(item => {
  let total = Number(item.price) * Number(item.quantity);
  console.log(`${item.name} total price: ${total}`);
  totalAllItems += total;
});

console.log("Total price of all items:", totalAllItems);


let user = {
  name: "John Doe",
  email: "john@example.com",
  password: "12345",
  age: 25,
  gender: "male",
  city: "Karachi",
  country: "Pakistan"
};


function Person(name, age, gender, city) {
  this.name = name;
  this.age = age;
  this.gender = gender;
  this.city = city;
}

let person1 = new Person("Ali", 22, "Male", "Karachi");
let person2 = new Person("Sara", 19, "Female", "Lahore");
let person3 = new Person("John", 30, "Male", "Islamabad");

console.log(person1);
console.log(person2);
console.log(person3);


function Population(name, gender, address, education, profession) {
  this.name = name;
  this.gender = gender;
  this.address = address;
  this.education = education;
  this.profession = profession;
}

// Array to store all records
let records = [];

function saveRecord() {
  let name = document.getElementById("name").value;
  let address = document.getElementById("address").value;

  // Get gender from radio buttons
  let gender = document.querySelector('input[name="gender"]:checked').value;

  // Get education & profession from select dropdown
  let education = document.getElementById("education").value;
  let profession = document.getElementById("profession").value;

  // Create new record
  let person = new Population(name, gender, address, education, profession);

  // Push to array
  records.push(person);

  console.log(records);
  alert("Record added successfully!");
}
