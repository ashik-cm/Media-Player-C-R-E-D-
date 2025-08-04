//rafce
import React from 'react'
import { Link } from 'react-router-dom'
import landingImage from '../assets/musica-music.gif'
import feature1 from '../assets/feature1.webp'
import feature2 from '../assets/feature2.webp'
import feature3 from '../assets/feature3.webp'
import { Card, Button } from 'react-bootstrap'
const Landing = () => {
  return (
    <div style={{ paddingTop: '100px' }} className='container'>
      {/* Landing part */}
      <div className='row align-items-center '>
        <div className='col-lg-5'>
          <h3>Welcome to <span className='text-warning'>Media Player</span></h3>
          <p style={{ textAlign: 'justify' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Delectus corrupti nulla tempora molestias pariatur vel aliquam ab recusandae consectetur quam? Asperiores nobis voluptates quis quibusdam aliquam magnam beatae voluptate temporibus. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Natus, exercitationem! Veritatis error iure fuga sint ducimus facere et facilis nesciunt voluptate, numquam nam molestias, corrupti beatae qui quaerat possimus laudantium?</p>
          <Link to={'/home'} className='btn btn-primary'>Get Started</Link>
        </div>
        <div className="col"></div>
        {/* Landing image */}
        <div className="col-lg-6">
          <img className='img-fluid ms-5' src={landingImage} alt="landing image" />
        </div>
      </div>
      {/* Feature */}
      <div className='my-5'>
        <h3 className='text-center'>Features</h3>
        <div className="row mt-5">
          <div className="col-lg-4">
            <Card style={{ width: '18rem' }}>
              <Card.Img height={'250px'} variant="top" src={feature1} />
              <Card.Body>
                <Card.Title>Managing Videos</Card.Title>
                <Card.Text>
                  Users can upload, view and remove the videos.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          <div className="col-lg-4">
            <Card style={{ width: '18rem' }}>
              <Card.Img height={'250px'} variant="top" src={feature2} />
              <Card.Body>
                <Card.Title>Categorise Videos</Card.Title>
                <Card.Text>
                  Users can categorise the videos by drag and drop feature.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          <div className="col-lg-4">
            <Card style={{ width: '18rem' }}>
              <Card.Img height={'250px'} variant="top" src={feature3} />
              <Card.Body>
                <Card.Title>Managing Videos</Card.Title>
                <Card.Text>
                  Users can manage the watch history of all videos.
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
      {/* Last Sec */}
      <div className='my-5 row align-items-center border rounded p-5'>
        <div className="col-lg-5">
          <h3 className="text-warning">Simple, Fast and Powerful</h3>
          <p style={{ textAlign: 'justify' }}><span className='fs-5 fw-bolder'>Play Everything:</span> Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, animi perspiciatis! Deleniti maxime .</p>

          <p style={{ textAlign: 'justify' }}><span className='fs-5 fw-bolder'>Categorise Videos:</span> Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, animi perspiciatis! Deleniti maxime .</p>

          <p style={{ textAlign: 'justify' }}><span className='fs-5 fw-bolder'>Managing History:</span> Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas, animi perspiciatis! Deleniti maxime .</p>
        </div>
        <div className="col"></div>
        <div className="col-lg-6">
          <iframe width="100%" height="360" src="https://www.youtube.com/embed/uogoggWqCfc?si=b62HUwj0UqBMrBHn" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>
    </div>
  )
}

export default Landing