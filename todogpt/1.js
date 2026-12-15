const input = document.querySelector("#task-input");
const addBtn = document.querySelector("#add-task");
const taskList = document.querySelector("#task-list");




addBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    const taskdata=input.value.trim();
    
    if(taskdata.length>0){
    
        const listtask=document.createElement("li")

        listtask.innerHTML=
        
  ` ${taskdata} <button class=dbtn>done work</button> 
    
   <button class=markimp>mark imp</button> 
 <button class=delbtn>delete</button>`

    // adding lisdata each to the main tasklist
    taskList.appendChild(listtask);
    
    }
    input.value=""
})



// after adding now handling the casses when my btns are clciked i need

// to remove the atsk or make it read if marked imp and erase teh elemtn if deleetd

taskList.addEventListener("click",(event)=>{

// event is the list each one that task that i have craeted

// so i will check the button clcostes to it

const btnclicked=event.target.closest("button")

// now if thereree was a diff page which had the same task list element
// if that will be clicked or something
// adding checks if the btn ic clicked and it belongs to the atsklist

if(btnclicked &&taskList.contains(btnclicked)){
// btn clciked konsa vala if its mark imp then that should be check
const li=btnclicked.closest("li")
if(btnclicked.classList.contains("dbtn")){
    li.style.textDecoration="line-through"
}
else if(btnclicked.classList.contains("markimp")){
    li.style.color="red"
}
else if(btnclicked.classList.contains("delbtn")){
    li.remove()
}

else return;
}



})