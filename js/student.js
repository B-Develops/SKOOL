document.addEventListener("DOMContentLoaded",()=>{
 const d=SKOOL_DATA, table=SKOOL.table;
 const assignmentCols=[{key:"title",label:"Assignment"},{key:"subject",label:"Subject"},{key:"teacher",label:"Teacher"},{key:"due",label:"Due"},{key:"status",label:"Status",render:v=>`<span class="pill ${v==="Submitted"?"green":v==="Pending"?"amber":"blue"}">${v}</span>`},{key:"grade",label:"Grade"}];
 const resultCols=[{key:"subject",label:"Subject"},{key:"ca",label:"CA / 30"},{key:"exam",label:"Exam / 70"},{key:"total",label:"Total"},{key:"grade",label:"Grade"}];
 document.getElementById("studentUpcoming").innerHTML=table(d.assignments.slice(0,3),[{key:"title",label:"Task"},{key:"due",label:"Due"},{key:"status",label:"Status"}]);
 document.getElementById("studentAssignments").innerHTML=table(d.assignments,assignmentCols);
 document.getElementById("studentResults").innerHTML=table(d.results,resultCols);
 document.getElementById("studentTimetable").innerHTML=table(d.timetable,[{key:"day",label:"Day"},{key:"time",label:"Time"},{key:"subject",label:"Subject"},{key:"teacher",label:"Teacher"}]);
 const news=d.announcements.map(a=>`<div class="list-item"><div class="list-dot">◉</div><div><strong>${a.title}</strong><small>${a.date} · ${a.body}</small></div></div>`).join("");
 document.getElementById("studentNews").innerHTML=document.getElementById("studentAnnouncements").innerHTML=news;
 const discussions=()=>document.getElementById("studentDiscussions").innerHTML=d.discussions.map(x=>`<div class="list-item"><div class="list-dot">☷</div><div><strong>${x.topic}</strong><small>By ${x.by} · ${x.replies} replies</small></div></div>`).join("");
 discussions();
 document.getElementById("newDiscussion").onclick=()=>{const topic=prompt("What would you like to discuss?");if(!topic)return;d.discussions.unshift({topic,by:"Peter Okafor",replies:0});discussions();SKOOL.notify("Discussion added to the demo class feed.");};
 const renderMessages=()=>document.getElementById("studentMessages").innerHTML=d.messages.map(m=>`<div class="list-item"><div class="list-dot">✉</div><div><strong>${m.from} <span class="muted">· ${m.time}</span></strong><small>${m.text}</small></div></div>`).join("");
 renderMessages();
 document.getElementById("messageForm").onsubmit=e=>{e.preventDefault();const value=document.getElementById("messageText").value.trim();if(!value)return;d.messages.push({from:"Peter Okafor",text:value,time:"Just now"});renderMessages();e.target.reset();SKOOL.notify("Message added to the local demo conversation.");};
});
