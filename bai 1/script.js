const btnAdd = document.getElementById("btnAdd");
const btnClose = document.getElementById("btnClose");
const modal = document.getElementById("modal");
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const totalStudent = document.getElementById("totalStudent");
const avgScore = document.getElementById("avgScore");
const message = document.getElementById("message");
const formTitle = document.getElementById("formTitle");

let students = [];
let editIndex = -1;

loadStudents();

btnAdd.addEventListener("click", () => {
    modal.style.display = "block";
    formTitle.innerText = "Thêm Sinh Viên";
});

btnClose.addEventListener("click", () => {
    closeForm();
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeForm();
    }
});

studentForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const student = {
        id: document.getElementById("studentId").value.trim(),
        name: document.getElementById("fullName").value.trim(),
        birthday: document.getElementById("birthday").value,
        className: document.getElementById("className").value.trim(),
        score: parseFloat(document.getElementById("score").value),
        email: document.getElementById("email").value.trim()
    };

    if (!validateStudent(student)) {
        return;
    }

    if (editIndex === -1) {

        students.push(student);

        showMessage("Thêm sinh viên thành công");

    } else {

        students[editIndex] = student;

        showMessage("Cập nhật sinh viên thành công");

        editIndex = -1;
    }

    saveStudents();

    renderStudents();

    closeForm();
});

studentTable.addEventListener("click", function (e) {

    const index = e.target.dataset.index;

    if (e.target.classList.contains("edit-btn")) {

        editStudent(index);

    }

    if (e.target.classList.contains("delete-btn")) {

        deleteStudent(index);

    }

});

function renderStudents() {

    studentTable.innerHTML = "";

    if (students.length === 0) {

        studentTable.innerHTML = `
        <tr>
            <td colspan="7">
                Chưa có dữ liệu sinh viên
            </td>
        </tr>
        `;

        updateStatistics();

        return;
    }

    students.forEach((sv, index) => {

        studentTable.innerHTML += `
        <tr>

            <td>${sv.id}</td>
            <td>${sv.name}</td>
            <td>${sv.birthday}</td>
            <td>${sv.className}</td>
            <td>${sv.score}</td>
            <td>${sv.email}</td>

            <td>

                <button
                    class="btn btn-edit edit-btn"
                    data-index="${index}">
                    Sửa
                </button>

                <button
                    class="btn btn-delete delete-btn"
                    data-index="${index}">
                    Xóa
                </button>

            </td>

        </tr>
        `;
    });

    updateStatistics();
}

function editStudent(index) {

    const sv = students[index];

    document.getElementById("studentId").value = sv.id;
    document.getElementById("fullName").value = sv.name;
    document.getElementById("birthday").value = sv.birthday;
    document.getElementById("className").value = sv.className;
    document.getElementById("score").value = sv.score;
    document.getElementById("email").value = sv.email;

    editIndex = index;

    formTitle.innerText = "Cập Nhật Sinh Viên";

    modal.style.display = "block";
}

function deleteStudent(index) {

    const confirmDelete =
        confirm("Bạn có chắc muốn xóa?");

    if (!confirmDelete) return;

    students.splice(index, 1);

    saveStudents();

    renderStudents();

    showMessage("Xóa thành công");
}

function updateStatistics() {

    totalStudent.innerText =
        students.length;

    if (students.length === 0) {

        avgScore.innerText = "0";

        return;
    }

    let total = 0;

    students.forEach(sv => {
        total += Number(sv.score);
    });

    avgScore.innerText =
        (total / students.length).toFixed(2);
}

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

function loadStudents() {

    const data =
        localStorage.getItem("students");

    if (data) {

        students = JSON.parse(data);

    }

    renderStudents();
}

function showMessage(text) {

    message.innerText = text;

    setTimeout(() => {

        message.innerText = "";

    }, 3000);
}

function closeForm() {

    modal.style.display = "none";

    studentForm.reset();

    editIndex = -1;
}

function validateStudent(student) {

    if (
        student.id === "" ||
        student.name === "" ||
        student.className === ""
    ) {

        alert("Không được để trống");

        return false;
    }

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(student.email)) {

        alert("Email không hợp lệ");

        return false;
    }

    if (
        student.score < 0 ||
        student.score > 10
    ) {

        alert("Điểm phải từ 0 đến 10");

        return false;
    }

    return true;
}