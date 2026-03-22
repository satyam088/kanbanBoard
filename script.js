const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
const tasks = document.querySelectorAll('.task');
const columns = [todo,progress ,done];
let tasksData = {};


function loadPreviousTask(){
    if(localStorage.getItem('tasks')){
    const data = JSON.parse(localStorage.getItem('tasks'));
    // console.log(data);
    for(let col in data){
        currCol = document.querySelector(`#${col}`);
        colData = data[col];
        // console.log(data[col]);
        for(let  task in data[col]){
            let taskData = colData[task];
            // console.log(taskData);
            let card = document.createElement('div');
            let h2 = document.createElement('h2');
            let p = document.createElement('p');
            let btn = document.createElement('button');
            btn.classList.add('delete-btn');
            card.setAttribute('draggable','true');
            h2.textContent = taskData.tittle;
            p.textContent = taskData.desc;
            btn.textContent = "Delete";
            card.append(h2,p,btn);
            card.classList.add('task');
            card.addEventListener('drag',saveDragElement);
            currCol.append(card);
        }
    }
    addDelete();
}
}




function saveDragElement(e){
    dragElement = this;
}
tasks.forEach(task =>{
    task.addEventListener('drag', saveDragElement);
});
function addDelete(){
    let delBtns = document.querySelectorAll('.delete-btn');
    let delBtnArr = [...delBtns];
    delBtnArr.forEach((btn )=>{
    btn.addEventListener('click',(e)=>{
        let card = e.target.parentNode;
        card.remove();
        refresh();
        updateLocal();
    });
})
}
function addHoverEffect(columns){
    columns.forEach(col=>{
        col.addEventListener('dragenter' ,function (e){
            e.preventDefault();
            this.classList.add("hover-over");
        });
        col.addEventListener('dragleave' ,function (e){
            e.preventDefault();
            this.classList.remove("hover-over");
        });
        // By default Browser does not allow us to drop anything on anyother element 
        // BY using 'dragover' event and preventing its default beahivior you can allow a element to drop on other
        col.addEventListener('dragover',function (e){
            e.preventDefault();
            // this eventlistner is allowing you to drop any element on this
        });
        // this listner telling you that something is dropped on the element 
        col.addEventListener('drop',function (e){
            e.preventDefault();
            // console.log( dragElement);
            // console.log( col);
            col.appendChild(dragElement);
            col.classList.remove('hover-over');
            refresh();
            updateLocal();
        });
    });
}
function refresh(){
    columns.forEach((e)=>{
        // update counts
        const tasks = e.querySelectorAll('.task');
        const count = e.querySelector('.right');
        count.textContent = tasks.length;
        // update local Storage
    });
}
function updateLocal(){
    columns.forEach((col)=>{
        const tasks = col.querySelectorAll('.task');
            tasksData[col.id] = Array.from(tasks).map((t)=>{
            return {
                tittle : t.querySelector('h2').textContent,
                desc : t.querySelector('h2').textContent,
            }
        });
        localStorage.setItem('tasks',JSON.stringify(tasksData));
    });
}





// Modal related code
const modal = document.querySelector('.modal');
const modalToggleBtn = document.querySelector('#toggle-modal');
const modalBG = document.querySelector('.bg');
const addTaskBtn = document.querySelector("#add-new-task");
// let delete = document.querySelectorAll()

function modalToggle(e){
    modal.classList.toggle('active');
}

modalToggleBtn.addEventListener('click',modalToggle);
modalBG.addEventListener('click',modalToggle);

function addTask(e){
    let taskTittle = document.querySelector("#task-tittle");
    let taskDesc = document.querySelector("#task-desc");
    let task = document.createElement('div');
    let h2 = document.createElement('h2');
    let p = document.createElement('p');
    let btn = document.createElement('button');
    task.setAttribute('draggable','true');
    h2.textContent = taskTittle.value;
    p.textContent = taskDesc.value;
    btn.textContent = "Delete";
    btn.classList.add('delete-btn');
    task.append(h2,p,btn);
    task.classList.add('task');
    task.addEventListener('drag',saveDragElement);
    todo.append(task);
    modalToggle();
    addDelete();
    refresh();
    updateLocal();
}
addTaskBtn.addEventListener('click', addTask);

// IIFE 
(function (){
    loadPreviousTask();
    addHoverEffect(columns);
    addDelete();
    refresh();
    // localStorage.setItem('tasks',JSON.stringify(tasks));
})();










