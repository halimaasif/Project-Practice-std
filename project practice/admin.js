$("#adminForm").submit(function(A){
    A.preventDefault();

    let Username = $("#adminUser").val().trim();
    let Password = $("#adminPassword").val().trim();

    let passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;
    if(Username === "" || Password === ""){
        alert("Required All Feilds!");
        return;
    }
    if(!passRegex.test(Password)){
        alert("Your password should include at least one uppercase letter, one numeric digit, and one special character.");
        return;
    }

    let Admin = JSON.parse(localStorage.getItem("admin"));
     if(Username === Admin.Username && Password === Admin.Password){
        alert("Admin Login Successful");
        localStorage.setItem("adminloggedIn","True");
     }
     else{
        alert("Admin credentials not recognized");
     }
});
