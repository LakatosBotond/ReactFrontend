
import {StudentCard} from './components/StudentCard'
import {Footer} from './components/Footer'
import {Header} from './components/Header'
import {CourseCard} from './components/CourseCard'

export default function App() {
  return (
    <>
      <Header />
      <StudentCard name="John Doe" schoolClass="10A" favouriteLanguage="JavaScript" githubName="johndoe" />
      <Footer />
    </>
  )
}



/*import'./App.css'
function ProductCard({name, price, processor, gpu, ram}){


  return(
    <>
    <div className="props">
      <h2>nev:{name}</h2>
      <h3>ár:{price}</h3>
      <p>processor:{processor}</p>
      <p>gpu:{gpu}</p>
      <p>ram:{ram}</p>
    </div>

  </>

  )
}

export default function Card(){
  return(
    <>
    <ProductCard
    name="Leovo keménygép1"
    price="999 999"
    processor="amd ryzen nonexsistent 3100"
    gpu="gefos RTC 9999"
    ram="1tb"

    />
    <ProductCard
    name="Leovo keménygép1"
    price="999 999"
    processor="amd ryzen nonexsistent 3100"
    gpu="gefos RTC 9999"
    ram="1tb"

    />
    <ProductCard
    name="Leovo keménygép1"
    price="999 999"
    processor="amd ryzen nonexsistent 3100"
    gpu="gefos RTC 9999"
    ram="1tb"

    />
    </>
    
   )
}
/*
function StudentList({name, className, profession}){


  return(
    <>
    <h2>nev:{name}</h2>
    <h3>osztaly:{className}</h3>
    <p>szakma:{profession}</p>
  </>

  )
}

export default function Student(){
  return(
    <>
    <StudentList
      name="Kiss Péter"
      className="Csövesek"
      profession="semmirekellö"
    />
    <StudentList
      name="Kiss Milan"
      className="Csövesek2"
      profession="semmirekellö"

    />
    <StudentList
      name="Kiss Milan2"
      className="Csövesek3"
      profession="semmirekellö"

    />
    </>
    
   )
}
*/




/*
import {Header} from '../src/components/Header'
import {Footer} from '../src/components/Footer'
import {StudentList} from '../src/components/StudentList'


export default function App(){
  return(
    <>
      <Header/>
      <StudentList/>
      <Footer/>
    </>
  )
  
}
 */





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