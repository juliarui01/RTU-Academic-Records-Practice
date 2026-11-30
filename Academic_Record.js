// SAMPLE ACADEMIC RECORDS
const academicRecords = {

    first: {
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
const selectedSemesterDisplay = document.getElementById("selectedSemester");
const gpaDisplay = document.getElementById("currentGPA");
const unitsDisplay = document.getElementById("unitsEnrolled");
const standingDisplay = document.getElementById("academicStanding");
const gradesDisplay = document.getElementById("courseGrades");
const coursesCountDisplay = document.getElementById("totalCourses");

// CALCULATE GPA AUTOMATICALLY
function calculateGPA(courses) {

    let totalGradePoints = 0;
    let totalUnits = 0;

    courses.forEach(function(course) {
        totalGradePoints += course.grade * course.units;
        totalUnits += course.units;
    });

    if (totalUnits === 0) {
        return "N/A";
    }

    return (totalGradePoints / totalUnits).toFixed(2);
}

// UPDATE ACADEMIC RECORDS
function updateAcademicRecords() {

    const selectedSemester = semesterSelect.value;
    const records = academicRecords[selectedSemester];

    const semesterText = semesterSelect.options[semesterSelect.selectedIndex].text;

selectedSemesterDisplay.textContent = "Currently Viewing: " + semesterText;

    if (!records) return;

   gpaDisplay.textContent = calculateGPA(records.courses);
    const totalUnits = records.courses.reduce(function(total, course) {
    return total + course.units;
}, 0);

unitsDisplay.textContent = totalUnits;
  const currentGPA = parseFloat(calculateGPA(records.courses));

if (currentGPA <= 2.00) {
    standingDisplay.textContent = "Good Standing";
} else {
    standingDisplay.textContent = "Needs Improvement";
}

    coursesCountDisplay.textContent = records.courses.length;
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

