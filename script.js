document.getElementById("orderForm").addEventListener("submit",function(e){
e.preventDefault();
const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const phone=document.getElementById("phone").value;
const service=document.getElementById("service").value;
const details=document.getElementById("details").value;

// Replace this with your real business email.
const businessEmail="YOUR_EMAIL@example.com";
const subject=encodeURIComponent("New Website Order - "+service);
const body=encodeURIComponent(
"New Website Order\n\nName: "+name+"\nEmail: "+email+
"\nPhone: "+phone+"\nService: "+service+"\nProject details: "+details);
window.location.href="mailto:"+businessEmail+"?subject="+subject+"&body="+body;
});