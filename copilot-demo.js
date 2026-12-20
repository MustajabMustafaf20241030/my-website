function calculateTotalCost(price, quantity) {
  if (price <= 0 || quantity <= 0) {
    return "Invalid input";
  }

  const totalCost = price * quantity;
  return totalCost;
}

console.log(calculateTotalCost(10, 3));
console.log(calculateTotalCost(25, 4));
console.log(calculateTotalCost(7.5, 2));
console.log(calculateTotalCost(0, 3));
console.log(calculateTotalCost(10, -1));
console.log(calculateTotalCost(-5, 2));

function calculateTax(price, taxRate) {
    const tax = price * (taxRate / 100);
    return tax;
}

console.log(calculateTax(1000, 5));
console.log(calculateTax(2000, 10));

function checkDiscount(price) {
    if (price >= 5000) {
        return "20% Discount";
    } else if (price >= 2000) {
        return "10% Discount";
    } else {
        return "No Discount";
    }
}

console.log(checkDiscount(6000));
console.log(checkDiscount(3000));
console.log(checkDiscount(1000));

function checkResult(marks) {
    if (marks >= 50) {
        return "Pass";
    } else {
        return "Fail";
    }
}

console.log(checkResult(75));
console.log(checkResult(45));
console.log(checkResult(50));

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

const students = ["Ali", "Ahmed", "Sara", "Mustajab"];

for (let i = 0; i < students.length; i++) {
    console.log(students[i]);
}
const student = {
    name: "Mustajab",
    age: 21,
    marks: 85
};

console.log(student.name);
console.log(student.age);
console.log(student.marks);