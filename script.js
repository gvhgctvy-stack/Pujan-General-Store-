let customers = JSON.parse(
localStorage.getItem("customers") || "{}"
);

showCustomers();

function addUdhaar(){

let name =
document.getElementById("name").value.trim();

let amount =
Number(document.getElementById("amount").value);

if(!name || !amount){
alert("Enter Name and Amount");
return;
}

if(!customers[name]){
customers[name]=0;
}

customers[name]+=amount;

saveData();

clearForm();

}

function addPayment(){

let name =
document.getElementById("name").value.trim();

let amount =
Number(document.getElementById("amount").value);

if(!name || !amount){
alert("Enter Name and Amount");
return;
}

if(!customers[name]){
customers[name]=0;
}

customers[name]-=amount;

saveData();

clearForm();

}

function saveData(){

localStorage.setItem(
"customers",
JSON.stringify(customers)
);

showCustomers();

}

function showCustomers(){

let total = 0;

let list =
document.getElementById("customerList");

list.innerHTML="";

for(let name in customers){

total += customers[name];

let div =
document.createElement("div");

div.className="customer";

div.innerHTML=`
<div class="customer-name">
${name}
</div>

<div class="customer-balance">
Balance: NPR ${customers[name]}
</div>
`;

list.appendChild(div);

}

document.getElementById("balance")
.innerText = total;

}

function clearForm(){

document.getElementById("name").value="";

document.getElementById("amount").value="";

}

function searchCustomer(){

let search =
document.getElementById("search")
.value.toLowerCase();

let cards =
document.querySelectorAll(".customer");

cards.forEach(card=>{

if(
card.innerText.toLowerCase()
.includes(search)
){
card.style.display="block";
}
else{
card.style.display="none";
}

});

}function downloadPDF(){

const { jsPDF } = window.jspdf;

const doc = new jsPDF();

doc.setFontSize(18);

doc.text(
"Pujan General Store",
20,
20
);

doc.setFontSize(12);

doc.text(
"Customer Ledger Report",
20,
30
);

let y = 45;

for(let name in customers){

doc.text(
`${name} : NPR ${customers[name]}`,
20,
y
);

y += 10;

if(y > 270){

doc.addPage();

y = 20;

}

}

doc.save(
"Pujan-General-Store-Report.pdf"
);

}
if ('serviceWorker' in navigator) {

 navigator.serviceWorker.register(
   'service-worker.js'
 );

}
let deferredPrompt;

window.addEventListener(
'beforeinstallprompt',
(e)=>{

e.preventDefault();

deferredPrompt = e;

document.getElementById(
'installBtn'
).style.display='block';

});

document.getElementById(
'installBtn'
).addEventListener(
'click',
async()=>{

if(!deferredPrompt) return;

deferredPrompt.prompt();

});