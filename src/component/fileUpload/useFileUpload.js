import {useState, useRef} from 'react';


const MAX_FILE = 10;
const MAX_PARALLEL = 3;

export const useFileUpload = () =>{

    const intervalsRef = useRef({});
    const activeUploadRef = useRef(0);

    const [files, setFiles] = useState([]);



    const addFiles = (fileLists) =>{

    const incomingFiles = Array.from(fileLists)
        setFiles((prev)=>{
            const remainingFiles = MAX_FILE - prev.length;
            if(remainingFiles<=0){
                console.log("total number of file is more then 10")
                alert("total number of file is more then 10")
                return prev
            }

            //chances that user can upload more number of files then limit so we will splice it to our limit
            const sanitizedFiles = incomingFiles.slice(0, remainingFiles);
            //add id, percentage, status,error filed to each file
            const mappedFiles = sanitizedFiles.map((file)=>({
                id: `${Date.now()}-${Math.random()}`,
                file,
                status:'queued',
                progress:0,
                error:''
            }))
            return [...mappedFiles, ...prev]
        })

        //start the process of uploading as we have got the files from user
        setTimeout(processQueue, 0)
    }

    const uploadFile = (fileObj)=>{
        if(intervalsRef.current[fileObj.id]){
            return
        }
        //upload file to server
        let progressPercentage = fileObj.progress || 0;

    const interval = setInterval(()=>{

            progressPercentage += Math.random()*10;
        if(progressPercentage>=100){
            progressPercentage=100
            
            setFiles(prev=>{
               return prev.map((file)=> file.id===fileObj.id ?{...file, progress:progressPercentage, status:'success'}:file)
            })
            clearInterval(interval)
            delete intervalsRef.current[fileObj.id]; 
            activeUploadRef.current--
            processQueue()
        }else{
            setFiles(prev=>prev.map((file)=>file.id==fileObj.id?{...file, progress:progressPercentage}:file))
        }
    },400)
    intervalsRef.current[fileObj.id] = interval

    }

    const processQueue = () => {
        setFiles((prev) => {
          const next = [...prev]; 
      
          for (let i = 0; i < next.length; i++) {
        
            if (activeUploadRef.current >= MAX_PARALLEL) break;
      
            const file = next[i];
      
            if (file.status === "queued") {
              next[i] = { ...file, status: "uploading" };
      
              activeUploadRef.current++;
              uploadFile(next[i]);
            }
          }
      
          return next;
        });
      };


    const onPause = (id)=>{
        const interval=intervalsRef.current[id]
    
        if(interval){
            delete intervalsRef.current[id]
            clearInterval(interval)
        }

       setFiles((prev)=>prev.map((file)=>file.id===id?{...file,status:'paused'}:file))
       activeUploadRef.current--

       processQueue()
    }

    const onResume = (id)=>{

        setFiles((prev)=>{
            return prev.map((file)=>file.id===id && file.status==='paused'?{...file, status:'queued'}:file)
        })

        activeUploadRef.current++
        processQueue()
    }

    const onCancel = (id)=>{
        const interval=intervalsRef.current[id]
    
        if(interval){
            delete intervalsRef.current[id]
            clearInterval(interval)
        }
        setFiles((prev)=>prev.map((file)=>file.id===id?{...file, status:'canceled'}:file))
        activeUploadRef.current--

        processQueue()
    }

    return{
        files,
        addFiles,
        onPause,
        onResume,
        onCancel

    }
}