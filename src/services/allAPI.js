
import commonAPI from "./commonAPI"
import SERVERURL from "./serverURL"



// saveVideoAPI = post http request, Add component
export const saveVideoAPI = async (videoDetails)=>{
    return await commonAPI(`POST`,`${SERVERURL}/uploadVideos`,videoDetails)
}

// getAllVideosAPI - GET method , called by view component , when component displayed in browser inside its useEffect hook
export const getAllVideosAPI = async ()=>{
    return await commonAPI(`GET`,`${SERVERURL}/uploadVideos`,"")
}

// saveHistoryAPI - POST http method to http://localhost:3000/history called by videocard, when we click on video
export const saveHistoryAPI = async (historyDetails)=>{
    return await commonAPI(`POST`,`${SERVERURL}/history`,historyDetails)
}

// getAllHistoryAPI - get http request to http://localhost:3000/history called by history component when it open in browser
export const getAllHistoryAPI = async ()=>{
    return await commonAPI(`GET`,`${SERVERURL}/history`,"")
}

// deleteHistoryAPI - delet emethod to http://localhost:3000/history/id called by history when clicked on delete button
 export const deleteHistoryAPI =async(id)=>{
    return await commonAPI (`DELETE`,`${SERVERURL}/history/${id}`,{})
 }

// removeVideoAPI - delete method to http://localhost:3000/uploadVideos/id called by videoCard when clicked on delete button
 export const removeVideoAPI =async(id)=>{
    return await commonAPI (`DELETE`,`${SERVERURL}/uploadVideos/${id}`,{})
 }

 // saveCategoryAPI - post method to http://localhost:3000/catagories called by catagories when user click the add button
// categoryDetails = {categoryName:"",allVideos:""}
 export const saveCategoryAPI = async (categoryDetails)=>{
    return await commonAPI(`POST`,`${SERVERURL}/catagories`,categoryDetails)
}

// getAllCategoryAPI - get http request to http://localhost:3000/catagories called by catagory component when component loaded browser
export const getAllCategoryAPI = async ()=>{
    return await commonAPI(`GET`,`${SERVERURL}/catagories`,{})
}

// deleteCatagoryAPI - delete method to http://localhost:3000/catagories/id called by catagory when clicked on delete button
 export const deleteCatagoryAPI =async(id)=>{
    return await commonAPI (`DELETE`,`${SERVERURL}/catagories/${id}`,{})
 }

 // updateCatagoryAPI - put method to http://localhost:3000/catagories/id called by catagory when video drop over catagory
 export const updateCatagoryAPI =async(categoryDetails)=>{
    return await commonAPI (`PUT`,`${SERVERURL}/catagories/${categoryDetails.id}`,categoryDetails)
 }