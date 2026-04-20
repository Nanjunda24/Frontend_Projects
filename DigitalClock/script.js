let clock=document.querySelector(".container");

function getCurrentTime(){
    let date=new Date();
    return date.toLocaleTimeString();
}

clock.innerHTML=getCurrentTime();


setInterval(function(){
    clock.innerHTML=getCurrentTime();

},1000)