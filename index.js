// Try your calculator by hand: npm start
import { calculateBill } from "./bill.js";

console.log("Basic, 50 min, 10 sms, 0.5 GB:", calculateBill("basic", 50, 10, 0.5));
console.log("Plus, 250 min, 80 sms, 2.3 GB:", calculateBill("plus", 250, 80, 2.3));
console.log("Pro, 900 min, 500 sms, 12 GB:", calculateBill("pro", 900, 500, 12));
