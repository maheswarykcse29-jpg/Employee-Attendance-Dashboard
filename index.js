document.getElementById("attendanceForm").addEventListener("submit", function(e){
e.preventDefault();
let id=document.getElementById("id").value;
let name=document.getElementById("name").value;
let dept=document.getElementById("department").value;
let working=parseInt(document.getElementById("working").value);
let present=parseInt(document.getElementById("present").value);
let leave=parseInt(document.getElementById("leave").value);
if(id==""||name==""||dept==""){
alert("Please fill all fields");
return;
}
if(present>working){
alert("Present Days cannot exceed Working Days");
return;
}
if(leave>working){
alert("Leave Days cannot exceed Working Days");
return;
}
let attendance=((present/working)*100).toFixed(0);
let status="";
let cls="";
if(attendance>=90){
status="Excellent";
cls="excellent";
}
else if(attendance>=75){
status="Good";
cls="good";
}
else if(attendance>=50){
status="Average";
cls="average";
}
else{
status="Poor";
cls="poor";
}
let row=`
<tr>
<td>${id}</td>
<td>${name}</td>
<td>${dept}</td>
<td>${attendance}%</td>
<td><span class="badge ${cls}">${status}</span></td>
</tr>
`;
document.getElementById("tableBody").innerHTML+=row;
document.getElementById("attendanceForm").reset();
});