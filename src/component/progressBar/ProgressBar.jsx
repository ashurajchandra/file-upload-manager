
import './ProgressBar.css';


const getColor = (status)=>{
    if (status === "error") return "red";
  if (status === "success") return "green";
  return "#007bff";
}

const Progress = ({value, status})=>{

    return(
        <div className="progress-container">
            <div className="progress-bar" style={{width:`${value}%`, backgroundColor:getColor(status)}}>
                {Math.round(value)}
            </div>
        </div>
    )
}

export default Progress;