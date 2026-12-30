

/*


// let addBtn = document.getElementById("addBtn");

// addBtn.addEventListener("click", function () {

//     let name = document.getElementById("name").value;

//     let roll = Number(document.getElementById("roll").value);

//     let marks = Number(document.getElementById("marks").value);

//     if (!name || !roll || marks < 0 || marks > 100) {
//         alert("Please enter valid information");
//         return;
//     }

//     let student = {
//         name: name,
//         roll: roll,
//         marks: marks
//     };

//     students.push(student);

//     showStudents();
// });

// function showStudents() {

//     let output = students.map(function(student) {

//         return `
//             <p>
//                 Name: ${student.name}
//                 | Roll: ${student.roll}
//                 | Marks: ${student.marks}
//             </p>
//         `;

//     });

//     document.getElementById("studentList").innerHTML = output.join("");
// }

// document.getElementById("passBtn").addEventListener("click", function() {

//     let passed = students.filter(function(student) {
//         return student.marks >= 40;
//     });

//     document.getElementById("studentList").innerHTML =
//         passed.map(student => `
//             <p>${student.name} - Passed</p>
//         `).join("");

// });








/*
let students = [
    { id: 1, name: "Ariful", roll: 101, marks: 85 },
    { id: 2, name: "Rahim", roll: 102, marks: 35 },
    { id: 3, name: "Karim", roll: 103, marks: 70 }
];

let editId = null;

// Add Student
document.getElementById("addBtn").addEventListener("click", function () {

    let name = document.getElementById("name").value.trim();
    let roll = Number(document.getElementById("roll").value);
    let marks = Number(document.getElementById("marks").value);

    if (!name || !roll || marks < 0 || marks > 100 ||
        document.getElementById("roll").value === "" ||
        document.getElementById("marks").value === "") {
        alert("Please enter valid information");
        return;
    }

    // Edit Mode
    if (editId !== null) {

        let student = students.find(s => s.id === editId);

        student.name = name;
        student.roll = roll;
        student.marks = marks;

        editId = null;

        document.getElementById("addBtn").innerText = "Add Student";

    } else {

        // New Student
        let student = {
            id: Date.now(),
            name: name,
            roll: roll,
            marks: marks
        };

        students.push(student);
    }

    clearForm();
    showStudents();

});

// Clear Form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("marks").value = "";

}

// Show Records
function showStudents() {

    let search = document.getElementById("search").value.toLowerCase();

    let filter = document.getElementById("filter").value;

    // Search + Filter
    let result = students.filter(function(student) {

        let matchSearch = student.name.toLowerCase().includes(search);

        let matchFilter =
            filter === "all" ||
            (filter === "pass" && student.marks >= 40) ||
            (filter === "fail" && student.marks < 40);

        return matchSearch && matchFilter;

    });

    // Display Records
    let output = result.map(function(student) {

        let status = student.marks >= 40 ? "Pass" : "Fail";

        return `
            <tr>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.marks}</td>
                <td>${status}</td>

                <td>
                    <button onclick="editStudent(${student.id})">
                        Edit
                    </button>

                    <button onclick="deleteStudent(${student.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

    document.getElementById("studentList").innerHTML =
        output.join("");

    // Total Students
    document.getElementById("total").innerText =
        "Total Students: " + students.length;

    // Average Marks
    let average = students.length
        ? students.reduce((sum, s) => sum + s.marks, 0) / students.length
        : 0;

    document.getElementById("average").innerText =
        "Average Marks: " + average.toFixed(2);

}

// Edit Student
function editStudent(id) {

    let student = students.find(s => s.id === id);

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("marks").value = student.marks;

    editId = id;

    document.getElementById("addBtn").innerText = "Update Student";

}

// Delete Student
function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete?")) return;

    students = students.filter(s => s.id !== id);

    showStudents();

}

// Search Event
document.getElementById("search").addEventListener("input", showStudents);

// Filter Event
document.getElementById("filter").addEventListener("change", showStudents);

// Initial Display
showStudents();






// add student

let addstudent = [];
let editevalue = null; 


let add = document.getElementById('add');
add.addEventListener('click',function(){
    let name = document.getElementById('name').value;
    let rool = Number(document.getElementById('rool').value);
    let mark = Number(document.getElementById('mark').value);
// let out =name +rool +mark
// console.log(out)


// condition
if(!name || !rool || mark < 0 || mark > 100){
   alert(`pless my frend ,Name=${name} Rool=${rool} Mark=${mark} `)
  return;
}


if(editevalue != null ){
    

    let inputvalue = addstudent.find(s => s.id === editevalue);

    inputvalue.name = name;
    inputvalue.rool = rool;
    inputvalue.mark = mark;

    editevalue = null;
    
    document.getElementById('add').innerText = "add students";
}else{
    let inputvalue ={
      id : Date.now(),   
    name :name,
    rool:rool,
    mark:mark
}

addstudent.push(inputvalue);

// console.log(addstudent);
};


clearfrom();
showstudentlist();


});


// Clear Form

function clearfrom(){
    document.getElementById('name').value="";
    document.getElementById('rool').value="";
    document.getElementById('mark').value="";
}


// Show Records

function showstudentlist(){
let search = document.getElementById("search").value.toLowerCase();

let filter = document.getElementById("filter").value;

// Searc + Filter

let result = addstudent.filter(function(student){
   let matchSearch = student.name.toLowerCase().includes(search);
   let matchfilter = 
   filter === "all" ||
   (filter === "pass" && student.mark >= 40 )
   || 
   (filter === "pass" && student.mark < 40 );
   return matchSearch && matchfilter;
});


// Display Recorde 

let output = result .map(function(student){
    let status = student.mark >= 40 ? "pass" : "Fail";
    return ` <tr>
             <td> ${student.name} </td>
             <td>${student.rool}</td>
             <td>${student.mark}</td>
             <td>${status}</td>

             <td>
             <button onclick="editstudent(${student.id})">Edit</button>
             <button onclick="deleteStudent(${student.id})">
             Delete </button>
             </td>
             </tr>

    `;
});

document.getElementById("studentlist").innerHTML=output.join("");

// Total students 
document.getElementById("total").innerText = "Total Students" + addstudent.length;

// Average Mark 

// let average = addstudent.length ?






//     let average = students.length
//         ? students.reduce((sum, s) => sum + s.marks, 0) / students.length
//         : 0;

//     document.getElementById("average").innerText =
//         "Average Marks: " + average.toFixed(2);








}





// texting

// function click(){
// let value = document.getElementById('valuee').value;

// let vag = value % 2;




// if(vag===0){
//     console.log("even number")
// }else{
//     console.log('old numver')
// }

// console.log(vag)
// }


// function click() {

//     let value = Number(document.getElementById('value').value);

//     let vag = value % 2;

//     if (vag === 0) {
//         console.log("Even Number");
//     } else {
//         console.log("Odd Number");
//     }

//     console.log(vag);
// }


// // console.log(click())

// let count = [10,25,15];

// console.log(Math.max(...count))


let sam=0;
let samation = 10;

for(i = 0; i<samation+1; i++){
console.log( i + "number" , sam = sam+i )


}


*/






