// import React from "react";
// import { fetchPhotos, fetchVideos } from "./api/MediaApi";

// const App = () => {
//   return (
//     <div>
//       {/* <button onClick={fetchPhotos}>Get Photos</button>

//       we get an error => "{"errors":["OAuth error: The access token is invalid"]}", this means => we just passed url but the main "KEY" has not passed yet.SO, we have to pass KEY beside url in MediaApi.js */}

//       <button
//         onClick={ async() => {
//           // here we are passing arguments as "query" i.e "cats", 1 => is for page 1(no.of pages), 20 =>is for photos per page(no.of photos)
//           // console.log(fetchPhotos("cats"));
//           const data = await fetchPhotos('cats');
//           console.log(data.results);          
//         }}
//       >
//         Get Photos
//       </button><br /><br />

//       <button onClick={async ()=>{
//         const data = await fetchVideos('dog');
//         console.log(data.hits);        
//       }}>Get Videos</button>
//     </div>
//   );
// };

// export default App;


import React from 'react'
import HomePage from './pages/HomePage'
import { Route, Routes } from 'react-router-dom'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div className='h-screen bg-(--c2) overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none '>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/collection' element={<CollectionPage />} />
      </Routes>
      <ToastContainer />
    </div>
  )
}

export default App
