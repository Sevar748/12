let adminList = document.querySelector(".adminList")
let studentlist = document.querySelector(".student-list")



// admin start

function adminRender(arr, list) {
    list.innerHTML = null;
    arr.forEach(item => {
        let elitem = document.createElement("div");
        elitem.innerHTML = `
        <img class="rounded-[50%] ml-[85px] mb-[15px]" src="./images/dashboard-img.png" alt="Man" width="140" height="215">
        <h2 class="font-bold text-[17px] flex justify-center mb-[7px]">
            ${item.adminName} ${item.adminSurename}
        </h2>
        <span class="font-medium text-[14px] text-[#FEAF00] flex justify-center">Admin</span>
        <button class="flex items-center gap-[15px] bg-[#FEAF00] cursor-pointer py-[10px] px-[40px] rounded-md mt-[60px] m-auto">
            <img src="./images/Vector.svg" alt=""> Teachers
        </button>
        `;
        list.appendChild(elitem);
    });
}

axios.get("http://localhost:3000/users")
    .then(res => {
        adminRender(res.data, adminList);
    })
    .catch(error => {
        console.error("Ошибка при получении администраторов:", error);
    });
// admin end


// student start

function studentsRender(arr, list) {
    list.innerHTML = null;
    arr.forEach(item => {
        let elitem = document.createElement("div");
        elitem.className = "bg-white rounded-xl flex items-center gap-[73px]";
        elitem.innerHTML = `
        <img class="rounded-xl p-2 ml-[10px]" src="./images/dashboard-img.png" alt="Avatar" width="75" height="55">
        <p class="font-regular text-[13px]">${item.name}</p>
        <p class="font-regular text-[13px]">${item.email}</p>
        <p class="font-regular text-[13px]">${item.phone}</p>
        <p class="font-regular text-[13px]">${item.enroll}</p>
        <p class="font-regular text-[13px]">${item.date}</p>
        <div class="flex items-center justify-center gap-[20px] pl-[60px]">
            <img class="pt-[10px]" src="./images/more.svg" alt="" width="35" height="19">
            <img src="./images/pen.svg" alt="" width="20" height="19">
            <img src="./images/trash.svg" alt="" width="20" height="19">
        </div>
        `;
        list.appendChild(elitem);
    });
}

axios.get("http://localhost:3000/teachers")
    .then(res => {
        studentsRender(res.data, studentlist);
    })
    .catch(error => {
        console.error("Ошибка при получении студентов:", error);
    });
// student end
