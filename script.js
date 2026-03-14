const slider = document.getElementById("length");
const output = document.getElementById("lengthValue");

output.innerHTML = slider.value;

slider.oninput = function(){
output.innerHTML = this.value;
}

function generatePassword(){

const length = slider.value;

const uppercase = document.getElementById("uppercase").checked;
const lowercase = document.getElementById("lowercase").checked;
const numbers = document.getElementById("numbers").checked;
const symbols = document.getElementById("symbols").checked;

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const num = "0123456789";
const sym = "!@#$%^&*()_+";

let chars = "";

if(uppercase) chars += upper;
if(lowercase) chars += lower;
if(numbers) chars += num;
if(symbols) chars += sym;

if(chars === ""){
alert("Select at least one option");
return;
}

let password = "";

for(let i=0;i<length;i++){
password += chars.charAt(Math.floor(Math.random()*chars.length));
}

document.getElementById("password").value = password;

checkStrength(password);

}

function copyPassword(){

const password = document.getElementById("password").value;

navigator.clipboard.writeText(password);

alert("Password Copied!");

}

function checkStrength(password){

const bar = document.getElementById("strengthBar");
const text = document.getElementById("strengthText");

if(password.length < 8){
bar.style.width="33%";
bar.style.background="red";
text.innerText="Weak Password";
text.style.color="red";
}
else if(password.length < 14){
bar.style.width="66%";
bar.style.background="orange";
text.innerText="Medium Password";
text.style.color="orange";
}
else{
bar.style.width="100%";
bar.style.background="green";
text.innerText="Strong Password";
text.style.color="lightgreen";
}

}

window.onload = function(){
generatePassword();
}