function StudentCard(){
  return(
  <>
  <p>név: Fa Somat</p>
  <p>szakma: Favágó</p>
  <p>Kedvenc nyelv:Magyar</p>
  <p>Hobbi: Semmi</p>
  </>
  )
}

function Header(){
  return(
      <>
  <header><h1>hedör</h1></header>
  </>

  )
}
function Footer(){
  return(
    <>
    <footer><h3>futer</h3></footer>
    </>
  )
}

function StudentList(){
  return(
    <>
    <StudentCard/>
    <StudentCard/>
    <StudentCard/>
    </>
  )
}

export default function App(){
  return(
    <>
      <Header/>
      <StudentList/>
      <Footer/>
    </>
  )
  
}






/*
export default function udvozlet(){
  return(
    <>
    <h1>Üdv React</h1>
    <p>Ez javascriptbol került az oldalra</p>
    </>
  )
}
  */ 