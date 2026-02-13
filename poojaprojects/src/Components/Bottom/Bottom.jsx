import React from 'react'
import "./Bottom.css"

function Bottom() {
  return (
   <div>
        <div className='footer'>


            <div>
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRImCbYfPnW4ZHHiXqBb-GIVqeujvJbr3EvcQ&s" alt="" className='imgf2'  />
                <p className='p-line'>© 2026 Royal books limited</p>

            </div>
            <div>
                 <h1>Company</h1>
                 <p>About Us</p>
                 <p>Swiggy Corporate</p>
                 <p>Careers</p>
                 <p>Team</p>
                 <p>Swiggy One</p>
                 <p>Swiggy Instamart</p>
                 
                 
            </div>

            <div>
                 <h1>Contact us</h1>
                 <p>Help & Support</p>
                 <p>Partner with us</p>
                 <p>Ride with us</p>Ride with us
                 <p>Cookie Policy</p>
                 <p>Terms & Conditions</p>
                 <p>Legal</p>
                 
                 
            </div>

            <div>
                 <h1>Available in:</h1>
                 <p>Bangalore</p>
                 <p>Gurgaon</p>
                 <p>Hyderabad</p>
                 <p>Delhi</p>
                 <p>Mumbai</p>
                 
            </div>
           
          
                 <div className='hello'>
                     <img src="data:image/png;base64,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" alt="" className='imgf'  />
                 </div>
                

           
            

        </div>
    </div>
  )
}

export default Bottom
