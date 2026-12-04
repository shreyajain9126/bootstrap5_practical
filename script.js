
// Navigate to student records page
const viewBtn = document.getElementById("viewBtn");

if (viewBtn) {
    viewBtn.addEventListener("click", function() {
        window.location.href = "students.html";
    });
}


// Static student records
const students = [
    { roll: 101, name: "Riya", marks: 85 },
    { roll: 102, name: "Aman", marks: 90 },
    { roll: 103, name: "Priya", marks: 78 },
    { roll: 104, name: "Rahul", marks: 88 },
    { roll: 105, name: "Neha", marks: 92 }
];


// Display records in HTML table
const table = document.getElementById("studentTable");

if (table) {
    students.forEach(function(student) {

        const row = `
            <tr>
                <td>${student.roll}</td>
                <td>${student.name}</td>
                <td>${student.marks}</td>
            </tr>
        `;

        table.innerHTML += row;
    });
}
