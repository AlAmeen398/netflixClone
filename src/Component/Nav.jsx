import React from 'react'
import '../Component/Nav.css'
import myImage from '../Component/images/netflix.png'
function Nav() {
  return (
    <>
      <img className='nav' style={{width: '150px'}} src={myImage} alt=""  />
    </>
  )
}

export default Nav