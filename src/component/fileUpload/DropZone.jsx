import { useState } from "react"


const DropZone = ({onFiles})=>{
const [isDragging, setIsDragging] = useState(false);


const handleFileInput = (e)=>{
    onFiles(e.target.files)
    e.target.value=''
}

  const handleDragOver=(e)=>{
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = ()=>{
    setIsDragging(false)
  }

  const handleDrop=(e)=>{
    e.preventDefault()
    const files = e.dataTransfer.files;
    if(files.length>0){
        onFiles(files)
    }
  }

return(

    <div className="drop-zone-container" style={{backgroundColor: isDragging? "#f0f8ff" : "white"}}
    onDragOver={handleDragOver}
    onDragLeave={handleDragLeave}
    onDrop={handleDrop}
    >

        <p>Drag and Drop Here or</p>

        <input type="file" multiple onChange={handleFileInput} />
      
    </div>
)
}

export default DropZone;