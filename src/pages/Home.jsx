import React, { useState } from 'react'
import Add from '../Components/Add'
import View from '../Components/View'
import { Link } from 'react-router-dom'
import Catagories from '../Components/Catagories'


const Home = () => {
  const [deleteResponseFromView, setDeleteResponseFromView] = useState("")
  const [deleteResponseFromCatagory,setDeleteResponseFromCatagory] = useState("")
  const [addResponseFromHome,setAddResponseFromHome] = useState("")

  return (
    <div style={{paddingTop:'100px'}}>
      <div className="d-flex justify-content-between container mb-5">
        <Add addResponseFromHome={setAddResponseFromHome}/>
        <Link style={{textDecoration:'none'}} to={'/history'}>Watch History</Link>
      </div>
      <div className="container-fluid my-5 row">
        <div className="col-lg-6">
          <h3>All Videos</h3>
          <View setDeleteResponseFromView={setDeleteResponseFromView} deleteResponseFromCatagory={deleteResponseFromCatagory} addResponseFromHome={addResponseFromHome}/>
        </div>
        <div className="col-lg-6" >
          <Catagories deleteResponseFromView={deleteResponseFromView} setDeleteResponseFromCatagory={setDeleteResponseFromCatagory}/>
        </div>
      </div>
      
    </div>
  )
}

export default Home 