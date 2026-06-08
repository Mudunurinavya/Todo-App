let tasks = [

    {
        id:1,
        title:"Design Landing Page",
        desc:"Create responsive UI",
        priority:"high",
        status:"todo"
    },

    {
        id:2,
        title:"Create Dashboard",
        desc:"Develop dashboard layout",
        priority:"medium",
        status:"progress"
    },
    {
        id:3,
        title:"html",
        desc:"review",
        priority:"high",
        status:"todo"
    },

    {
        id:4,
        title:"css",
        desc:"review",
        priority:"medium",
        status:"progress"
    }

];

let currentStatus = "todo";

let draggedTaskId = null;

function renderTasks(){

    document.getElementById("todo").innerHTML = `
        <div class="column-header">
            <h3>To Do</h3>
        </div>
    `;

    document.getElementById("progress").innerHTML = `
        <div class="column-header">
            <h3>In Progress</h3>
        </div>
    `;

    document.getElementById("review").innerHTML = `
        <div class="column-header">
            <h3>Review</h3>
        </div>
    `;

    document.getElementById("completed").innerHTML = `
        <div class="column-header">
            <h3>Completed</h3>
        </div>
    `;

    let statusFilter =
    document.getElementById("statusFilter").value;

    let priorityFilter =
    document.getElementById("priorityFilter").value;

    let searchValue =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

    tasks.forEach(task=>{

        if(

            (statusFilter === "all" ||
            task.status === statusFilter)

            &&

            (priorityFilter === "all" ||
            task.priority === priorityFilter)

            &&

            (task.title.toLowerCase()
            .includes(searchValue))

        ){


            let taskDiv =
            document.createElement("div");

            taskDiv.classList.add("task");

            taskDiv.setAttribute("draggable",true);

            taskDiv.dataset.id = task.id;

            taskDiv.innerHTML = `

                <h4>${task.title}</h4>

                <p>${task.desc}</p>

                <span class="badge ${task.priority}">
                    ${task.priority}
                </span>
            `;

            taskDiv.addEventListener("dragstart",()=>{

                taskDiv.classList.add("dragging");

                draggedTaskId = task.id;
            });


            taskDiv.addEventListener("dragend",()=>{

                taskDiv.classList.remove("dragging");
            });

            document
            .getElementById(task.status)
            .appendChild(taskDiv);
        }

    });

    updateStats();
}

function openTaskForm(status){

    currentStatus = status;

    document
    .getElementById("taskFormContainer")
    .classList.add("active");
}


function closeTaskForm(){

    document
    .getElementById("taskFormContainer")
    .classList.remove("active");
}


function saveTask(){

    let title =
    document.getElementById("taskTitle").value;

    let desc =
    document.getElementById("taskDesc").value;

    let priority =
    document.getElementById("taskPriority").value;


    if(title === "" || desc === ""){

        alert("Please fill all fields");

        return;
    }


    let newTask = {

        id:Date.now(),

        title:title,

        desc:desc,

        priority:priority,

        status:currentStatus
    };

    tasks.push(newTask);

    renderTasks();

    closeTaskForm();

    document.getElementById("taskTitle").value = "";

    document.getElementById("taskDesc").value = "";
}

const columns =
document.querySelectorAll(".column");

columns.forEach(column=>{

    column.addEventListener("dragover",(e)=>{

        e.preventDefault();

        const dragging =
        document.querySelector(".dragging");

        column.appendChild(dragging);
    });

    column.addEventListener("drop",()=>{

        let task =
        tasks.find(task =>
        task.id == draggedTaskId);

        if(task){

            task.status = column.id;
        }
        renderTasks();
    });

});

function updateStats(){

    document.getElementById("totalTasks")
    .innerText = tasks.length;

    let completed =
    tasks.filter(task=>
    task.status === "completed").length;

    document.getElementById("completedTasks")
    .innerText = completed;

    let pending =
    tasks.filter(task=>
    task.status !== "completed").length;

    document.getElementById("pendingTasks")
    .innerText = pending;

    let high =
    tasks.filter(task=>
    task.priority === "high").length;

    document.getElementById("highPriorityTasks")
    .innerText = high;
}

document
.getElementById("statusFilter")
.addEventListener("change",renderTasks);

document
.getElementById("priorityFilter")
.addEventListener("change",renderTasks);

document
.getElementById("searchInput")
.addEventListener("keyup",renderTasks);

renderTasks();
function toggleMenu(){

    document
    .getElementById("dropdownMenu")
    .classList.toggle("show");
}
function showLogoutForm(){

    document
    .getElementById("logoutForm")
    .style.display = "flex";
}

function closeLogoutForm(){

    document
    .getElementById("logoutForm")
    .style.display = "none";
}

function confirmLogout(){

    window.location.href = "login.html";
}
function showProfileForm(){

    document.getElementById("userName").value =
    localStorage.getItem("name") || "";

    document.getElementById("userEmail").value =
    localStorage.getItem("gmail") || "";

    document.getElementById("userPhone").value =
    localStorage.getItem("phoneNumber") || "";

    document.getElementById("profileForm")
    .style.display = "flex";
}
function closeProfileForm(){

    document.getElementById("profileForm")
    .style.display = "none";
}
window.onload = function(){

    let name = localStorage.getItem("name");

    if(name){
        document.getElementById("navbarName").innerText = name;
    }
}
function sendMail(){

    let email = document.getElementById("Email").value.trim();

    if(email === ""){
        alert("Please enter recipient email");
        return;
    }

    let params = {

        email: email,

        task_title: document.getElementById("taskTitle").value,

        name: document.getElementById("taskTitle").value,

        message:
            "Description: " +
            document.getElementById("taskDesc").value +
            "\nPriority: " +
            document.getElementById("taskPriority").value
    };

    emailjs.send(
        "service_n4ztqs6",
        "template_f94cj6v",
        params
    )
    .then(function(response){

        console.log("SUCCESS", response);

        alert("Mail Sent Successfully");

    })
    .catch(function(error){

        console.log("ERROR OBJECT:", error);

        alert(error.text);
    });
} 
