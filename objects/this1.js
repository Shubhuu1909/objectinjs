function student  (name,age)
{
    this.name1=name,
    this.age1= age,

    this.intro = function(){
        console.log(this.name1);
        console.log(this.age1);
        
        
    }

}

 const s1= new student("shubham",23)
 //console.log(student.age);
 console.log(s1.age1);
 s1.intro()
 //console.log(s1.this.name1);
 
 