const showEl=document.getElementById("show");
const hideEl=document.getElementById("hide");
 const divEl=document.getElementById("div");

showEl.addEventListener("click",()=>{
divEl.style.display="block";
});
hideEl.addEventListener("click",()=>{
divEl.style.display="none";
});