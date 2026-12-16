import '../app.css'
import { students } from '../data/students'
import { projects } from '../data/projects'
import { SkillBadge } from './SkillBadge'

export function StudentCard({name, className, age, image, github, skills, active}) {
  return (
    <>
    <div className='containerMain'>
      <img src={image} alt={image} />
      <p>name: {name}</p>
      <p>className: {className}</p>
      <p>age: {age}</p>
      {skills.length >= 3 && <p>Kiemelt tanulo</p>} 
      {active ? <p>aktiv tanulo</p> : <p> inaktiv tanulo</p>}
      {github != "" ? <p><a href="https://github.com/{github}">https://github.com/{github}</a> </p>  : <p>A tanulonak nincs githubja</p>}
      <p>ismert technologiak száma: {skills.length}</p>

    </div>
    </> 
  )
}
//{github != "" ? <a href="https://github.com/{github}"></a>  : <p>A tanulonak nincs githubja</p>}í