import { useState } from 'react'
import './App.css'

function Single() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='App'>
        <div className='br'>
        </div>
        <div className='container'>
          <h2>Dhivyashree M</h2>
          <p1>Junior Frontend Developer</p1>

          <div className='address'>
            <p>SPR Nagar 4th cross,Rajakkapatti dindigul </p>
            <p>+91 90xxx xxx15  dhivya@gmail.com</p>
          </div>

          <div className='skills'>
            <p1>Skills</p1>
            <p>HTML, CSS, JavaScript, React.JS, Responsive UI, UI & UX</p>
          </div>


          <div className='education'>
            <p>Education</p>
            <br></br>
            <p2>SSM institue of engineering and technology, Akkaraipatti, B.E - Computer Science and Engineering</p2>
            <p>2021 - 2026</p>
          </div>


          <div className='experience'>
           <div>
             <p>Experience</p>
            <p2>MERN Stack Development Intern – TalenData Technologies Chennai </p2>
            <p3>(Jul 2025 – Oct 2025)
            </p3>
            <ul>
              <li>Gained knowledge about  Mongodb,node js,react js,postman</li>
              <li>Server-side logic</li>
              <li>Developed an real-time applications</li>
            </ul>
            <p3>Skills:Frontend,API,Server Logics</p3>
           </div>

           <div className='experience-2'>
            <p2>MarkPyroPrime Technologies </p2>
            <p3>(Apr 2025 – May 2025)
            </p3>
            <ul>
              <li>Dashboard with dynamic user/admin</li>
              <li>Improving from validation and user interaction.</li>
              <li>Dynamic user/admin features</li>
            </ul>
            <p3>Skills:Frontend,API,Server Logics,React</p3>
           </div>

          </div>

          <div className='internet'>
            <p1>Across the internet</p1>
            <p>linkedin.com/in/dhivya-a-5316102ab</p>
            <p>Git-hub:github.com/dhivya</p>
          </div>



        </div>
      </div>
    </>
  )
}

export default Single