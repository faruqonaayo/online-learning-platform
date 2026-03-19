import { Course } from "./models/courses.js";
import { Student } from "./models/users.js";
const student1 = new Student(1, "Alice", "alice@example.com");
const student2 = new Student(2, "Bob", "bob@example.com");
const course1 = new Course("CS101", "Introduction to Computer Science");
const course2 = new Course("MATH201", "Calculus I");
student1.enroll(course1);
student2.enroll(course2);
console.log(student1);
console.log(student2);
//# sourceMappingURL=index.js.map