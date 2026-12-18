document.addEventListener("DOMContentLoaded",()=>{
 const d=SKOOL_DATA, table=SKOOL.table;
 const assignmentCols=[{key:"title",label:"Assignment"},{key:"subject",label:"Subject"},{key:"due",label:"Due date"},{key:"status",label:"Status",render:v=>`<span class="pill ${v==="Submitted"?"green":"amber"}">${v}</span>`},{key:"grade",label:"Grade"}];
 const studentCols=[{key:"name",label:"Student"},{key:"class",label:"Class"},{key:"attendance",label:"Attendance"},{key:"average",label:"Average"}];
 document.getElementById("teacherSchedule").innerHTML=d.timetable.slice(0,3).map(x=>`<div class="list-item"><div class="list-dot">◷</div><div><strong>${x.time} · ${x.subject}</strong><small>${x.day} · ${x.teacher}</small></div></div>`).join("");
 document.getElementById("teacherClasses").innerHTML=table([{name:"SS 1",subject:"Mathematics",students:42},{name:"SS 2",subject:"Mathematics",students:44}],[{key:"name",label:"Class"},{key:"subject",label:"Subject"},{key:"students",label:"Students"}]);
 document.getElementById("teacherAssignments").innerHTML=table(d.assignments,assignmentCols);
 document.getElementById("teacherResults").innerHTML=table(d.students,studentCols);
 document.getElementById("teacherDiscussions").innerHTML=d.discussions.map(x=>`<div class="list-item"><div class="list-dot">☷</div><div><strong>${x.topic}</strong><small>Started by ${x.by} · ${x.replies} replies</small></div></div>`).join("");
 document.getElementById("teacherAnnouncements").innerHTML=d.announcements.map(a=>`<div class="list-item"><div class="list-dot">◉</div><div><strong>${a.title}</strong><small>${a.date} · ${a.body}</small></div></div>`).join("");
 const students=d.students.filter(s=>s.class==="SS 2");
 document.getElementById("attendanceStudents").innerHTML=students.map(s=>`<label style="display:flex;gap:10px;padding:12px;border-bottom:1px solid var(--line);font-size:13px"><input type="checkbox" checked> ${s.name} <span class="muted">${s.id}</span></label>`).join("");
 document.getElementById("scheduleForm").onsubmit=e=>{e.preventDefault();const row=document.createElement("div");row.className="list-item";row.innerHTML=`<div class="list-dot">◷</div><div><strong>${document.getElementById("scheduleSubject").value}</strong><small>${document.getElementById("scheduleClass").value} · ${document.getElementById("scheduleDate").value} at ${document.getElementById("scheduleTime").value}</small></div>`;document.getElementById("scheduledItems").prepend(row);e.target.reset();SKOOL.notify("Lesson added to your demo schedule.");};
 document.getElementById("markAttendance").onclick=()=>SKOOL.notify("Attendance saved in this demo session.");
 document.getElementById("createAssignment").onclick=()=>{const title=prompt("Assignment title:");if(!title)return;d.assignments.unshift({title,subject:"Mathematics",teacher:"Mr. Daniel James",due:"To be confirmed",status:"New",grade:"—"});document.getElementById("teacherAssignments").innerHTML=table(d.assignments,assignmentCols);SKOOL.notify("Assignment added to mock data.");};
 document.getElementById("teacherAnnounce").onclick=()=>SKOOL.notify("Announcement composer would connect to the school feed in the full app.");
});
