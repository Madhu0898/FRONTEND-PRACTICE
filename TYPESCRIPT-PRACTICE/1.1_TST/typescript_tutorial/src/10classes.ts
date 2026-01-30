class Employee {
  name: string;
  age: number;
  department: string;

  constructor(name: string, age: number, department: string) {
    this.name = name;
    this.age = age;
    this.department = department;
  }
  employeeDetails() {
    console.log(
      `Employee name is ${this.name}, age is ${this.age} and from ${this.department} department`
    );
  }
}
const employee1 = new Employee("Madhu", 24, "Frontend");
employee1.employeeDetails();

const employee2 = new Employee("Blacky", 26, "Electric");
employee2.employeeDetails();
