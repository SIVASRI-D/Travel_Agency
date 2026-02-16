function validateForm(){
let date=document.getElementById("date").value;
let selected=new Date(date);
let today=new Date();

if(selected <= today){
alert("Please select a future date!");
return false;
}

alert("Booking Successful!");
return true;
}
