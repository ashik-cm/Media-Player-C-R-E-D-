import React, { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import VideCard from './VideoCard'
import Catagories from './Catagories'
import { getAllVideosAPI, saveVideoAPI, updateCatagoryAPI } from '../services/allAPI'

const View = ({ addResponseFromHome, deleteResponseFromCatagory ,setDeleteResponseFromView}) => {


  
  const [deleteVideoResponseFromVideoCard, setDeleteVideoResponseFromVideoCard] = useState("")

  const [allVideos, setAllvideos] = useState([])

  useEffect(() => {
    getAllVideos()
  }, [addResponseFromHome, deleteResponseFromCatagory, deleteVideoResponseFromVideoCard])

  console.log(allVideos);


  const getAllVideos = async () => {
    try {
      const result = await getAllVideosAPI()
      console.log(result);
      if (result.status >= 200 && result.status < 300) {
        setAllvideos(result.data)
      } else {
        console.log("Api Call Failed.......!");

      }

    } catch (err) {
      console.log(err);


    }
  }

  const dragOverView = (e) => {
    e.preventDefault()
  }

  const categoryVideoDragOverView = async (e) => {
    console.log("inside view Component");
    const { video, categoryDetails } = JSON.parse(e.dataTransfer.getData("dragData"))
    console.log(video, categoryDetails);
    const  updatedVideoCategoryList = categoryDetails?.allVideos.filter(item=>item.id!=item?.id)
    const updateCatagory = {...categoryDetails,allVideos:updatedVideoCategoryList}
    console.log(updateCatagory);    
    // Updating category by delete video from category
    const result = await updateCatagoryAPI(updateCatagory)
    // use state lifting to communicate data from view component to category component
    setDeleteResponseFromView(result)
    // use API to upload video 
    await saveVideoAPI(video)
    // call getallvideos function
    getAllVideos()
  }



  return (
    <>
      <Row droppable="true" onDragOver={dragOverView} onDrop={e => categoryVideoDragOverView(e)}>
        {
          allVideos?.length > 0 ?
            allVideos.map(video => (
              <Col key={video?.id} className='mb-2' sm={12} md={6} lg={4}>
                <VideCard setDeleteVideoResponseFromVideoCard={setDeleteVideoResponseFromVideoCard} displayData={video} />
              </Col>
            ))
            :
            <div className='fw-bolder text-danger fs-6'>No videos Uploaded .... !</div>
        }
      </Row>
    </>
  )
}

export default View