import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div style={{ height: '300px' }} className='mt-5 container w-100'>
      <div className="d-flex justify-content-between">
        {/* intro */}
        <div style={{ width: '400px' }}>
          <h4 className='fw-bold'><i class="fa-solid fa-music me-3"></i>
            Media Player</h4>
          <p className='text-muted'>Designed and built with all the love in the world by the Bootstrap team with the help of our contributors.</p>
          <p className='text-muted'>Code licensed MIT, docs CC BY 3.0.</p>
          <p className='text-muted'>Currently v5.3.7.</p>
        </div>
        {/* links */}
        <div className="d-flex flex-column">
          <h5>Links</h5>
          <Link to={'/'} style={{ textDecoration: 'none'}} className='text-muted'>Landing Page</Link>
          <Link to={'/home'} style={{ textDecoration: 'none'}} className='text-muted'>Home</Link>
          <Link to={'/history'} style={{ textDecoration: 'none'}} className='text-muted'>Watch history Page</Link>
        </div>
        {/* guides */}
        <div className='d-flex flex-column'>
          <h5>Guides</h5>
          <a href='https://react.dev/' style={{ textDecoration: 'none'}} className='text-muted'target='_blank'>React</a>
          <a href='https://react-bootstrap.netlify.app/' style={{ textDecoration: 'none'}} className='text-muted' target='_blank'>React Bootstrap</a>
          <a href='https://www.npmjs.com/package/react-router-dom' style={{ textDecoration: 'none'}} className='text-muted' target='_blank'>React Router</a>
        </div>
        {/* contact */}
        <div className='d-flex flex-column'>
          <h5>Contact Us</h5>
          <div className='d-flex'>
            <input className='form-control me-2' type="text" placeholder='Enter your email here' />
            <button className='btn btn-primary'><i class="fa-solid fa-arrow-right"></i></button>
          </div>
          <div className="d-flex justify-content-between mt-3">
            <a href="https://x.com/" style={{textDecoration:'none', color:'blue'}} target='_blank'><i class="fa-brands fa-x-twitter"></i></a>
            <a href="https://www.instagram.com/" style={{textDecoration:'none', color:'red'}} target='_blank'><i class="fa-brands fa-instagram"></i></a>
            <a href="https://www.facebook.com/" style={{textDecoration:'none', color:'lightBlue'}} target='_blank'><i class="fa-brands fa-facebook"></i></a>
            <a href="https://www.linkedin.com/feed/" style={{textDecoration:'none', color:'blue'}} target='_blank'><i class="fa-brands fa-linkedin"></i></a>
            <a href="https://github.com/" style={{textDecoration:'none', color:'grey'}} target='_blank'><i class="fa-brands fa-github"></i></a>
            <a href="" style={{textDecoration:'none', color:'green'}} target='_blank'><i class="fa-solid fa-phone"></i></a> 
          </div>

        </div>
      </div>
      <p className="text-center mt-3" style={{fontSize:'13px'}}>Copyright @ Ashik-ashi, Media player, Build with react</p>
    </div>
  )
}

export default Footer