let students = JSON.parse(localStorage.getItem("students")) || [];
let editId = null;
let not = "!";
 let addbutton = document.getElementById("add");
addbutton.addEventListener("click", function() {
  let name = document.getElementById("name").value;
  let rool = Number(document.getElementById("rool").value);
  let mark =Number(document.getElementById("mark").value);
  let number =Number(document.getElementById("Number").value);
 
if(!name || !rool || mark < 0 || mark > 100 || !number){
   alert(`pless my frend ,Name=${not} Rool=${not} Mark=${not} Phone = ${not} `)
  return;
}
if(editId !== null){
   let studentedit = students.find(student => student.id === editId)
   studentedit.name=name;
   studentedit.rool=rool;
   studentedit.mark=mark;

  
           editId = null;
         
            document.getElementById("add").innerText = "Add Student";
}else{
 let object ={
    id:Date.now(),
    name: name,
    rool: rool,
    mark: mark,
    number : number
  }
  students.push(object);

}

 
// students.length=number;
// number++;
//   students.push(object);
// number--;






  localStorage.setItem("students", JSON.stringify(students));
// console.clear();

 console.log(students);

resete();
output();
//   console.log(number);

})


function resete(){
   document.getElementById("name").value="";
   document.getElementById("rool").value="";
   document.getElementById("mark").value="";
   document.getElementById("Number").value="";

};

function output(){

    let output = document.getElementById("output");
  
    let option = document.getElementById("option").value;
        let shrce = document.getElementById("shrce").value.toLowerCase();
    
    let filterdstudent = students.filter(student=>{
        
        let status = student.mark >= 33 ? "pass" : "pail";

        let MatchStatus = option === "all" || status === option;

 let matchSearch =
            student.name.toLowerCase().includes(shrce) ||
            String(student.rool).toLowerCase().includes(shrce);


        return MatchStatus && matchSearch;
    })
    






  output.innerHTML= filterdstudent.map(student => `
        <table class="table col-12">
       <tbody>
       <tr class="col-12">
       <td  class="col-2">${student.name}</td>
       <td  class="col-2">${student.rool}</td>
       <td  class="col-2">${student.mark}</td>
       <td  class="col-2">${student.number}</td>
        <td class="col-2">
       <span class="badge badge-warning text-center">
       ${student.mark >= 33 ? "Pass" : "Fail"}
</span>
       </td>
       <td class="col-2">

       <button class="btn btn-success "  onclick="editStudent(${student.id})">
       <i class="fa fa-pencil" aria-hidden="true"></i>
       </button>

      
       <button class="btn btn-danger"  onclick="deleteStudent(${student.id})">
       <i class="fa fa-trash" aria-hidden="true"></i>
       </button>
      
       </td>
       </tr>
       </tbody> 

          
        </table>
        `).join("")




};

function editStudent(id){
    let student = students.find(s => s.id === id);
     document.getElementById("name").value = student.name;
     document.getElementById("rool").value = student.rool;
     document.getElementById("mark").value = student.mark;
     editId = id ;
     document.getElementById("add").innerText="Update Student"
};



function deleteStudent(id) {

    students = students.filter(student => student.id !== id);

    localStorage.setItem("students", JSON.stringify(students));

    output();

};

// option event
   document.getElementById("option").addEventListener("change",output);
// shrce event
 document.getElementById("shrce").addEventListener("input",output);




output();

// let a =[2,4,5,6,6,7];
// a.push(10)
// console.log(a)
























































































