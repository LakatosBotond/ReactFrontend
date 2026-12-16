//StudentList
import '../app.css'
import { students } from '../data/students'
import { projects } from '../data/projects'
import { StudentCard } from './StudentCard'

export function StudentList({}) {
  return (
    <>
    <section>
      {students.map(s =>
        <StudentCard
        key={s.id}
        name={s.name}
        className={s.className}
        age={s.age}
        image={s.image}
        github={s.github}
        skills={s.skills}
        active={s.active}
        />

      )}
    </section>
    </> 
  )
}