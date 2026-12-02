import React from 'react'

function WhyChoose() {
  return (
    <div className="">
      <h1 className="text-white md:text-6xl text-4xl  ">
        Why Choose Us
      </h1>

      <div className="grid grid-cols-2 gap-10 items-start md:w-[40%] w-[100vw] px-10 py-10 mx-auto">

      <div className="flex flex-col items-center justify-center">
        <div className="h-40 w-40 flex items-center justify-center flex-col overflow-hidden rounded-xl">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSsyhEO7mkVDrv3LhGgOu_cz1oo18D1jzLBNt9vXKVzBt5pgV4CMPXE7z8&s=10" alt="" 
            className="w-full h-full object-cover"/>
        </div>
         <h1 className='text-white text-2xl'>Premium Quality</h1>
        </div>

       <div className="flex flex-col items-center justify-center">
        <div className="h-40 w-40 flex items-center justify-center flex-col overflow-hidden rounded-xl">
         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD0AdhUk7uW--X6MwB6LhSOPaJZ-i34hsBMGjzhxV3-_X7Y-VvhYM_TO6r&s=10" alt="" 
            className="w-full h-full object-cover"/>
        </div>
        <h1 className='text-white text-2xl'> Affordable Price</h1>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="h-40 w-40 flex items-center justify-center flex-col overflow-hidden rounded-xl">
         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTVHXgTp98yOeWJaHsRVxeF5cTjUH-ybHIHfBh0Y-zhjBtsuxujGjqviE&s=10" alt="" 
            className="w-full h-full object-cover"  />
        </div>
        <h1 className='text-white text-2xl'> Fast Delivery</h1>
        </div>

       <div className="flex flex-col items-center justify-center " >
        <div className="h-40 w-40 flex items-center justify-center flex-col overflow-hidden rounded-xl">
          <img src="https://5.imimg.com/data5/SELLER/Default/2024/12/474454943/ZC/EH/SI/9991495/customer-support-service.png" alt="" 
            className="w-full h-full object-cover"/>
         </div>
         <h1 className='text-white text-2xl'> Customer Support</h1>
      </div>
      </div>
    </div>
  )
}

export default WhyChoose