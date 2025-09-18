class Parent {
  protected method() {
    console.log('protected');
  }
}

class Child extends Parent {
  display() {
    super.method();
  }
}

let child = new Child();
child.display();
