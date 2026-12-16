import '../app.css'
import { students } from '../data/students'
import { projects } from '../data/projects'

export function SkillBadge({skill}) {
  return (
    <>
    <div>
      <p>{skill}</p>
    </div>
    </> 
  )
}