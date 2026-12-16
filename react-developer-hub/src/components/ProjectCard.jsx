import '../app.css'
import { students } from '../data/students'
import { projects } from '../data/projects'

export function ProjectCard({title, technology, studentId, completed}) {
  return (
    <>
    <article>
      <h2>{title}</h2>
      <p>{technology}</p>
      <p>{studentId}</p>
      {completed ? <p>Befejezett projekt</p> : <p>Fejlesztés alatt</p>}
    </article>

    </> 
  )
}