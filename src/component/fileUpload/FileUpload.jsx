import React, {useState} from 'react';

//import hook
import { useFileUpload } from './useFileUpload';

//Import Component
import FileItem from './FileItem';
import Dropzone from './DropZone';

//Import styling
import './FileUpload.css'



const FileUpload = ()=>{
const {files, addFiles, onCancel,onPause,onResume} = useFileUpload();
console.log("files",files)

const handleFileChange = (e)=>{
    addFiles(e.target.files)
     e.target.value=''
}

    return (
        <React.Fragment>

            {/* <div className='file-upload-container'>
              
              <input
              multiple
            type="file"
            accept='image/*, application/pdf'
              onChange = {handleFileChange}
              />
            </div> */}
            <Dropzone onFiles={addFiles}/>

            <div className='file-lists'>
               {
                files.length>0 ? files.map((file)=><FileItem  key={file.id} file={file} onCancel={onCancel} onPause={onPause} onResume={onResume} />)
                : 'Nothing to display here'
               }
            </div>
        </React.Fragment>

    )
}
export default FileUpload;