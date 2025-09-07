import React, { useEffect, useState } from 'react'
import instance from '../instance';
import '../Component/row.css'

function Row({ title, fetchurl }) {
  const base_image_url='https://image.tmdb.org/t/p/original/'
  console.log("title");
  console.log(title);
  console.log(fetchurl);
  const [allMovies, setAllMovies] = useState()
  const fetchData = async () => {
    const response = await instance.get(fetchurl)
    console.log("api result");
    console.log(response);
    setAllMovies(response.data.results)
  }
  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <div className="row mt-3" style={{ fontFamily: 'sans-serif' }}>
        <h3 >{title}</h3>
        <div className='movies_row'>
          {
            allMovies?.map(item=>(
              <img className='movies' src={`${base_image_url}${item?.poster_path}`} alt="" />
            ))
            // allMovies?.map((item)=>{
            //   return(
            //     <img src="" alt="" />
            //   )
            // })
          }
        </div>

      </div>
    </>
  )
}

export default Row