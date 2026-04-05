import React, { useContext } from 'react'
import myContext from '../../context/data/myContext'

function Testimonial() {
    const context = useContext(myContext);
    const { mode } = context;
    return (
        <div>
            <section className=''>
                <div className=" container mx-auto px-5 py-10">
                    <h1 className=' text-center text-3xl font-bold text-black' style={{ color: mode === 'dark' ? 'white' : '' }}>Thank You for Visit</h1>
                    <h2 className=' text-center text-2xl font-semibold mb-10' style={{ color: mode === 'dark' ? 'white' : '' }}>Hope you <span className=' text-pink-500'>Enjoy</span> Buying</h2>
                    <div className="flex flex-wrap -m-4">
                        

                        
                        
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Testimonial