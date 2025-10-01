const count=document.querySelector(".count");
const add=document.querySelector(".add");
const reset=document.querySelector(".reset");
const sub=document.querySelector(".sub");



add.addEventListener('click',()=>{
    count.innerHTML++;
    applycolor()
});
sub.addEventListener('click',()=>{
    count.innerHTML--;
    applycolor()
});
reset.addEventListener('click',()=>{
    count.innerHTML=0;
    applycolor()
});
function applycolor(){
    if(count.innerHTML>0)
    {
        count.style.color="green"
    }
     else if(count.innerHTML<0)
    {
        count.style.color="red"
    }
    else{
        count.style.color="black"
    }
}