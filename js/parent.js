document.addEventListener("DOMContentLoaded",()=>{
 const d=SKOOL_DATA, table=SKOOL.table;
 const assignmentCols=[{key:"title",label:"Assignment"},{key:"subject",label:"Subject"},{key:"teacher",label:"Teacher"},{key:"due",label:"Deadline"},{key:"status",label:"Submission status",render:v=>`<span class="pill ${v==="Submitted"?"green":"amber"}">${v}</span>`},{key:"grade",label:"Grade / feedback"}];
 const resultCols=[{key:"subject",label:"Subject"},{key:"ca",label:"CA"},{key:"exam",label:"Exam"},{key:"total",label:"Total"},{key:"grade",label:"Grade"}];
 document.getElementById("parentAssignments").innerHTML=table(d.assignments,assignmentCols);
 document.getElementById("parentTimetable").innerHTML=table(d.timetable,[{key:"day",label:"Day"},{key:"time",label:"Time"},{key:"subject",label:"Subject"},{key:"teacher",label:"Teacher"}]);
 document.getElementById("parentResults").innerHTML=table(d.results,resultCols);
 const news=d.announcements.map(a=>`<div class="list-item"><div class="list-dot">◉</div><div><strong>${a.title}</strong><small>${a.date} · ${a.body}</small></div></div>`).join("");
 document.getElementById("parentNews").innerHTML=document.getElementById("parentAnnouncements").innerHTML=news;
 document.getElementById("parentRecent").innerHTML=table(d.results.slice(0,4),resultCols);
 document.getElementById("parentMessageForm").onsubmit=e=>{e.preventDefault();SKOOL.notify("Your sample message has been prepared. It has not been sent to the school.");e.target.reset();};
});
