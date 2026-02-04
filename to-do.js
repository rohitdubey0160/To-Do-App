const inputBox =  document.querySelector("#input-box");
const list = document.querySelector("#list-container");

function addTask(){
    if(inputBox.value === ''){
        alert("you must write something!");
    }
    else{
     let li = document.createElement("li")
     li.innerHTML = inputBox.value;
     list.appendChild(li);
     const span = document.createElement("span");
     span.innerHTML = "\u00d7";
     li.appendChild(span)
    }
    inputBox.value = "";
    saveData()
}

list.addEventListener("click",(el)=>{
    if(el.target.tagName === "LI"){
        el.target.classList.toggle("checked");
        saveData()

    }
    else if(el.target.tagName === "SPAN"){
        el.target.parentElement.remove();
        saveData()
    }

    

},false);


function saveData(){
    localStorage.setItem("data",list.innerHTML);
}

function showTask(){
    list.innerHTML = localStorage.getItem("data");
}

showTask();