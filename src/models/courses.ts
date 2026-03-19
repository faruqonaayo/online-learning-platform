export class Course {
  readonly courseCode: string;
  title: string;

  constructor(courseCode: string, title: string) {
    this.courseCode = courseCode;
    this.title = title;
  }
}
