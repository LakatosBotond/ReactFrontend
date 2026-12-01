//function ProductCard({name, price, processor, gpu, ram}){


export function StudentCard({ name, schoolClass, favouriteLanguage, githubName }) {
  return (
    <>
      <h2>nev:{name}</h2>
      <p>osztály: {schoolClass}</p>
      <p>kedvenc nyelv: {favouriteLanguage}</p>
      <p>github név: {githubName}</p>
    </> 
  )
}

/*
export default function studentCard() {
  return (
    <>
      <studentProfile
        name="Kiss Péter"
        schoolClass="10.A"
        favouriteLanguage="JavaScript"
        githubName="kisspeter"

      />
      <studentProfile
        name="Pofá Zoltán"
        schoolClass="10.A"
        favouriteLanguage="Python"
        githubName="pofazoltan"

      />
      <studentProfile
        name="Senki Házi"
        schoolClass="10.C"
        favouriteLanguage="C++"
        githubName="senkihazi"

      />  
      <studentProfile
        name="Senki Házi"
        schoolClass="10.C"
        favouriteLanguage="C++"
        githubName="senkihazi"

      />       
    </>
  )
}*/