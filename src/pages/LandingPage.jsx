import React from 'react'
import { Link } from 'react-router-dom'
import './LandingPage.css'
import Stack from '@mui/material/Stack';
import { Box, Button } from '@mui/material';


function LandingPage() {
  return (
    <div>
      <section id='bg1'>

   
  <Stack direction="column " spacing={2}
     sx={{justifyContent:"center",
      alignItems:"center",
      border: '2px solid', 
      borderRadius:'8px',
      backgroundColor:"#dddeca98"
     }}>
      
<Box>
  <h1>Designed to get hired</h1>
  <p>Your skills, your story ,your next job - all in one</p>
 <Link to={'/resume'}> <Button variant="contained">Make Your Resume</Button></Link>
  </Box>    </Stack>


       
      </section>
      {/* tools */}
      <section className="tools p-5">
        <h1 className='text-center'>Tools</h1>
        <div className='row'>
          <div className="tool-content col-12 col-md-6">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards</p>

            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings</p>

            <h4>Cover Letter</h4>
            <p>Easily wite professiona; cover letters</p>

            <h4>Application</h4>
            <p>Effortlessly manage and track your job application is an organized manner</p>
          </div>
          <div className="tool-image col-12 col-md-6">
            <img
              className="img-fluid"
              src=""
              alt="tools"
            />
          </div>
        </div>
      </section>
    
    
      <section id='bg2'></section>
{/* testimonials */}
<section>
        <h1 className="text-center">Testimony</h1>
        <Stack
          direction="row"
          spacing={3}
          sx={{
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Box>
            <h4>Resume</h4>
            <p>Create ultimated new resumes and easily edit them afterwards.</p>

            <h4>Cover Latters</h4>
            <p>Easily write professional cover letters.</p>

            <h4>Jobs</h4>
            <p>
              Effortlesssy manage and track your job applications is an
              organized manner.
            </p>
          </Box>

          <Box>
            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
                
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
            </Stack>
            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
            </Stack>
            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
            </Stack>
            <Stack
              direction="row"
              spacing={3}
              sx={{
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
              <img
                className="rounded-1"
                src="https://i.pinimg.com/originals/99/8f/41/998f41fc4c63e69c06b99a6e03629815.jpg"
                alt=""
                height={"100px"}
              />
            </Stack>
          </Box>
        </Stack>
      </section>


    </div>
  )
}

export default LandingPage