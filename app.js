console.log("Hello, World!");
function addTask(){
    let input= document.getElementById("taskInput").value;
    let task= input.value;
    if (task ==="") return
    let li= document.createElement("li");
    li.textContent= task;
    li.onclick= function(){
        li.remove();
    }
    document.getElementById("taskList").appendChild(li);
    input.value="";
}
let time=1500;
let timer;
function startTimer(){
    if (timer) return;
    timer= setInterval(function(){
        time--;
        let minutes= Math.floor(time/60);
        let seconds= time%60;
        document.getElementById("timer").textContent= `${minutes}:${seconds<10? "0": ""}${seconds <10? "0": ""}${seconds}`;
        if (time <=0){
            clearInterval(timer);
            timer= null;
            alert("Time's up!");
        }
    }, 1000);

}
function resetTimer(){
    clearInterval(timer);
    timer= null;
    time=1500;
    document.getElementById("timer").textContent= "25:00";
}
function stopTimer(){
    clearInterval(timer);
    timer= null;
}
const themeBtn= document.getElementById("themeToggle");
themeBtn.addEventListener("click", ()=>{
        document.body.classList.toggle("light");
});