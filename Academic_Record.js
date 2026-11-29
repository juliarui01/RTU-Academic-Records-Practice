// Get the semester dropdown
const semesterSelect = document.getElementById("semester");

// Detect when the student selects a semester
semesterSelect.addEventListener("change", function() {

    const selectedSemester = semesterSelect.value;

    alert("You selected: " + selectedSemester);

});

