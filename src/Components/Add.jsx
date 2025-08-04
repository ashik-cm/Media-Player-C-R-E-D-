import { Button, Modal } from 'react-bootstrap';
import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { saveVideoAPI } from '../services/allAPI';


const Add = ({addResponseFromHome}) => {

    const [invalidYoutubeLink, setinvalidYoutubeLink] = useState(false)

    const [videoDetails, setVideodetails] = useState({
        caption: "",
        imgUrl: "",
        youtubeLink: ""
    })
    console.log(videoDetails);


    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    const extractEmbedLinkFromYoutubeLink = (userIpnutYoutubeLink) => {
    // steps to create embed code from youtube link
    if (userIpnutYoutubeLink.includes("https://www.youtube.com/watch?v=")) {
      console.log(userIpnutYoutubeLink.split("v=")[1].slice(0, 11));
      const videoId = userIpnutYoutubeLink.split("v=")[1].slice(0, 11)
      setinvalidYoutubeLink(false)
      setVideodetails({...videoDetails,youtubeLink:`https://www.youtube.com/embed/${videoId}`});
    } else {
      setinvalidYoutubeLink(true);
      setVideodetails({...videoDetails, youtubeLink:""})
    }
  }

    const handleUploadVideo = async () => {
        // Object Destructuring
        const { caption, imgUrl, youtubeLink } = videoDetails
        if (caption && imgUrl && youtubeLink) {
            try {
                const result = await saveVideoAPI(videoDetails)
                console.log(result);
                if (result.status >= 200 && result.status < 300) {
                    alert("Video Uploaded....!")
                    handleClose()
                    // Pass result to view component
                    addResponseFromHome(result)
                } else {
                    console.log(result);
                }
            } catch (err) {
                console.log(err);
            }
        } else {
            alert("Please fill the form....!!!")
        }
    }

    return (
        <>
            <div className='d-flex align-items-center'>
                <h5>Upload New Video</h5>
                <button onClick={handleShow} className='btn btn-warning ms-3 rounded-circle fw-bolder fs-5'>+</button>
            </div>

            {/* Modal */}

            <Modal show={show} onHide={handleClose} backdrop="static" keyboard={false}>
                <Modal.Header closeButton>
                    <Modal.Title>Upload Video Details !!!</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <div className="border rounded p-3">
                        <FloatingLabel controlId="floatingCaption" label="Video Caption" className="mb-2">
                            <Form.Control onChange={e => setVideodetails({ ...videoDetails, caption: e.target.value })} type="text" placeholder="Video Caption" />
                        </FloatingLabel>
                        <FloatingLabel controlId="floatingUrl" label="Video Image URL" className="mb-2">
                            <Form.Control onChange={e => setVideodetails({ ...videoDetails, imgUrl: e.target.value })} type="text" placeholder="Video Image URL" />
                        </FloatingLabel>
                        <FloatingLabel controlId="floatingLink" label="Youtube Video Link">
                            <Form.Control onChange={e => extractEmbedLinkFromYoutubeLink(e.target.value)} type="text" placeholder="Youtube link" />
                        </FloatingLabel>
                        {
                            invalidYoutubeLink &&
                            <div className="text-danger mt-2 fw-bold">
                                Invalid Youtube Link....
                            </div>
                        }
                    </div>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Cancel</Button>
                    <Button variant="primary" onClick={handleUploadVideo}>Upload</Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default Add