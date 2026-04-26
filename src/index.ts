import { capitalize, reverseString } from "./stringUtils.js";
import { Finance } from "./finance.js";
import { UserManagement } from "./userManagement.js";
import { generateFibonacci, generatePrimeNumbers } from "./sequenceUtils.js";

const loan = new Finance.LoanCalculator(100000, 5, 15);
const monthlyPayment = loan.calculateMonthlyPayment();
const myAdmin = new UserManagement.Admin.AdminUser(
  "Tom Kruz",
  "tom@proton.com",
);

console.log(capitalize("неистовый"));
console.log(reverseString("полиндром"));
console.log("Ежемесячный платеж:", monthlyPayment.toFixed(2));

console.log(
  `Админ: ${myAdmin.name},Email: ${myAdmin.email}, Суперправа: ${myAdmin.isSuperAdmin}`,
);
myAdmin.setSuperAdminRights(true);
console.log(
  `Админ: ${myAdmin.name},Email: ${myAdmin.email}, Суперправа: ${myAdmin.isSuperAdmin}`,
);

console.log("Последовательность Фибоначчи до 100:", generateFibonacci(100));
console.log("Простые числа до 30:", generatePrimeNumbers(30));
