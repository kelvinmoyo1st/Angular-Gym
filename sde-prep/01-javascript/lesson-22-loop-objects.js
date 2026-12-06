const employees = [
  { name: "Kelvin", salary: 810000 },
  { name: "Okati", salary: 100000 },
  { name: "Gouno", salary: 900000 }
];

for (let i = 0; i < employees.length; i++) {
  console.log(`${employees[i].name} earns $${employees[i].salary}`);
}