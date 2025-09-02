// Student Class (OOP)
class Student {
  constructor(id, name, age, course, year) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.course = course;
    this.year = year;
  }
}

// Manager Class (OOP)
class StudentManager {
  constructor() {
    this.students = [];
    this.nextId = 1;
  }

  // Add student with duplicate check
  addStudent(name, age, course, year) {
    const duplicate = this.students.find(s =>
      s.name.toLowerCase() === name.toLowerCase() &&
      s.course.toLowerCase() === course.toLowerCase() &&
      s.year.toLowerCase() === year.toLowerCase()
    );

    if (duplicate) {
      this.showMessage("Student already exists!", "error");
      return;
    }

    const student = new Student(this.nextId++, name, age, course, year);
    this.students.push(student);
    this.displayStudents();
    this.showMessage("Student successfully added!", "success");
  }

  // Update student
  updateStudent(id) {
    const student = this.students.find(s => s.id === id);
    if (student) {
      student.name = prompt("Enter new name:", student.name) || student.name;
      student.age = prompt("Enter new age:", student.age) || student.age;
      student.course = prompt("Enter new course:", student.course) || student.course;
      student.year = prompt("Enter new year:", student.year) || student.year;
      this.displayStudents();
    }
  }

  // Delete student
  deleteStudent(id) {
    this.students = this.students.filter(s => s.id !== id);
    this.displayStudents();
    this.showMessage("Student successfully deleted!", "error");
  }

  // Show students in table
  displayStudents() {
    const tbody = document.querySelector("#studentTable tbody");
    tbody.innerHTML = "";
    this.students.forEach(student => {
      const row = `
        <tr>
          <td>${student.id}</td>
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.course}</td>
          <td>${student.year}</td>
          <td>
            <button onclick="studentManager.updateStudent(${student.id})">Edit</button>
            <button onclick="studentManager.deleteStudent(${student.id})">Delete</button>
          </td>
        </tr>
      `;
      tbody.innerHTML += row;
    });
  }

  // Show success or error message
  showMessage(text, type) {
    const msg = document.getElementById("message");
    msg.textContent = text;
    msg.className = type;

    // Hide after 3 seconds
    setTimeout(() => {
      msg.textContent = "";
      msg.className = "";
    }, 3000);
  }
}

// Create Manager
const studentManager = new StudentManager();

// Add Student from form
function addStudent() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const course = document.getElementById("course").value.trim();
  const year = document.getElementById("year").value.trim();

  if (name && age && course && year) {
    studentManager.addStudent(name, age, course, year);
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
    document.getElementById("year").value = "";
  } else {
    studentManager.showMessage("Please fill all fields!", "error");
  }
}
