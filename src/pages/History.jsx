import React, { useEffect, useState } from 'react'
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPIs'
import { Paper, Stack } from '@mui/material'
import { MdDelete } from "react-icons/md";

function History() {
  const [resume, setResume] = useState([])
  const getHistory = async () => {
    try {
      const response = await getHistoryAPI()
      console.log(response);
      setResume(response.data)

    } catch (err) {
      console.log("ERROR!" + err);

    }
  }

  const deleteHistory=async(id)=>{
    const response=await deleteHistoryAPI(id)
    console.log(response);
    alert("Deleted")
    getHistory()
    
  }
  useEffect(() => {
    getHistory()
  }, [])
  return (
    <div>
      <h2 style={{textAlign:"center"}}>Download Resume Details</h2>
      <div className='row d-flex justify-content-evenly'>
        {
          resume.length>0 ?
            resume.map((item) => (
              <div className="col" style={{width:'450px'}}> 
                <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}  >Review at :{item.formatedDateTime}
                   <button onClick={()=>deleteHistory(item.id)}><MdDelete className='text-danger'/></button>
                </Stack>
                    
                <Paper>
                  <img src={item.imgUrl} alt="history" height={'700px'} width={'500px'}/>
                </Paper>
              </div>
            )):"No history is available"
        }
      </div>
    </div>
  )
}

export default History