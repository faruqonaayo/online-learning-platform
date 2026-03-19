import { Enrollment } from "./enrollments.js";
import { Course } from "./courses.js";
class User {
    static numberOfUsers = 0;
    id;
    _name;
    email;
    constructor(id, name, email) {
        this.id = id;
        this._name = name;
        this.email = email;
        User.numberOfUsers++;
    }
    get name() {
        return this._name;
    }
    static getTotalUsers() {
        return User.numberOfUsers;
    }
}
class Student extends User {
    role;
    coursesEnrolled = [];
    constructor(id, name, email) {
        super(id, name, email);
        this.role = "student";
    }
    enroll(courseCode) {
        this.coursesEnrolled.push(new Enrollment(this.id.toString(), courseCode));
    }
}
class Teacher extends User {
    role;
    constructor(id, name, email) {
        super(id, name, email);
        this.role = "teacher";
    }
}
class Admin extends User {
    role;
    constructor(id, name, email) {
        super(id, name, email);
        this.role = "admin";
    }
}
export { User, Student, Teacher, Admin };
//# sourceMappingURL=users.js.map