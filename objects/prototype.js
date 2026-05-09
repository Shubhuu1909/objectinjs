function student  (name,age)
{
    this.name1=name,
    this.age1= age,

    student.prototype.intro = function(){
        console.log(this.name1);
        console.log(this.age1);
        
        
    }

}

 const s1= new student("shubham",23)
  const s2= new student("surya",23)
 //console.log(student.age);
 s1.intro()
 s2.intro()

 /* function Bike(name) {
    this.name = name;
}

Bike.prototype.start = function() {
    console.log("bike is started");
};

let b1 = new Bike("bullet");
let b2 = new Bike("duke");

b1.start();
b2.start();


 
 
  */