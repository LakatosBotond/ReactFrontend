//ProjectList
import '../app.css'
import { projects } from '../data/projects'
import {ProjectCard} from './ProjectCard'


export function ProjectList({}) {
  return (
    <>
    {projects.map(project =>
            <ProjectCard
            key={project.id}
            title={project.title}
            technology={project.technology}
            studentId={project.studentId}
            completed={project.completed}
            
            />
    
          )}
          <p>ez felett fosi</p>
    </> 
  )
}