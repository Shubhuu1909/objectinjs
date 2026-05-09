/* /* /* class A {
    constructor() {
        this.value = 10;
    }

    show() {
        console.log(this.value);
    }
}

class B extends A {
    constructor() {
        super();
        this.value = 20;
    }

  /*   show() {
        console.log(this.value);
    } */


/*class C extends B {
    constructor() {
        super();
        this.value = 30;
    }
}

let obj = new B();
obj.show(); *//*  */ 



/* class A {
    constructor() {
        this.value = 5;
    }

    show() {
        console.log(this.value);
    }
}

class B extends A {
    constructor() {
        super();
        this.value = 10;
    }
}

class C extends B {
    constructor() {
        super();
        this.value = 15;
    }
}

let obj = new C();
obj.show();


  */

/* class A {
    show() {
        console.log("A");
    }
}

class B extends A {
    show() {
        console.log("B");
    }
}

class C extends B {}

let obj = new C();
obj.show(); */

/* class A {
    constructor() {
        this.value = 100;
    }

    show() {
        console.log(this.value);
    }
}

class B extends A {
    constructor() {
        super();
        this.value = this.value + 50;
    }
}

let obj = new B();
obj.show(); */

class A {
    constructor() {
        this.x = 1;
    }
}

class B extends A {
    constructor() {
        super();
        this.x = 2;
    }
}

class C extends B {
    constructor() {
        super();
        this.x = this.x + 3;
    }
}

let obj = new C();
console.log(obj.x);