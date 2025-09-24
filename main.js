const input = document.querySelector('#task_input');
const addbtn = document.querySelector('#addbtn');
const list = document.querySelector('#list');
let task = [];

console.log(input);
console.log(addbtn);
console.log(list);

let localStorageData = localStorage.getItem("task array");
console.log(localStorageData);

if (localStorageData !== null) {
    let data = JSON.parse(localStorageData);
    task = data;
    maketodolist();

}
addbtn.addEventListener('click', () => {
    const query = input.value;
    input.value = "";
    if (query.trim() === "") {
        alert("No Value Entered");
        throw new Error("Enter the Value in Input");
    }
    let taskobj = {
        id: Date.now(),
        text: query
    }
    task.push(taskobj);
    localStorage.setItem('task array', JSON.stringify(task));
    maketodolist();
})

function maketodolist() {
    list.innerHTML = "";
    for (let i = 0; i < task.length; i++) {
        let { id, text } = task[i];
        const element = document.createElement('div');
        element.innerHTML = `
        <span class="task" contenteditable="false">${text}</span>
        <button class='edit'>Edit</button>
        <span class="delete"><svg xmlns="https://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM13.4142 13.9997L15.182 15.7675L13.7678 17.1817L12 15.4139L10.2322 17.1817L8.81802 15.7675L10.5858 13.9997L8.81802 12.232L10.2322 10.8178L12 12.5855L13.7678 10.8178L15.182 12.232L13.4142 13.9997ZM9 4V6H15V4H9Z"></path></svg></span>
        `;

        const dltbtn=element.querySelector('.delete');
        const editbtn=element.querySelector('.edit');
        const tasktext=element.querySelector('.task');

        dltbtn.addEventListener('click',()=>{
            //filter the array where click list is not added
             let filterarray=task.filter((taskobj)=>{
                 return taskobj.id!==id;
             });
             //update task array and local storage
             task=filterarray;
             localStorage.setItem('task array',JSON.stringify(task));
             //remove element from DOM.
             list.removeChild(element);
         })

        editbtn.addEventListener('click',()=>{
            if(editbtn.innerText=='Edit'){
                tasktext.setAttribute('contenteditable','true');
                tasktext.focus();
                editbtn.innerText='Save';
            }
            else{
                tasktext.setAttribute('contenteditable','false');
                let updatedtext=tasktext.innerText.trim();
                if(updatedtext!==""){
                    task=task.map((taskobj)=>{
                        if(taskobj.id===id){
                            taskobj.text=updatedtext;
                        }
                        return taskobj;
                    })
                    localStorage.setItem('task array',JSON.stringify(task));


                }
                editbtn.innerText='Edit';
            }
        })
        
        element.classList.add('todo');
        list.appendChild(element);

    }

}



