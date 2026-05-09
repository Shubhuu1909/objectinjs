class A {
    show() {
        console.log("A show");
    }
}

class B extends A {
    show() {
        console.log("B show");
    }
}

class C extends B {
}

let obj = new C();
obj.show();