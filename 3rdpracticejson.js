const jsonData = `{
  "users": [
    { "id": 1, "name": "Amit", "age": 25, "email": "amit@example.com", "skills": ["JavaScript", "React"] },
    { "id": 2, "name": "Priya", "age": 28, "email": "priya@example.com", "skills": ["Python", "Django"] }
  ]
}`;

const obj = JSON.parse(jsonData);
//console.log(obj);
console.log(obj.users[1].id);



const user = {
  id: 1,
  name: "Amit",
  age: 25,
  skills: ["JavaScript", "React"]
};

const jsonString = JSON.stringify(user);
console.log(jsonString);
console.log(user.id);
