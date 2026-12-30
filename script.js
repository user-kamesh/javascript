let promt =prompt("Enter your name");
confirm(`${promt} is your Name?`);


let button = document.getElementById("reg");

button.addEventListener('click',(event)=>
{
 button.textContent="Registered";
 button.style.backgroundColor="blue";
 button.style.color="white";
 button.style.width="300px";
 button.style.height="100px";
 button.style.border="none";
 button.style.borderRadius="20px";
 button.style.boxShadow="10px 0px 10px 10px black";
});

let wel=document.getElementById("welcome")
wel.textContent=`Welcome ${promt}`;
wel.style.accentColor="blue";
