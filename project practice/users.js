if(!localStorage.getItem("admin")){
    localStorage.setItem("admin",JSON.stringify({
        Username:"Admin",
        Password:"Admin@12345"
    }));
}

if(!localStorage.getItem("student")) {
    localStorage.setItem("student",JSON.stringify({
        Email:"Student@gmail.com",
        Password:"std@12345"
    }));
}   