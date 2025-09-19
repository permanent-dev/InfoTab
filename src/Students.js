class Student {
  constructor(name, age, grade, courses = []) {
     if (!name || typeof name !== 'string') throw new Error('Valid name is required');
    if (!age || isNaN(age)) throw new Error('Valid age is required');
    if (!grade) throw new Error('Grade is required');
    



    this.name = name;
    this.age = age;
    this.grade = grade;
    this.courses = courses;
  }

getInfo() {
    const courseList = this.courses.length 
      ? `\nCourses: ${this.courses.join(', ')}`
      : '\nNo courses enrolled';
    return `${this.name}, Age: ${this.age}, Grade: ${this.grade}${courseList}`;
  }


  updateAge(newAge) {
    this.age = newAge;
  }

  updateGrade(newGrade) {
    this.grade = newGrade;
  }

  enrollCourse(courseName) {
    if (!this.courses.includes(courseName)) {
      this.courses.push(courseName);
    }
  }

  dropCourse(courseName) {
    this.courses = this.courses.filter(c => c !== courseName);
  }




  editCourse(oldCourse, newCourse) {
    const index = this.courses.indexOf(oldCourse);
    if (index !== -1) {
      this.courses[index] = newCourse;
    }
  }


}

export default Student;
