window.SKOOL_DATA = {
  accounts: {
    "admin@gmail.com": {role:"admin",name:"Amina Bello",title:"School Administrator"},
    "teacher@gmail.com": {role:"teacher",name:"Mr. Daniel James",title:"Mathematics Teacher"},
    "student@gmail.com": {role:"student",name:"Peter Okafor",title:"SS 2 Student"},
    "parent@gmail.com": {role:"parent",name:"Mrs. Grace Okafor",title:"Parent"}
  },
  students:[
    {name:"Peter Okafor",id:"STU-2041",class:"SS 2",attendance:"96%",average:"84%",status:"Active"},
    {name:"Mary Johnson",id:"STU-2042",class:"SS 2",attendance:"92%",average:"88%",status:"Active"},
    {name:"Ibrahim Musa",id:"STU-2043",class:"JSS 3",attendance:"89%",average:"76%",status:"Active"},
    {name:"Adaobi Eze",id:"STU-2044",class:"SS 1",attendance:"98%",average:"91%",status:"Active"},
    {name:"Samuel David",id:"STU-2045",class:"JSS 2",attendance:"85%",average:"72%",status:"Review"}
  ],
  teachers:[
    {name:"Mr. Daniel James",subject:"Mathematics",classes:"SS 1, SS 2",status:"Active"},
    {name:"Mrs. Fatima Yusuf",subject:"English Language",classes:"JSS 2, SS 2",status:"Active"},
    {name:"Mr. Chidi Nwosu",subject:"Physics",classes:"SS 2, SS 3",status:"Active"},
    {name:"Mrs. Esther Cole",subject:"Biology",classes:"SS 1, SS 2",status:"Active"}
  ],
  assignments:[
    {title:"Quadratic Equations",subject:"Mathematics",teacher:"Mr. Daniel James",due:"18 Dec 2026",status:"Submitted",grade:"18/20"},
    {title:"Cell Structure Notes",subject:"Biology",teacher:"Mrs. Esther Cole",due:"19 Dec 2026",status:"Pending",grade:"—"},
    {title:"Comprehension Exercise",subject:"English",teacher:"Mrs. Fatima Yusuf",due:"20 Dec 2026",status:"In progress",grade:"—"},
    {title:"Electric Circuits",subject:"Physics",teacher:"Mr. Chidi Nwosu",due:"16 Dec 2026",status:"Submitted",grade:"16/20"}
  ],
  timetable:[
    {day:"Monday",time:"8:00 – 9:00",subject:"Mathematics",teacher:"Mr. Daniel James"},
    {day:"Monday",time:"9:00 – 10:00",subject:"English Language",teacher:"Mrs. Fatima Yusuf"},
    {day:"Tuesday",time:"10:00 – 11:00",subject:"Physics",teacher:"Mr. Chidi Nwosu"},
    {day:"Wednesday",time:"11:00 – 12:00",subject:"Biology",teacher:"Mrs. Esther Cole"},
    {day:"Thursday",time:"8:00 – 9:00",subject:"Chemistry",teacher:"Mr. Peter Ade"},
    {day:"Friday",time:"12:00 – 1:00",subject:"Civic Education",teacher:"Mrs. Fatima Yusuf"}
  ],
  results:[
    {subject:"Mathematics",ca:27,exam:57,total:84,grade:"A"},
    {subject:"English Language",ca:25,exam:52,total:77,grade:"B"},
    {subject:"Physics",ca:28,exam:54,total:82,grade:"A"},
    {subject:"Biology",ca:26,exam:58,total:84,grade:"A"},
    {subject:"Chemistry",ca:23,exam:49,total:72,grade:"B"}
  ],
  announcements:[
    {title:"End-of-term revision week",body:"Revision sessions begin next Monday. Check your timetable for assigned periods.",date:"14 Dec 2026",tag:"Academic"},
    {title:"Inter-house sports practice",body:"House captains should meet the sports coordinator after school on Wednesday.",date:"12 Dec 2026",tag:"Activities"},
    {title:"Library opening hours",body:"The library will remain open until 4:00 PM throughout the revision period.",date:"10 Dec 2026",tag:"Notice"}
  ],
  discussions:[
    {topic:"SS 2 Mathematics — Quadratic equations",by:"Mary Johnson",replies:8},
    {topic:"Physics revision: electricity",by:"Peter Okafor",replies:5},
    {topic:"English essay structure",by:"Ibrahim Musa",replies:3}
  ],
  messages:[
    {from:"Mary Johnson",text:"Does anyone understand question 4 from the maths assignment?",time:"10:42 AM"},
    {from:"Peter Okafor",text:"I think we should use factorisation. I can explain after class.",time:"10:48 AM"},
    {from:"Mr. Daniel James",text:"Remember to bring your graph books tomorrow.",time:"Yesterday"}
  ]
};
