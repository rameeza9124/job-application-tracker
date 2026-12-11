import { useState } from 'react';
import{v4 as uuidv4} from 'uuid';
import './ApplicationForm.css'
export default function ApplicationForm({setShowForm, onAddApplication}){
    // const[id,setId]= useState("");
    const[company, setCompany]=useState("");
    const[position, setPosition]=useState("");
    const[workmode, setWorkmode]= useState([]);
    const[status, setStatus]= useState("Applied");
    const[location, setLocation]= useState("Bengaluru");
    const[payment, setPayment]= useState(1000000);
    const[description, setDescription]= useState("");

    // const [applications, setApplications] = useState([{}]);


//     function handleAddApplication({newApplication}) {
//     setApplications(prevApplications => {return[{
//         ...prevApplications,
//         newApplication
//     }]});
//     console.log(applications);
// }

    function resetform(){
        setCompany("");
        setPosition("");
        setWorkmode([]);
        setStatus("Applied");
        setLocation("Bengaluru");
        setPayment(100000);
        setDescription("");
    }
    // function handleApplication(newApplication){
    //         const application ={
    //         company: company,
    //         position: position,
    //         workmode: ([]),
    //         location: location,
    //         payment: payment,
    //         status: status,
    //         description: description,
    //     }

    // }

    function handleFormSubmit(event){
        event.preventDefault();

        const newApplication ={
            id: uuidv4(),
            company: company,
            position: position,
            workmode: workmode,
            location: location,
            payment: payment,
            status: status,
            description: description,
        }
        console.log("Submitting:", newApplication);
        onAddApplication(newApplication);
        // console.log(application);

        // handleAddApplication({newApplication});
        resetform();
        setShowForm(false);
    }

    function handleCompanyChange(event){
        setCompany(event.target.value);
    }

    function handlePositionChange(event){
        setPosition(event.target.value);
    }

    function handleLocationChange(e){
        setLocation(e.target.value);
    }

    function handlePaymentChange(e){
        setPayment(Number(e.target.value));
    }
    
    function handleWorkmodeChange(e){
        const{value, checked} = e.target;

        if(checked){
            setWorkmode(prevState=>[...prevState,value]);
        }
        else{
            setWorkmode(prev=> prev.filter(items=>items!==value));
        }
    }

    function handleDescriptionChange(e){
        setDescription(e.target.value);
    }

    function handleStatus(e){
        // const{value, checked} = e.target;
        // if(checked){
            setStatus(e.target.value);
        // }
    }

    
    return(
    <div className="modal-overlay">
        <div className="modal-content">
            <h3>Add new application</h3>
            <p>fill the form with application info</p>
            <form onSubmit={handleFormSubmit}>

                    <div>
                        Company 
                        <input type="text" label="Company" className='input' value={company} onChange={handleCompanyChange} />
                    </div>
                    <div>
                        Position 
                        <input type="text" label="position" className='input' value={position} onChange = {handlePositionChange}/>
                    </div>
                    <div>
                        Workmode
                        <section className="section">
                            <input type="checkbox"  name="workmode" value="Remote" checked= {workmode.includes("Remote")} onChange={handleWorkmodeChange}/>Remote <br />
                            <input type="checkbox" name="workmode" value="Hybrid" checked= {workmode.includes("Hybrid")} onChange={handleWorkmodeChange}/>Hybrid <br />
                            <input type="checkbox" name="workmode" value="Inperson" checked= {workmode.includes("Inperson")} onChange={handleWorkmodeChange}/>Inperson <br />
                            <input type="checkbox" name="workmode" value="Unknown" checked= {workmode.includes("Unknown")} onChange={handleWorkmodeChange}/>Unknown <br />
                        </section>
                    </div>
                    <div>
                        Location 
                        <input type="text" label="Location" className='input' value={location} onChange={handleLocationChange}/>
                    </div>
                    <div>
                        Payment
                        <input type="number" label="Payment" className='input' value={payment} onChange={handlePaymentChange}/>
                    </div>
                    <div>
                        Status
                        <section className='section'>
                            <input type="radio" name="status" value="Applied" checked={status==="Applied"} onChange ={handleStatus}/>Applied <br />
                            <input type="radio" name="status" value="OA" checked={status==="OA"} onChange ={handleStatus} />OA <br />
                            <input type="radio" name="status" value="Interview" checked={status==="Interview"} onChange ={handleStatus}/>Interview <br />
                            <input type="radio" name="status" value="Offered" checked={status==="Offered"} onChange ={handleStatus}/>Offered <br />
                            <input type="radio" name="status" value="Rejected" checked={status==="Rejected"} onChange ={handleStatus}/>Rejected <br />
                        </section>
                    </div>
                    <div>
                        Description
                        <textarea name="Description" id="Description" className='input' value={description} onChange={handleDescriptionChange}></textarea>
                    </div>

                    <footer className="footer">
                    <div>
                        <button type= "submit" >Submit</button>
                    </div>

                    <div>
                        <button type = "button" onClick={()=>{setShowForm(false)}}>Cancel</button>
                    </div>
                    </footer>                  
            </form>
        </div>
    </div>
    )
}