
import './ApplicationCard.css'

export default function ApplicationCard({ cardcontent, data }) {
    return (
        <div className="ApplicationCard">
            <p className="card-title">{cardcontent}</p>
            <h2 className="card-value">{data}</h2>
        </div>
    )
}
