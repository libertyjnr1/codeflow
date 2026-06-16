import profileImage from "../assets/lib.jpg";

const TestimonialData = [
    {
        name: "Sarah Johnson",
        role: "Product Designer",
        image: profileImage,
        content:
            "This platform has completely transformed the way our team collaborates. The interface is intuitive, fast, and incredibly easy to use.",
    },

    {
        name: "Michael Chen",
        role: "Frontend Developer",
        image: profileImage,
        content:
            "I've tried several tools before, but none come close to the productivity boost I've experienced here. It's become an essential part of my workflow.",
    },

    {
        name: "Emily Rodriguez",
        role: "Startup Founder",
        image: profileImage,
        content:
            "The results exceeded our expectations. Within weeks, we saw improved efficiency, better communication, and happier customers.",
    },

];

function Testimonials() {
    return (
        <section id="testimonials" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16">
                    <div className="lg:w-1/2 w-full text-center lg:text-left">
                        <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                            What Developer are Saying About Us
                        </h2>
                        <p className="text-gray-400 text-base text-xl sm:text-lg max-width-2xl mx-auto ">Everything you need to build, test and deploy application with AI-Powered Development tools</p>
                    </div>

                    <div className="lg:w-1/2 w-full">
                        <div className="space-y-6  sm-space-y-8">
                            {TestimonialData.map((Testimonials, key) => (
                                <div key={key} className="bg-slate-900/50 p-4 sm:p-6 backdrop-blur-sm border border-slate-800 rounded-xl sm:rounded-2xl">
                                    <div className="flex items-start space-x-3 sm:space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">"

                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <p className="text-white text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">{Testimonials.content}</p>
                                            <div className="flex gap-3" >
                                                <div className="flex items-center space-x-2 sm:space-x-3">
                                                    <img src={Testimonials.image} alt={Testimonials.name} className="rounded-full w-10 h-10 sm:w-12 sm:h-12 object-cover" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-white text-sm sm:text-base">{Testimonials.name}</h4>
                                                    <p className=" text-xs sm:text-sm text-gray-400">{Testimonials.role}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section >
    )
}

export default Testimonials;