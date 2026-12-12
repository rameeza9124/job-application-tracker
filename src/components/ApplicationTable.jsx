
import './ApplicationTable.css'

export default function ApplicationTable({ applications, handleDeleteIndividual }) {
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

                <tbody>
                    {applications.map((application) => (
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
            </table>
        </div>
    )
}
