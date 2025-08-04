import React, { useEffect, useState } from 'react'
import { Button, FloatingLabel, Form, Modal } from 'react-bootstrap'
import { deleteCatagoryAPI, getAllCategoryAPI, removeVideoAPI, saveCategoryAPI, updateCatagoryAPI } from '../services/allAPI';
import VideoCard from './VideoCard';


const Catagories = ({setDeleteResponseFromCatagory,deleteResponseFromView}) => {

  const [allCatagories, setAllCatagories] = useState("")

  const [categoryName, setCategoryName] = useState("")

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    getAllCatagories()
  }, [deleteResponseFromView])

  const handleSaveCatagory = async () => {
    if (categoryName) {
      const categoryDetails = { categoryName, allVideos: [] }
      try {
        const result = await saveCategoryAPI(categoryDetails)
        alert("Category Created")
        getAllCatagories()
        handleClose()
      } catch (err) {
        alert("Please Provide Category")
        console.log(err);
      }
    } else {
      alert("Please Provide Catagory name .... !")
    }
  }

  useEffect(() => {
    getAllCatagories()
  }, [])

  const getAllCatagories = async () => {
    try {
      const result = await getAllCategoryAPI()
      if (result.status >= 200 && result.status < 300) {
        setAllCatagories(result.data)
      }
    } catch (err) {
      console.log(err);
    }
  }
  console.log(allCatagories);

  const removeCatagory = async (id) =>{
    try{
      await deleteCatagoryAPI(id)
      getAllCatagories()

    }catch(err){
      console.log(err);
      
    }
  } 
 
  const dragOverCatagory = (e) =>{
    e.preventDefault()
  }

  const videoCardDropOverCatagory = async (e,catagoryDetails) =>{
    // console.log("Dropped",catagoryDetails);
    const videoDetails = JSON.parse(e.dataTransfer.getData("videoDetails"))
    console.log(videoDetails);
    // update catagory to allVideos
    catagoryDetails.allVideos.push(videoDetails)
    console.log(catagoryDetails);
    // api call to update the catagory
    await updateCatagoryAPI(catagoryDetails)
    getAllCatagories()
    const result = await removeVideoAPI(videoDetails?.id)
    setDeleteResponseFromCatagory(result)
  }

  const categoryVideoDragStarted =(e,dragVideoDetails,categoryDetails)=>{
    console.log('inside catagoryvideodata started to  drag');
    let dragData = {video:dragVideoDetails,categoryDetails}
    e.dataTransfer.setData("dragData",JSON.stringify(dragData))
    
    

  }

  
  return (
    <>
      <div className='d-flex justify-content-between align-items-center mb-2'>
        <h5>All Catagories</h5>
        <button onClick={handleShow} className='btn btn-warning ms-3 rounded-circle fw-bolder fs-5'>+</button>

      </div>
      {/* Displaying  all catagories */}
      <div className="container-fluid mb-3">

        {/* SINGLE catagory view */}

        {
          allCatagories?.length > 0 ?
            allCatagories.map(categoryDetails => (
              <div droppable="true" onDragOver={dragOverCatagory} onDrop={e=>videoCardDropOverCatagory(e,categoryDetails)} key={categoryDetails?.id} className="border rounded p-3 mb-3">
                <div className="d-flex justify-content-between">
                  <h6>{categoryDetails?.categoryName}</h6>
                  <button onClick={()=>removeCatagory(categoryDetails?.id)} className='btn'><i className="fa-solid fa-trash text-danger"></i></button>
                </div>
                {/* display catagory videos */}
                <div className="row mt-2">
                  {
                    categoryDetails?.allVideos?.length>0 &&
                    categoryDetails?.allVideos?.map(video=>(
                      <div key={video?.id} className='col-lg-4' draggable={true} onDragStart={e=>categoryVideoDragStarted(e,video,categoryDetails)}>
                        {/* Video Card */}
                        <VideoCard insideCatagory={true} displayData={video}/>
                      </div>
                    ))
                  }
                </div>
              </div>
            ))
            :
            <div className="text-danger fw-bolder"> No catagories are added yet....</div>
        }



      </div>



      {/* Modal */}
      <Modal centered show={show} onHide={handleClose} backdrop="static" keyboard={false} >
        <Modal.Header closeButton>
          <Modal.Title>Add Catagory Details!!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FloatingLabel controlId='floatingCatagoryName' label='Catagory Name'>
            <Form.Control onChange={e => setCategoryName(e.target.value)} type='text' placeholder='Category' />
          </FloatingLabel>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button onClick={handleSaveCatagory} variant="primary">Add</Button>
        </Modal.Footer>
      </Modal>


    </>

  )
}

export default Catagories