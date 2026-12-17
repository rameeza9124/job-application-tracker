import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import './ApplicationForm.css';

export default function ApplicationForm({ setShowForm, onAddApplication }) {

    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [workmode, setWorkmode] = useState([]);
    const [status, setStatus] = useState("Applied");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("Bengaluru");
    const [payment, setPayment] = useState(1000000);
    const [description, setDescription] = useState("");

    function resetform() {
        setCompany("");
        setPosition("");
        setWorkmode([]);
        setStatus("Applied");
        setDate("");
        setLocation("Bengaluru");
        setPayment(1000000);
        setDescription("");
    }

    function handleFormSubmit(event) {
        event.preventDefault();

        const newApplication = {
            id: uuidv4(),
            company,
            position,
            workmode,
            location,
            payment,
            status,
            date,
            description,
        };

        onAddApplication(newApplication);
        resetform();
        setShowForm(false);
    }

    function handleWorkmodeChange(e) {
        const { value, checked } = e.target;

        if (checked) {
            setWorkmode(prev => [...prev, value]);
        } else {
            setWorkmode(prev => prev.filter(item => item !== value));
        }
    }

    const workModes = ["Remote", "Hybrid", "Inperson", "Unknown"];
    const statuses = ["Applied", "OA", "Interview", "Offered", "Rejected"];

    return (
        <div className="modal-overlay">
            <div className="modal-content">

                <h3 className="form-title">Add New Application</h3>
                <p className="form-subtitle">
                    Fill in the details of your job application.
                </p>

                <form onSubmit={handleFormSubmit}>

                    <div className="form-group">
                        <label>Company</label>
                        <input
                            type="text"
                            className="input"
                            value={company}
                            onChange={e => setCompany(e.target.value)}
                            placeholder="Enter company name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Position</label>
                        <input
                            type="text"
                            className="input"
                            value={position}
                            onChange={e => setPosition(e.target.value)}
                            placeholder="Enter job position"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Work Mode</label>

                        <div className="section">
                            {workModes.map(mode => (
                                <label key={mode} className="option-label">
                                    <input
                                        type="checkbox"
                                        name="workmode"
                                        value={mode}
                                        checked={workmode.includes(mode)}
                                        onChange={handleWorkmodeChange}
                                        // required
                                    />
                                    {mode}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Location</label>
                        <input
                            type="text"
                            className="input"
                            value={location}
                            onChange={e => setLocation(e.target.value)}
                            placeholder="Enter location"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Payment (Annual)</label>
                        <input
                            type="number"
                            className="input"
                            value={payment}
                            onChange={e => setPayment(Number(e.target.value))}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Application Status</label>

                        <div className="section">
                            {statuses.map(item => (
                                <label key={item} className="option-label">
                                    <input
                                        type="radio"
                                        name="status"
                                        value={item}
                                        checked={status === item}
                                        onChange={e => setStatus(e.target.value)}
                                        required
                                    />
                                    {item}
                                </label>
                            ))}
                        </div>
                    </div>
                    
                    <div className="form-group">
                        <label>Application Date</label>
                        <input
                            type="Date"
                            className="input"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                            required
                        />
                    </div>

                    

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            className="input"
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            placeholder="Add notes about this application..."
                        />
                    </div>

                    <footer className="footer">
                        <button type="button" className="cancel-btn"
                            onClick={() => setShowForm(false)}>
                            Cancel
                        </button>

                        <button type="submit" className="submit-btn">
                            Submit Application
                        </button>
                    </footer>

                </form>
            </div>
        </div>
    );
}
