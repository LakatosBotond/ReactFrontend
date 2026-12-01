export function CourseCard({ name, instruktor, lessonNumber }) {
  return (
    <>
        <p>név: {name}</p>
        <p>instruktor: {instruktor}</p>
        <p>óraszám: {lessonNumber}</p>
    </>
  )
}
