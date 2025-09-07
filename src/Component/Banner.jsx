import React, { useEffect, useState } from 'react'
import instance from '../instance';
import '../Component/banner.css'

function Banner({ fetchurl }) {
  console.log(fetchurl);
  const base_url_image = "https://image.tmdb.org/t/p/original/";
  const [movies, setMovies] = useState({})

  const fetchData = async () => {
    const { data } = await instance.get(fetchurl)

    setMovies(data.results[0])
    const res = data.results[Math.floor(data.results.length * Math.random())]

    setMovies(res)


  }


  useEffect(() => {
    setInterval(() => {
      fetchData()
    }, 5000)

  }, [])




  return (
    <>

      <div style={{ backgroundImage: `url(${base_url_image}${movies?.backdrop_path})`, height: '500px', backgroundSize: '100% 100%', }}>
        <div className='banner_content'>
          <h3 style={{ color: 'white' }} >{movies?.original_name}</h3>

          <button className='btn btn-danger ms-3'>Play <i className='fa-solid fa-play ms-2'></i></button>
          <button className='btn btn-outline-light ms-3'>More Info <i className="fa-solid fa-caret-down ms-2"></i></button>
          <p className='text-white'>{movies?.overview?.slice(0, 200)}...</p>

        </div>
      </div>
    </>
  )
}

export default Banner