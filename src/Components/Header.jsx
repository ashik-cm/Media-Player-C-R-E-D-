import React from 'react'
import { Navbar, Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <Navbar style={{ zIndex: 1 , height:'55px' }} className="bg-primary position-fixed w-100">
      <Container>
        <Link to={'/'} style={{ textDecoration: 'none' }}>
          <Navbar.Brand style={{ color: 'white', fontFamily:'Righteous, sans-serif' , textShadow:'0px 0px 10px black' }} className='fw-bolder fs-5'>
            <i className="fa-solid fa-music me-3"></i><span style={{fontFamily:'Righteous, sans-serif', letterSpacing:'2px' , textShadow:'0px 0px 10px black'}} className='text-warning'>Media</span> Player
          </Navbar.Brand>
        </Link>
      </Container>
    </Navbar>
  )
}

export default Header