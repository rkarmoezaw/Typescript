class Humann {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  work() {
    console.log(this.name, 'is working.');
  }
}

let h: Humann = new Humann('R Kar', 40);
h.work();

class Teacher extends Humann {
  subject: string;
  constructor(name: string, age: number, subject: string) {
    super(name, age);
    this.subject = subject;
  }

  work(): void {
    console.log(this.name, 'is teaching', this.subject);
  }
}

let teacher: Teacher = new Teacher('Water', 49, 'Maths');

teacher.work();
