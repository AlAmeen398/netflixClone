import Banner from "./Component/Banner"
import Nav from "./Component/Nav"
import Row from "./Component/Row"
import requests from "./request"



function App() {


  return (
    <>
      <Nav/>
      <Banner fetchurl={requests.fetchNetflixOriginals}/>
      <Row title={'TRENDING'} fetchurl={requests.fetchTrending} />
      <Row title={'NETFLIX ORIGINALS'} fetchurl={requests.fetchNetflixOriginals}/>
      <Row title={'TOP RATED'} fetchurl={requests.fetchTopRated}/>
      <Row title={'ACTION MOVIES'} fetchurl={requests.fetchActionMovies}/>
      <Row title={'COMEDY MOVIES'}fetchurl={requests.fetchComedyMovies}/>
      <Row title={'HORROR MOVIES'} fetchurl={requests.fetchHorrorMovies}/>
      <Row title={'ROMANCE MOVIES'} fetchurl={requests.fetchRomanceMovies}/>
      <Row title={'DOCUMENTRIES'} fetchurl={requests.fetchDocumentaries}/>
      
    </>
  )
}

export default App
