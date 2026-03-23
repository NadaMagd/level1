var form = document.getElementById("regForm");
var dataList = document.getElementById("dataList");

var students = []; // Array to store submitted data

form.addEventListener("submit", function (e) {
  e.preventDefault(); // منع إعادة تحميل الصفحة

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();

  // التحقق من الإدخالات
  if (name === "" || email === "" || phone === "") {
    alert("Please fill all fields");
    return;
  }

  // إنشاء object للطالب
  var student = {
    name: name,
    email: email,
    phone: phone,
  };

  students.push(student); // إضافة للـ array

  // عرض البيانات
  displayData();

  form.reset(); // تفريغ الفورم
});

function displayData() {
  dataList.innerHTML = ""; // مسح القديم

  students.forEach(function (stu, index) {
    var li = document.createElement("li");
    li.innerText = `${index + 1}. ${stu.name} - ${stu.email} - ${stu.phone}`;
    dataList.appendChild(li);
  });
}
// var addBtn = document.getElementById("addBtn");
// var taskInput = document.getElementById("taskInput");
// var taskList = document.getElementById("taskList");

// addBtn.addEventListener("click", function() {
//     var task = taskInput.value.trim();
//     if(task !== "") {
//         var li = document.createElement("li");

//         // اسم المهمة
//         var taskText = document.createElement("span");
//         taskText.innerText = task;

//         // زرار Done
//         var doneBtn = document.createElement("button");
//         doneBtn.innerText = "Done";

//         doneBtn.addEventListener("click", function() {
//             li.classList.toggle("done");
//         });

//         // زرار Delete
//         var deleteBtn = document.createElement("button");
//         deleteBtn.innerText = "Delete";

//         deleteBtn.addEventListener("click", function() {
//             taskList.removeChild(li);
//         });

//         // مجموعة الأزرار
//         var buttonsDiv = document.createElement("div");
//         buttonsDiv.classList.add("task-buttons");
//         buttonsDiv.appendChild(doneBtn);
//         buttonsDiv.appendChild(deleteBtn);

//         li.appendChild(taskText);
//         li.appendChild(buttonsDiv);

//         taskList.appendChild(li);

//         taskInput.value = "";
//     } else {
//         alert("Please enter a task");
//     }
// });

// var addBtn = document.getElementById("addBtn");
// var studentInput = document.getElementById("studentInput");
// var studentList = document.getElementById("studentList");

// addBtn.addEventListener("click", function () {
//   var name = studentInput.value.trim();

//   if (name !== "") {
//     var studentItem = document.createElement("p"); // إنشاء عنصر جديد
//     studentItem.innerText = name; // إضافة الاسم
//     studentList.appendChild(studentItem); // إضافته للقائمة
//     studentInput.value = ""; // تفريغ الـ input
//   } else {
//     alert("Please enter a name");
//   }
// });

// var sections = ["Home", "About", "Contact"];

// console.log(sections[0]);
// console.log(sections[1]);
// console.log(sections[2]);

// var button = document.getElementById("btn");
// var box = document.getElementById("box");

// button.addEventListener("click", function () {
//   box.style.backgroundColor = "rgb(200, 231, 28)";
// });

// var button2 = document.getElementById("btnsecond");

// button2.addEventListener("click", function () {
//   box.style.backgroundColor = "rgb(74, 174, 54)";
// });

// function okFunction() {
//   document.write("You pressed OK");
// }

// function cancelFunction() {
//   document.write("You pressed Cancel");
// }

// //hoisting
// console.log(myName); //undefined
// let myName = "st smart kids";
// console.log(myName); // "st smart kids"
// //=============

// console.log(x);
// var x = "st smart kids";
// console.log(x);

// //loop
// for (let i = 0; i < 5; i++) {
//     console.log(i);
// }

// //variables
// let myName = "st smart kids";
// var  age = 10;
// const pi = 3.14;
// console.log(myName);
// console.log(age);
// console.log(pi);

// //if conditions
// let score = 60;

// if (score >= 50) {
//     alert("You passed!");
// } else {
//     alert("Try again!");
// }
