const employees = [
  { name: "Kelvin", salary: 810000 },
  { name: "Okati", salary: 100000 },
  { name: "Gouno", salary: 900000 }
];

for (const employee of employees) {
  console.log(`${employee.name} earns $${employee.salary}`);
}
