class Greeter {
  public greet() {
    console.log('hi');
    this.priGreet();
  }

  private priGreet() {
    console.log('prihi');
  }
}

let greeter = new Greeter();
greeter.greet();
