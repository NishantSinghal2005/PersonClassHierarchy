import "./App.css";

/* ===== CLASS HIERARCHY ===== */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
  }
}

class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.role = "Student";
    this.major = major;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.role = "Teacher";
    this.subject = subject;
  }
}

/* ===== DATA ===== */
const people = [
  new Student("humeshu", 21, "Computer Science"),
  new Teacher("Dr. Sharma", 45, "Data Structures"),
];

/* ===== UI ===== */
function App() {
  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      {people.map((person, index) => (
        <div className="card" key={index}>
          <div className="card-header">
            <span className="name">{person.name}</span>
            <span className="role">{person.role}</span>
          </div>

          <p className="greet">{person.greet()}</p>

          {person.role === "Student" && (
            <p><strong>Major:</strong> {person.major}</p>
          )}

          {person.role === "Teacher" && (
            <p><strong>Subject:</strong> {person.subject}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
