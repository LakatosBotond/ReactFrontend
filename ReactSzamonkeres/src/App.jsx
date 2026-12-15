import {StudentCard} from './components/StudentCard'
import {Footer} from './components/Footer'
import {Header} from './components/Header'
import {CourseCard} from './components/CourseCard'
import Teacher from './components/Teacher'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
              <h1>Tanulók</h1>
      <div className='containerOuter'>
        <div className='container'>
          <StudentCard name="John Doe" schoolClass="10A" favouriteLanguage="JavaScript" githubName="johndoe" />
          </div>
        <div className='container'>
          <StudentCard name="John Doe" schoolClass="10A" favouriteLanguage="JavaScript" githubName="johndoe" />
        </div>
        <div className='container'>
          <StudentCard name="John Doe" schoolClass="10A" favouriteLanguage="JavaScript" githubName="johndoe" />
        </div>
        <div className='container'>
          <StudentCard name="John Doe" schoolClass="10A" favouriteLanguage="JavaScript" githubName="johndoe" />
        </div>
      </div>

      <Teacher  Teacher name="Foki Zoltán" city="Baja" />
      <h1>Tanfolyamok</h1>
      <div className='containerOuter'>
        <div className='container2'>
          <CourseCard name="JavaScript Alapok" instruktor="Foki Zoltán" lessonNumber={20} />
        </div>
        <div className='container2'>
          <CourseCard name="React Alapok" instruktor="Foki Zoltán" lessonNumber={20} />
        </div>
      </div>

      <Footer />
      
    </>
  )
}