// Array of Student Objects
let students = [
    { id: 1, name: "Ana Reyes", course: "BSIT", grade: 92 },
    { id: 2, name: "Ben Cruz", course: "BSIT", grade: 74 },
    { id: 3, name: "Carla Lim", course: "BSED", grade: 88 },
    { id: 4, name: "Dino Batucan", course: "BSIT", grade: 85 },
    { id: 5, name: "Ella Santos", course: "BSED", grade: 90 }
];

// Display Student Records
function renderTable(list) {
    let rows = document.getElementById("rows");

    if (list.length === 0) {
        rows.innerHTML = '<tr><td colspan="5">No records yet.</td></tr>';
        return;
    }

    let html = "";

    for (let i = 0; i < list.length; i++) {
        let student = list[i];

        html += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.grade}</td>
                <td>
                    <button class="delete-btn" onclick="removeStudent(${i})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    }

    rows.innerHTML = html;
}

// Add Student Record
document.getElementById("addForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let newStudent = {
        id: Number(document.getElementById("studentId").value),
        name: document.getElementById("studentName").value,
        course: document.getElementById("course").value,
        grade: Number(document.getElementById("grade").value)
    };

    students.push(newStudent);

    renderTable(students);
    this.reset();
});

// Edit Student Grade
document.getElementById("editForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let id = Number(document.getElementById("editId").value);
    let newGrade = Number(document.getElementById("newGrade").value);

    let index = students.findIndex(student => student.id === id);

    if (index !== -1) {
        students[index].grade = newGrade;
        renderTable(students);
        alert("Student grade updated successfully!");
    } else {
        alert("Student ID not found!");
    }

    this.reset();
});

// Remove Student Record
function removeStudent(index) {
    if (index >= 0 && index < students.length) {
        students.splice(index, 1);
        renderTable(students);
    }
}

// Initial Display
renderTable(students);