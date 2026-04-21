// import { APIRequestContext, request } from "@playwright/test";

// // let request:APIRequestContext = await request.
// // const response  = await request.get("");
// const json = await response.json();
// json.departments.forEach((dept: any) => {
//     console.log("Department:", dept.name);
//     console.log("Head:", dept.head);
// });

// // Access Nested Employees
// json.departments.forEach((dept: any) => {
//     dept.employees.forEach((emp: any) => {
//         console.log(emp.name, emp.position, emp.experience);
//     });
// });

// //  Find Specific Employee
// const employee = json.departments
//     .flatMap((dept: any) => dept.employees)
//     .find((emp: any) => emp.name === "John Doe");

// console.log(employee);

// //get all employees
// const allEmployees = json.departments
//     .flatMap((dept: any) => dept.employees);

// console.log(allEmployees);

// //filter example
// const experienced = json.departments
//     .flatMap((dept: any) => dept.employees)
//     .filter((emp: any) => emp.experience > 5);

// console.log(experienced);

// //get emp name
// const names = json.departments
//     .flatMap((d: any) => d.employees)
//     .map((e: any) => e.name);

// console.log(names);