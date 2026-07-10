import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets';

const Testimonial = () => {

    const testimonials = [
        { 
          name: "Neha", 
          address: "Dhaka", 
          image: assets.testimonial_image_1, 
          rating: 5, 
          review: "Exceptional service. I've rented cars from various companies but the experience with WheelPick was great. Highly recommended!" 
        },
        { 
          name: "Souri", 
          address: "Dhaka", 
          image: assets.testimonial_image_2, 
          rating: 4, 
          review: "I’m truly impressed by the customer service. WheelPick made my trip so much easier. Thank you!" 
        },
        { 
          name: "Tonuka", 
          address: "Dhaka", 
          image: assets.testimonial_image_1, 
          rating: 5, 
          review: "Fantastic experience! From start to finish, everything was smooth and professional. Highly recommended!" 
        }
    ];

  return (
    <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
        <Title 
          title="What our customers say" 
          subTitle="Discover why discerning travelers choose WheelPick for their journeys around the world."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-500">
                    
                    <div className="flex items-center gap-3">
                        <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
                        <div>
                            <p className="text-xl">{testimonial.name}</p>
                            <p className="text-gray-500">{testimonial.address}</p> {/* ✅ fixed */}
                        </div>
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1 mt-4">
                        {Array.from({ length: testimonial.rating }, (_, i) => (
                            <img key={i} src={assets.star_icon} alt="star_icon" />
                        ))}
                    </div>

                    {/* Review */}
                    <p className="text-gray-500 max-w-90 mt-4 font-light">"{testimonial.review}"</p> {/* ✅ fixed */}
                </div>
            ))}
        </div>
    </div>
  )
}

export default Testimonial
