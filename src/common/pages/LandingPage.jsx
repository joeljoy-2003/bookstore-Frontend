import React, { useEffect, useState } from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { IoIosSearch } from "react-icons/io";
import { Link } from 'react-router-dom';
import { getHomeBookAPI } from '../../services/allAPI'

function LandingPage() {
    const [homeBook, setHomeBook] = useState([])

    const getHomeBooks = async () => {
        const result = await getHomeBookAPI()
        console.log(result);
        setHomeBook(result.data)

    }
    useEffect(() => {
        getHomeBooks()
    }, [])
    return (
        <>
            <Header />
            {/*landing */}
            <div style={{ height: "500px" }} className="flex flex-col justify-center items-center  bg-[url(https://images.unsplash.com/photo-1457369804613-52c61a468e7d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Ym9va3xlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000)] 
            bg-no-repeat bg-cover bg-center text-white">
                <div className='w-full flex flex-col  justify-center items-center' style={{ height: "500px", backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <h1 className='text-5xl font-bold'>Wonderful Gifts</h1>
                    <p>
                        Give your Family & Friends a Book
                    </p>
                    <div className='mt-9 flex'>
                        <input type='text' placeholder='Search Books' className='bg-white p-3 rounded-3xl placeholder-gray-500 w-100' />
                        <IoIosSearch className='text-gray-500 text-2xl mt-3' style={{ marginLeft: "-40px" }} />
                    </div>
                </div>
            </div>
            {/* new arrivals */}
            <section className='md:px-40 p-5 flex flex-col justify-center items-center'>
                <h1 className='font-bold'>NEW  ARRIVALS</h1>
                <h1>Explore our Latest Colections</h1>
                {homeBook.length > 0 ?
                    <div className='md:grid grid-cols-4 w-full mt-5'>

                        {homeBook.map((item) => (
                            <div className='p-3'>
                                <div className='shadow p-3 rounded'>
                                    <img height={"300px"} width={"100%"} src={item.imageURL} alt='no image' />
                                    <div className='text-center mt-3'>
                                        <p className='font-bold text-2xl'> {item.title}</p>
                                        <p className='font-bold text-2xl'>{item.author}</p>
                                        <p className='font-bold '>{item.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                        }

                    </div>
                    :
                    <p>Loading....</p>
                }
                <div className='text-center my-5'>
                    <Link to={"/all-books"}><button className='px-3 py-2 bg-blue-900 text-white hover:border 
                    hover:border-blue-900 hover:text-blue-900 hover:bg-white'>Explore More</button></Link>
                </div>

            </section>

            {/*featured authors*/}
            <div className="bg-white text-gray-900">
                <section className="max-w-6xl mx-auto px-6 py-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
                        <div>
                            <h3 className="text-2xl font-semibold text-center md:text-left mb-3 ">
                                Featured Authors
                            </h3>
                            <h3 className="serif text-2xl md:text-4xl font-bold mb-6 text-center md:text-left">
                                Captivates with every word
                            </h3>

                            <div className="text-gray-700  text-justify leading-relaxed">
                                <p>
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem
                                    recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias.
                                </p>
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt earum possimus accusantium necessitatibus i
                                    d neque soluta quibusdam explicabo laborum? Deserunt vel quia voluptates dicta incidunt illo fuga pariatur sequi error.
                                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nesciunt fuga nostrum illum distinctio eum quidem
                                    recusandae soluta aliquam laboriosam odit quas, nam molestias fugiat culpa rem nulla iste? Modi, molestias.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-center md:justify-end">
                            <img src="https://th-i.thgim.com/public/incoming/eyabj8/article70108339.ece/alternates/FREE_1200/10018_21_9_2025_14_41_3_4_MOHANLAL_04.JPG"
                                alt="Author"
                                className="w-full max-w-[500px] h-auto object-cover shadow-lg rounded-md"
                            />
                        </div>
                    </div>
                </section>
            </div>


            {/*testimonials*/}
            <section className="max-w-6xl mx-auto  text-center">
                <div className="mb-10">
                    <h4 className="text-2xl font-semibold text-center mb-2">
                        Testimonials
                    </h4>
                    <h3 className="serif text-3xl md:text-4xl font-semibold">
                        See What Others Are Saying
                    </h3>
                </div>

                <div className="flex justify-center mb-6">
                    <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-lg">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2WV9IQNxjwlk0kLTXOujLHBirJkTED7gGXg&s" alt="Profile Image"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <h3 className="text-lg font-medium mb-4 ">Ibraham Joseph</h3>

                <div className="max-w-3xl mx-auto text-gray-700 text-justify md:text-center ">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore
                        perspiciatis porro eveniet. Optio necessitatibus provident autem, quam
                        qui, dicta molestiae quis quia deleniti aliquam magnam temporibus mollitia
                        ex repellendus! Dicta. Lorem ipsum dolor sit amet consectetur adipisicing
                        elit. Consequuntur, deserunt optio eum dolorum iure consectetur quia
                        facilis porro modi placeat ea quis explicabo maxime voluptatum unde animi
                        nemo aperiam quos!
                    </p>
                </div>
            </section>




            <Footer />
        </>

    )
}

export default LandingPage
