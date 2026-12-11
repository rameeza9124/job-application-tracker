import './ApplicationCard.css'
export default function ApplicationCard({cardcontent, data}){
    return (
        <div className = "ApplicationCard">
            <p>{cardcontent} <br></br>{data}</p>

        </div>
    )
}