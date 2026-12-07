        const input = document.getElementById("taskInput");
        const button = document.getElementById("addBtn");
        const list = document.getElementById("taskList");
        button.addEventListener("click",function(){
            const text = input.value;
            if(text==="")return;
            const li = document.createElement("li");
            li.textContent=text + "";
            const del = document.createElement("button");
            del.textContent ="delete";
            del.addEventListener("click",function(){
                li.remove();

            });
            li.appendChild(del);
            list.appendChild(li);
            input.value="";
        });