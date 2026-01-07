let loginForm = document.querySelector(".loginForm")

loginForm.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const data = {
        login: evt.target.login.value,
        password: evt.target.password.value
    };

    axios.get("http://localhost:3000/users")
        .then(res => {
            const loginfn = res.data.some(item => item.login === data.login && item.password === data.password);
            if (loginfn) {
                window.location.href = "./dashboard.html";
            } 
        })
});