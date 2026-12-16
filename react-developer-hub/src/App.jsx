import {Header} from './components/Header'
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
    <Header/>
    <main>
      <div class='first'>
        
      </div>
      <StudentList/>
      <Statistics/>
      <ProjectCard/>
    </main>
    <Footer/>
    </>
  )
}