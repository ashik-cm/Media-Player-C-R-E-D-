import React from 'react'
import { Card, Button, Modal } from 'react-bootstrap'
import { useState } from 'react';
import { removeVideoAPI, saveHistoryAPI } from '../services/allAPI';


const VideoCard = ({ displayData , setDeleteVideoResponseFromVideoCard,insideCatagory }) => {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);


  const handleShow = async () => {
  //Display Modal
  setShow(true);
  //store history in json
  const {caption,youtubeLink} = displayData
  const sysDateTime = new Date();
  console.log(sysDateTime);  
  console.log(sysDateTime.toLocaleString('en-US', { timeZoneName: 'short' }));
  const timeStamp = sysDateTime.toLocaleString('en-US', { timeZoneName: 'short' });
  const historyDetails = { caption, youtubeLink, timeStamp }; 
  try {
    await saveHistoryAPI(historyDetails);
  } catch (err) {
    console.log("Error saving history:", err);
  }
};




const deleteVideo = async (id) =>{
  try{
    const result = await removeVideoAPI(id)
    setDeleteVideoResponseFromVideoCard(result) 
  }catch(err){
    console.log(err);
    
  }

}


const videoCardDragStart = (e,dragVideoDetails) =>{
  console.log("DragStart",dragVideoDetails?.id);
  
  // share data using event drag start
  e.dataTransfer.setData("videoDetails",JSON.stringify(dragVideoDetails))
}


  return (
    <>
      <Card draggable={true} onDragStart={e=>videoCardDragStart(e,displayData)} style={{ width: '13rem' }} >
        <Card.Img onClick={handleShow} height={'150px'} style={{ objectFit: 'contain' }} variant="top" src={displayData?.imgUrl} />
        <Card.Body>
          <Card.Text className='d-flex justify-content-between'>
            <span style={{ color: 'white' }}>{displayData?.caption}</span>
            { !insideCatagory  && <button onClick={()=>deleteVideo(displayData?.id)} className='btn'><i class="fa-solid fa-trash text-danger"></i></button>}
          </Card.Text>
        </Card.Body>
      </Card>




      {/* Modal */}

      <Modal size='lg' centered show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{displayData?.caption}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <iframe width="100%" height="360" src={`${displayData?.youtubeLink}`} title="caption" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen ></iframe>
        </Modal.Body>
      </Modal>



    </>
  )
}

export default VideoCard