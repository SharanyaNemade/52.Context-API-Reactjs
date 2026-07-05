import SubjectsContext from "./SubjectsContext";

function StudentContext(){
    return(
        <div style={{ backgroundColor: "green", padding: 10 }}>
            <h1>Student Component</h1>
            <SubjectsContext />
        </div>
    )
}

export default StudentContext;