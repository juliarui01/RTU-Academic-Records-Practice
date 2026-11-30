// SAMPLE ACADEMIC RECORDS
const academicRecords = {

    first: {
        gpa: "1.75",
        units: 21,
        standing: "Good Standing",
        courses: [
            {
                code: "IT 201",
                title: "Data Structures and Algorithms",
                units: 3,
                grade: "1.75"
            },
            {
                code: "IT 202",
                title: "Object-Oriented Programming",
                units: 3,
                grade: "1.50"
            },
            {
                code: "IT 203",
                title: "Discrete Mathematics",
                units: 3,
                grade: "2.00"
            },
            {
                code: "IT 204",
                title: "Human-Computer Interaction",
                units: 3,
                grade: "1.75"
            }
        ]
    },

    second: {
        gpa: "1.50",
        units: 18,
        standing: "Good Standing",
        courses: [
            {
                code: "IT 205",
                title: "Web Development",
                units: 3,
                grade: "1.50"
            },
            {
                code: "IT 206",
                title: "Database Management",
                units: 3,
                grade: "1.25"
            },
            {
                code: "IT 207",
                title: "Information Management",
                units: 3,
                grade: "1.75"
            }
        ]
    },

    summer: {
        gpa: "1.75",
        units: 6,
        standing: "Good Standing",
        courses: [
            {
                code: "IT 208",
                title: "Introduction to Programming",
                units: 3,
                grade: "1.75"
            },
            {
                code: "IT 209",
                title: "Computer Fundamentals",
                units: 3,
                grade: "1.75"
            }
        ]
    }

};


// GET HTML ELEMENTS
const semesterSelect = document.getElementById("semester");
const gpaDisplay = document.getElementById("currentGPA");
const unitsDisplay = document.getElementById("unitsEnrolled");
const standingDisplay = document.getElementById("academicStanding");
const gradesDisplay = document.getElementById("courseGrades");


// UPDATE ACADEMIC RECORDS
function updateAcademicRecords() {

    const selectedSemester = semesterSelect.value;
    const records = academicRecords[selectedSemester];

    if (!records) return;

    gpaDisplay.textContent = records.gpa;
    unitsDisplay.textContent = records.units;
    standingDisplay.textContent = records.standing;

    gradesDisplay.innerHTML = "";

    records.courses.forEach(function(course) {

        const row = `
            <tr>
                <td>${course.code}</td>
                <td>${course.title}</td>
                <td>${course.units}</td>
                <td>${course.grade}</td>
            </tr>
        `;

        gradesDisplay.innerHTML += row;

    });

}


// DETECT SEMESTER CHANGES
semesterSelect.addEventListener("change", updateAcademicRecords);


// DISPLAY INITIAL RECORDS
updateAcademicRecords();

