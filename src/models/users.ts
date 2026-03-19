import { Enrollment } from "./enrollments.js";
import { Course } from "./courses.js";

interface Enrollable {
  enroll(courseCode: Course): void;
}

abstract class User {
  private static numberOfUsers: number = 0;
  readonly id: number;
  protected _name: string;
  email: string;
  abstract role: string;

  constructor(id: number, name: string, email: string) {
    this.id = id;
    this._name = name;
    this.email = email;
    User.numberOfUsers++;
  }

  get name(): string {
    return this._name;
  }

  static getTotalUsers(): number {
    return User.numberOfUsers;
  }
}

class Student extends User implements Enrollable {
  override role: string;
  coursesEnrolled: Enrollment[] = [];

  constructor(id: number, name: string, email: string) {
    super(id, name, email);
    this.role = "student";
  }

  enroll(courseCode: Course): void {
    this.coursesEnrolled.push(new Enrollment(this.id.toString(), courseCode));
  }
}

class Teacher extends User {
  override role: string;

  constructor(id: number, name: string, email: string) {
    super(id, name, email);
    this.role = "teacher";
  }
}

class Admin extends User {
  override role: string;

  constructor(id: number, name: string, email: string) {
    super(id, name, email);
    this.role = "admin";
  }
}

export { User, Student, Teacher, Admin };