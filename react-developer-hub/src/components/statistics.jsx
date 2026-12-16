//stats
import '../app.css'
import '../data/projects'
import { students } from '../data/students'
import { projects } from '../data/projects'


export function Statistics({}) {

  const tanulok = students.length
  const aktiv = students.filter(s => s.active).length
  const projektek = projects.length
  const befejezett = projects.filter(p => p.completed).length
  return (
    <>
    <div>
      <p>Összes tanuló: {tanulok}</p>
      <p>aktivak: {aktiv}</p>
      <p>osszes: {projektek}</p>
      <p>befejezett: {befejezett}</p>
      <p>ez felett a statok</p>
    </div>
    
    </> 
  )
}