import { Header } from './components/Header'
import { Navigation } from './components/Navigation'
import { Footer } from './components/footer'
import { ProjectCard } from './components/ProjectCard'
import { ProjectList } from './components/ProjectList'
import { SkillBadge } from './components/SkillBadge'
import { Statistics } from './components/Statistics'
import { StudentCard } from './components/StudentCard'
import { StudentList } from './components/StudentList'


export default function App() {
  return (
    <>
      <Navigation></Navigation>
      <Header />
      <main>
        <div className=''>
          <div className='containerStudentList'>
            <StudentList />
          </div>
          <div className='containerStatistics'>
            <Statistics />
          </div>
          <p>ez lóki nem jo xd</p>
          <ProjectCard />
        </div>



      </main>
      <Footer />
    </>
  )
}