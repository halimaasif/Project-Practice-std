  document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let id = document.getElementById("studentId").val().trim();
    let password = document.getElementById("studentPassword").val().trim( );
    let error = document.getElementById("studentError");

    if (id === "" || password === "") {
      error.textContent = "All fields are required";
      return;
    }

    // Demo credentials
    if (id === "" && password === "") {
      alert("Student Login Successful");
      // window.location.href = "student-dashboard.html";
    } else {
      error.textContent = "Invalid Student ID or Password";
    }
  });