//1
// var now = new Date();
// document.write(now);

//2
// var months = ["January","February","March","April","May","June",
//               "July","August","September","October","November","December"];
// var now = new Date();
// alert(months[now.getMonth()]);

//3
// var days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
// var now = new Date();
// alert(days[now.getDay()]);

//4
// var day = new Date().getDay();

// if (day === 0 || day === 6) {
//     document.write("It's Fun day");
// }

//5
// var date = new Date().getDate();

// if (date < 16) {
//     document.write("First fifteen days of the month");
// } else {
//     document.write("Last days of the month");
// }

//6
// var d = new Date();
// minutes = d.getTime() / (1000 * 60);

// document.write("Minutes since Jan 1, 1970: " + Math.floor(minutes));

//7
// var hours = new Date().getHours();

// if (hours < 12) {
//     alert("Its AM");
// } else {
//     alert("Its PM");
// }

//8
// var laterDate = new Date(2020, 11, 31);
// document.write(laterDate);

//9
// var ramadan = new Date("June 18, 2015");
// var today = new Date();

// var diff = today - ramadan;
// var days = Math.floor(diff / (1000 * 60 * 60 * 24));

// alert(days + " days have passed since 1st Ramadan, 2015");

//10
// var start2015 = new Date("Jan 1, 2015");
// var now = new Date();

// var seconds = Math.floor((now - start2015) / 1000);
// document.write("Seconds elapsed since 2015: " + seconds);

//11
// var now = new Date();
// now.setHours(now.getHours() + 1);

// document.write(now);

//12
// var d = new Date();
// d.setFullYear(d.getFullYear() - 100);

// alert(d);

//13
// var age = +prompt("Enter your age:");
// var year = new Date().getFullYear() - age;

// document.write("Your birth year is " + year);

//14
// var customerName = "M. Yaseen";
// var units = 410;
// var chargesPerUnit = 16;
// var lateSurcharge = 350;

// var netAmount = units * chargesPerUnit;
// var grossAmount = netAmount + lateSurcharge;

// var monthNames = ["January","February","March","April","May","June",
//                   "July","August","September","October","November","December"];
// var month = monthNames[new Date().getMonth()];

// document.write("<h2>K-Electric Bill</h2>");
// document.write("Customer Name: " + customerName + "<br>");
// document.write("Month: " + month + "<br>");
// document.write("Number of units: " + units + "<br>");
// document.write("Charges per unit: " + chargesPerUnit + "<br><br>");
// document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
// document.write("Late Payment Surcharge: " + lateSurcharge.toFixed(2) + "<br>");
// document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));

