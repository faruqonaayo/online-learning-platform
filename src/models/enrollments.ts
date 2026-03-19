import { Course } from "./courses.js";

export class Enrollment {
  readonly studentId: string;
  readonly courseCode: Course;

  constructor(studentId: string, courseCode: Course) {
    this.studentId = studentId;
    this.courseCode = courseCode;
  }
}
