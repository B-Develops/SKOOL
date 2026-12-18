document.addEventListener("DOMContentLoaded",()=>{
 const d=SKOOL_DATA, table=SKOOL.table;
 const studentCols=[{key:"name",label:"Student"},{key:"id",label:"ID"},{key:"class",label:"Class"},{key:"average",label:"Average"},{key:"status",label:"Status",render:v=>`<span class="pill ${v==="Active"?"green":"amber"}">${v}</span>`}];
 const teacherCols=[{key:"name",label:"Teacher"},{key:"subject",label:"Subject"},{key:"classes",label:"Assigned classes"},{key:"status",label:"Status",render:v=>`<span class="pill green">${v}</span>`}];
 const resultCols=[{key:"subject",label:"Subject"},{key:"ca",label:"CA"},{key:"exam",label:"Exam"},{key:"total",label:"Total"},{key:"grade",label:"Grade"}];
 document.getElementById("adminStudentTable").innerHTML=table(d.students.slice(0,4),studentCols);
 document.getElementById("studentDirectory").innerHTML=table(d.students,studentCols);
 document.getElementById("teacherDirectory").innerHTML=table(d.teachers,teacherCols);
 document.getElementById("adminResults").innerHTML=table(d.results,resultCols);
 document.getElementById("reportSummary").innerHTML=`<p><strong>${d.students.length}</strong> sample student records · <strong>${d.teachers.length}</strong> sample teacher records · <strong>5</strong> sample subject results.</p>`;
 const anns=()=>{document.getElementById("adminAnnouncements").innerHTML=document.getElementById("announcementList").innerHTML=d.announcements.map(a=>`<div class="list-item"><div class="list-dot">◉</div><div><strong>${a.title}</strong><small>${a.date} · ${a.body}</small></div></div>`).join("");};
 anns();
 document.getElementById("studentSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.getElementById("studentDirectory").innerHTML=table(d.students.filter(s=>Object.values(s).join(" ").toLowerCase().includes(q)),studentCols);});
 document.getElementById("newAnnouncement").onclick=()=>{const title=prompt("Announcement title:");if(!title)return;const body=prompt("Announcement details:")||"School update";d.announcements.unshift({title,body,date:"Today",tag:"Notice"});anns();SKOOL.notify("Announcement added to demo data.");};
 document.getElementById("exportStudents").onclick=()=>{const csv=["Name,Student ID,Class,Attendance,Average",...d.students.map(s=>[s.name,s.id,s.class,s.attendance,s.average].join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="skool-students.csv";a.click();};
});
