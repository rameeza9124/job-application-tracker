import './ApplicationTable.css'

export default function ApplicationTable({ handleDeleteIndividual, filterapplications}) {

    function body() {



    return (
        <tbody>
            {filterapplications.map(application => (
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
