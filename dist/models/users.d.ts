import { Enrollment } from "./enrollments.js";
import { Course } from "./courses.js";
interface Enrollable {
    enroll(courseCode: Course): void;
}
declare abstract class User {
    private static numberOfUsers;
    readonly id: number;
    protected _name: string;
    email: string;
    abstract role: string;
    constructor(id: number, name: string, email: string);
    get name(): string;
    static getTotalUsers(): number;
}
declare class Student extends User implements Enrollable {
    role: string;
    coursesEnrolled: Enrollment[];
    constructor(id: number, name: string, email: string);
    enroll(courseCode: Course): void;
}
declare class Teacher extends User {
    role: string;
    constructor(id: number, name: string, email: string);
}
declare class Admin extends User {
    role: string;
    constructor(id: number, name: string, email: string);
}
export { User, Student, Teacher, Admin };
//# sourceMappingURL=users.d.ts.map