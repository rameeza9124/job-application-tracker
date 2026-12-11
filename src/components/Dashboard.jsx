import { useState } from "react";
import ApplicationCard from "./ApplicationCard";
import './Dashboard.css'
import ApplicationForm from "./ApplicationForm";
import ApplicationTable from "./ApplicationTable";
export default function Dashboard(){
    const[showForm, setShowForm] = useState(false);
    const [applications, setApplications] = useState([]);

    const totalapplications = applications.length;
    const interviews = applications.filter(application=>(application.status ==="Interview"));
    const totaloffers = applications.filter(applications=>(applications.status==="Offered"));
    const rejected = applications.filter(applications=>(applications.status==="Rejected"));
// application:{
//             company: "company",
//             position: "position", 
//             workmode: "workmode",
//             location: "location",
//             payment: "payment",
//             status: "status",
//             description: "description",
//         }, id :uuidv4()

function handleDeleteIndividual(id){
    setApplications(prevApplications=>prevApplications.filter(application => application.id!==id))
}

function countApplications(applications){
    return applications.count();
}

function handleAddApplication(newApplication) {
    console.log("Received:", newApplication);

    setApplications(prevApplications => [
        ...prevApplications,
        newApplication
    ]);        

}
console.log("Applications state:", applications);
    return(
        <div className="Dashboard">

        <section className="header">
        <div className="mainheading">
            <h2>Welcome to JobTracker</h2>
            <p>Track and manage your job applications.</p>
        </div>
        <h2>search placeholder</h2>
        <button className = "btn" onClick={()=>setShowForm(true)}>+ Add New Application</button>
        </section>
        {showForm &&<ApplicationForm setShowForm={setShowForm} onAddApplication={handleAddApplication}/> }
        {console.log(applications)}

        <section className="section">
        <ApplicationCard cardcontent = "Total Applications" data ={totalapplications}/>
        <ApplicationCard cardcontent = "Interviews" data ={interviews.length}/>
        <ApplicationCard cardcontent = "Rejected" data ={rejected.length}/>
        <ApplicationCard cardcontent = "Offers" data ={totaloffers.length}/>
        </section>

       <ApplicationTable applications={applications} handleDeleteIndividual={handleDeleteIndividual}></ApplicationTable>
    


        {/* {applications.map((application) => {
        return (
        <div key = {application.id}>
        </div>
    );
})} */}

        </div>
    )
}