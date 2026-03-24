import React from "react";

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}.`;
  }
}

class Student extends Person {
  constructor(name, age, major) {
    super(name, age);
    this.major = major;
  }

  greet() {
    return `Hello, my name is ${this.name} and I'm studying ${this.major}.`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  greet() {
    return `Hello, my name is ${this.name} and I teach ${this.subject}.`;
  }
}

export default function PersonList() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Dr. James Wilson", 45, "Mathematics")
  ];

  return (
  <div>
    <h1>Person Class Hierarchy</h1>

    <div className="grid">   {/* ADD THIS */}
      {people.map((p, i) => (
        <div className="card" key={i}>
          <h2>{p.name}</h2>
          <p>Age: {p.age}</p>
          <p><i>{p.greet()}</i></p>

          {p.major && <p>Major: {p.major}</p>}
          {p.subject && <p>Teaching: {p.subject}</p>}
        </div>
      ))}
    </div>
  </div>
);
}