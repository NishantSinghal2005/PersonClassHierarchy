export class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.role = "Person";
  }

  greet() {
    return `${this.name} (${this.role})`;
  }
}

export class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
    this.role = "Student";
  }
}

export class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
    this.role = "Teacher";
  }
}