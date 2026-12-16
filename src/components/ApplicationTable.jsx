import './ApplicationTable.css'

export default function ApplicationTable({ applications, handleDeleteIndividual,search }) {
    function body(){
        if(search === null||search === ""){
            return (
                <tbody>
                    {applications.map((application) =>(
                        <tr key={application.id}>
                            <td>{application.company}</td>
                            <td>{application.position}</td>
                            <td>{application.date}</td>
                            <td>
                                <span className={`status-badge ${application.status.toLowerCase()}`}>
                                    {application.status}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDeleteIndividual(application.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            );
            }
            else{
                let filterapplications = applications.filter(application=>(application.company.toLowerCase().includes(search.toLowerCase())|| application.position.toLowerCase().includes(search.toLowerCase())))
                return(
                    <tbody>
                    {filterapplications.map((filterapplication) =>(
                        <tr key={filterapplication.id}>
                            <td>{filterapplication.company}</td>
                            <td>{filterapplication.position}</td>
                            <td>{filterapplication.date}</td>
                            <td>
                                <span className={`status-badge ${filterapplication.status.toLowerCase()}`}>
                                    {filterapplication.status}
                                </span>
                            </td>
                            <td>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDeleteIndividual(filterapplication.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
                );
        }
        
    }

    return (
        <div className="table-container">
            <table className="application-table">
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Position</th>
                        <th>Date Applied</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                {body()}

            </table>
        </div>
    )
}
