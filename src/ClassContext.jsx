import StudentContext from "./StudentContext";

function ClassContext(){
    return(
        <div style={{ backgroundColor: "skyblue", padding: 10 }}>
            <h1>Class Component</h1>
            <StudentContext />
        </div>
    )
}

export default ClassContext;