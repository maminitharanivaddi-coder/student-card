import React, { useState } from "react";
import "./App.css";

function App() {

  const [activePage, setActivePage] = useState("Dashboard");


  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Maminitha Vaddi",
      roll: "CSM101",
      department: "CSM",
      marks: 92
    },
    {
      id: 2,
      name: "Rahul Kumar",
      roll: "CSM102",
      department: "CSM",
      marks: 78
    }
  ]);


  const [student, setStudent] = useState({
    name:"",
    roll:"",
    department:"",
    marks:""
  });


  const [search,setSearch] = useState("");


  const addStudent = () => {

    if(!student.name || !student.roll) return;

    setStudents([
      ...students,
      {
        id:Date.now(),
        ...student,
        marks:Number(student.marks)
      }
    ]);


    setStudent({
      name:"",
      roll:"",
      department:"",
      marks:""
    });

  };


  const deleteStudent=(id)=>{

    setStudents(
      students.filter((s)=>s.id!==id)
    );

  };


  const filteredStudents = students.filter((s)=>
    s.name.toLowerCase().includes(search.toLowerCase())
  );


  const average =
  students.length ?
  Math.round(
    students.reduce((a,b)=>a+b.marks,0)/students.length
  )
  :0;



  return (

<div className="app">


{/* Sidebar */}

<div className="sidebar">

<h2>🎓 Student AI</h2>


<p onClick={()=>setActivePage("Dashboard")}>
🏠 Dashboard
</p>


<p onClick={()=>setActivePage("Students")}>
👨‍🎓 Students
</p>


<p onClick={()=>setActivePage("Analytics")}>
📊 Analytics
</p>


<p onClick={()=>setActivePage("Achievements")}>
🏆 Achievements
</p>


<p onClick={()=>setActivePage("Settings")}>
⚙ Settings
</p>


</div>





<div className="main">


<h1>
Student Management Dashboard 🚀
</h1>


<p className="welcome">
Welcome Admin 👋
</p>



{/* DASHBOARD PAGE */}

{
activePage==="Dashboard" && (

<div>


<div className="stats">


<div className="card">
<h3>Total Students</h3>
<h1>{students.length}</h1>
</div>


<div className="card">
<h3>Average Marks</h3>
<h1>{average}%</h1>
</div>


<div className="card">
<h3>Passed Students</h3>

<h1>
{
students.filter(
(s)=>s.marks>=40
).length
}
</h1>

</div>


<div className="card">
<h3>Top Performer ⭐</h3>

<h2>
{
[...students].sort(
(a,b)=>b.marks-a.marks
)[0]?.name
}

</h2>

</div>


</div>


</div>

)

}





{/* STUDENTS PAGE */}

{
activePage==="Students" && (

<div>


<div className="addBox">


<h2>Add Student</h2>


<input
placeholder="Student Name"
value={student.name}
onChange={(e)=>
setStudent({...student,name:e.target.value})
}
/>


<input
placeholder="Roll Number"
value={student.roll}
onChange={(e)=>
setStudent({...student,roll:e.target.value})
}
/>


<input
placeholder="Department"
value={student.department}
onChange={(e)=>
setStudent({...student,department:e.target.value})
}
/>


<input
placeholder="Marks"
type="number"
value={student.marks}
onChange={(e)=>
setStudent({...student,marks:e.target.value})
}
/>


<button onClick={addStudent}>
+ Add Student
</button>


</div>




<h2>Students List</h2>


<input
className="search"
placeholder="🔍 Search Student..."
onChange={(e)=>setSearch(e.target.value)}
/>



<div className="students">


{
filteredStudents.map((s)=>(


<div className="studentCard" key={s.id}>


<h2>{s.name}</h2>


<p>
Roll No: {s.roll}
</p>


<p>
Department: {s.department}
</p>


<p>
Marks: {s.marks}%
</p>


<span className={
s.marks>=40?"pass":"fail"
}>

{
s.marks>=40?
"Excellent ✓":
"Failed"
}

</span>


<button
onClick={()=>deleteStudent(s.id)}
>
Delete
</button>


</div>


))

}


</div>


</div>

)

}





{/* ANALYTICS PAGE */}

{
activePage==="Analytics" && (

<div className="card">

<h2>📊 Student Analytics</h2>

<p>
Average Performance: {average}%
</p>

<p>
Total Passed:
{
students.filter(
(s)=>s.marks>=40
).length
}
</p>

<p>
Total Failed:
{
students.filter(
(s)=>s.marks<40
).length
}
</p>


</div>

)

}





{/* ACHIEVEMENTS PAGE */}

{
activePage==="Achievements" && (

<div className="card">

<h2>🏆 Achievements</h2>

<p>🥇 Top Scorer Recognition</p>
<p>💻 Coding Competition Participation</p>
<p>🚀 Project Excellence Award</p>


</div>

)

}





{/* SETTINGS PAGE */}

{
activePage==="Settings" && (

<div className="card">

<h2>⚙ Settings</h2>

<p>Theme Settings</p>
<p>Profile Management</p>
<p>Application Preferences</p>


</div>

)

}



</div>


</div>

  );
}

export default App;