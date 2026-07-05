import { useState } from "react";
import CollegeContext from "./CollegeContext";
import { SubjectContext } from "./Context";

function App() {

  const [subject, setSubject] = useState("English");

  return (
    <div style={{ backgroundColor: "yellow", padding: 10 }}>
      <h1>Context API in Reactjs</h1>

      <SubjectContext.Provider value={subject}>

        <select value={subject} onChange={(event) => setSubject(event.target.value)}>
          <option value="">Select Subject</option>
          <option value="History">History</option>
          <option value="Maths">Maths</option>
          <option value="English">English</option>
        </select>

        <h1>Context API</h1>
        <button onClick={() => setSubject('')}>Clear Subject</button>

        <CollegeContext />

      </SubjectContext.Provider>

    </div>
  );
}

export default App;







// import { useState } from "react";
// import CollegeContext from "./CollegeContext";
// import { SubjectContext } from "./Context";



// function App() {


//   const [subject,setSubject] = useState("English")

//   return (
//     <div style={{ backgroundColor: "yellow", padding: 10 }}>
//       <h1>Context API in Reactjs</h1>
//       <SubjectContext.Provider value="English">
//       <select onChange={(event) => setSubject(event.target.value)}>
//         <option value="">Select Subject</option>
//         <option value="History">History</option>
//         <option value="Maths">Maths</option>
//         <option value="English">English</option>
//       </select>
//       <h1>Context API</h1>
//       <CollegeContext />

//       </SubjectContext.Provider>


//     </div>
//   );
// }

// export default App;
