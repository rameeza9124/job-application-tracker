import { useState } from "react";
import ApplicationCard from "./ApplicationCard";
import './Dashboard.css'
import ApplicationForm from "./ApplicationForm";
import ApplicationTable from "./ApplicationTable";
export default function Dashboard() {
    const [showForm, setShowForm] = useState(false);
    const [applications, setApplications] = useState([]);
    const [search, setSearch] = useState("");
    const [statusfilter, setStatusfilter] = useState("All");
    // const [datefilter, setDatefilter] = useState("Default")

    const totalapplications = applications.length;
    const interviews = applications.filter(application => (application.status === "Interview"));
    const totaloffers = applications.filter(applications => (applications.status === "Offered"));
    const rejected = applications.filter(applications => (applications.status === "Rejected"));

    const filterapplications = applications.filter(application => {

        const searchMatches =
            search === "" ||
            application.company.toLowerCase().includes(search.toLowerCase()) ||
            application.position.toLowerCase().includes(search.toLowerCase());

        const statusMatches =
            statusfilter === "All" ||
            application.status === statusfilter;

        return searchMatches && statusMatches;
    });

    function handlesearchApplication(e) {
        setSearch(e.target.value);
    }


    function handleDeleteIndividual(id) {
        setApplications(prevApplications => prevApplications.filter(application => application.id !== id))
    }

    function handleAddApplication(newApplication) {

        setApplications(prevApplications => [
            ...prevApplications,
            newApplication
        ]);

    }
    return (
        <div className="Dashboard">

            <section className="header">

                <div className="mainheading">
                    <h2>Welcome to JobTracker</h2>
                    <p>Track and manage your job applications.</p>
                </div>


                <input type="search" className="search" placeholder="Search for job, title, keywords" onChange={handlesearchApplication} />


                <select name="statusfilter" id="statusfilter" value={statusfilter} onChange={(e) => setStatusfilter(e.target.value)}>
                    <option value="All"> All applications </option>
                    <option value="Applied"> Applied </option>
                    <option value="Interview"> Interview </option>
                    <option value="Offered"> Offered </option>
                    <option value="Rejected"> Rejected </option>
                </select>
{/* 
                <select name="datefilter" id="datefilter" value={datefilter} onChange={(e)=>setDatefilter(e.target.value)}></select>
                <option value=""></option> */}


                <button className="btn" onClick={() => setShowForm(true)}>+ Add New Application</button>
            </section>
            {showForm && <ApplicationForm setShowForm={setShowForm} onAddApplication={handleAddApplication} />}

            <section className="section">
                <ApplicationCard cardcontent="Total Applications" data={totalapplications} />
                <ApplicationCard cardcontent="Interviews" data={interviews.length} />
                <ApplicationCard cardcontent="Rejected" data={rejected.length} />
                <ApplicationCard cardcontent="Offers" data={totaloffers.length} />
            </section>

            <ApplicationTable handleDeleteIndividual={handleDeleteIndividual} filterapplications={filterapplications}></ApplicationTable>


        </div>
    )
}