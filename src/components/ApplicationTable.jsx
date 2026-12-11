export default function ApplicationTable({applications, handleDeleteIndividual}){
    // {applications.map((application) => {
    //     return (
    //     <div>
    //         <h3>{application.company}</h3>
    //         <p>{application.position}</p>
    //     </div>
    //     );
    //     })}

    // }
    return(
        <table>
                <thead>
                    <tr>
                    <th>Company</th>
                    <th>Position</th>
                    <th>Date Applied</th>
                    <th>Status</th>
                    <th> </th>
                    </tr>
                </thead>
            <tbody >
            {applications.map((application)=>{
                return(
                    <tr  key = {application.id} >
                        <td>{application.company}</td>
                        <td>{application.position}</td>
                        <td>date-applied</td>
                        <td>{application.status}</td>
                        <td><button onClick={()=>handleDeleteIndividual(application.id)}>Delete</button></td>
                    </tr>

                )
            })}
            </tbody>
        </table>
    )
}