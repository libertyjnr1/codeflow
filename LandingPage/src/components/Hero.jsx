import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Sparkles } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Play } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { codeExamples, floatingCards } from "./data/CodeExamples";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";



function Hero() {
    const [mousePositon, setMousePosition] = useState({ x: 0, y: 0 });
    const [activeTab, setActiveTab] = useState("App.jsx");

    useEffect(() => {
        function handleMouseMove(e) {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }

        window.addEventListener("mousemove", handleMouseMove)

        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const currentFloatingCard = floatingCards[activeTab];

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-16 lg:px-8 overflow-hidden">
            <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(600px circle at ${mousePositon.x}px ${mousePositon.y}px, rgba(59,130,246,0.15), transparent 40% )` }} />

            <div className="absolute top-20 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animation-pulse" />

            <div className="absolute bottom-1 right-20 sm:right-1 w-64 sm:w-96 h-64 sm:h-96 bg-blue-500/10 rounded-full blur-3xl animation-pulse delay-1000" />

            <div className="max-w-7xl margin-x-auto text-center relative w-full">
                <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 text-center lg:text-left gap-6 sm:gap-8 lg:gap-12 items-center relative">

                    <div>
                        <div className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 border border-blue-500/20 rounded-full mb-4 sm:mb-6 animate-in slide-in-from-bottom bg-blue-500/10 duration-700">
                            <Sparkles className="w-4 h-4 text-blue-400 " />
                            <span className="text-xs sm:text-sm text-blue-300">Introducing CodeFlow AI</span>
                        </div>

                        <h1 className="text-5xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 animate-in slide-in-from-bottom duration-700 delay-100 leading-tight">

                            <span className="bg-gradient-to-b from white via-blue-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">Code First</span>

                            <span className="bg-gradient-to-b from blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent block mb-1 sm:mb-2">Build Better</span>

                            <span className="bg-gradient-to-b from white-400 via-cyan-100 to-cyan-100 bg-clip-text text-transparent block mb-1 sm:mb-2">with CodeFlow AI</span>

                        </h1>

                        <p className="text-md sm:text-base lg:text-lg text-gray-400 max-w-2xl mx-auto lg:mx-0 mb-6 sm:mb-8 animate-in slide-in-from-bottom duration-700 delay-200 leading-relaxed">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae, sapiente laborum expedita earum consequuntur labore tenetur. Illo dolor voluptatum obcaecati. Explicabo corrupti asperiores ipsam !
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8 sm:mb-12 animation-in slide-in-from-bottom duration-700 delay-300">
                            <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-b from-blue-600 to-blue-400 rounded-lg font-semi-bold text-sm sm:text-base transition-all duration-300 hover:scale-102 flex items-center justify-center space-x-2 cursor-pointer" >
                                <span>Start Coding Free</span>
                                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-l transition-transform duration-300  " />
                            </button>

                            <button className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/5 backdrop-blur-sm border border-whirte/10 rounded-lg font-semi-bold text-sm sm:text-base transition-all duration-300 hover:bg-white/10 flex items-center justify-center space-x-2 cursor-pointer"  >
                                <div className="p-2 bg-white/10 rounded-full group-hover:bg-white/20 duration-300 transtion-colors">
                                    <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white " />
                                </div>
                                <span>Watch Demo</span>
                            </button>
                        </div>
                    </div>

                    <div className="relative order-2 width-full">
                        <div className="relative bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-xl p-3 sm:p-4 shadow-2xl border border-white/10">
                            <div className="bg-gradient-to-br from-gray-900/20 to gray-800/2 backdrop-sm rounded-lg overflow-hidden h-[280px] sm:h-[350px] lg:h-[450px] border-white/5">
                                {/* IDE HEADER */}
                                <div className="flex items-center justify-between px-3 sm:py-3 bg-white/5 backdrop-blur-sm border-b border-white/10" >
                                    <div className="flex items-center sm:space-x-2">
                                        <div className="flex items-center space-x-1 sm:space-x-2">
                                            <div className="h-2 w-2 sm:w-3 sm:h-3 rounded-full bg-red-500" />
                                            <div className="h-2 w-2 sm:w-3 sm:h-3 rounded-full bg-yellow-500" />
                                            <div className="h-2 w-2 sm:w-3 sm:h-3 rounded-full bg-green-500" />
                                        </div>
                                        <span className="text-xs text-gray-300">CodeFlow <span className="text-blue-500">AI</span></span>
                                    </div>
                                    <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400 hover:text-white" />
                                </div>
                                <div className="p-3 sm:p-4 relative h-full" >
                                    {/* File Tab */}
                                    <div className="flex space-x-1 sm:space-x-2 mb-3 sm:mb-4 overflow-x-auto">
                                        <button onClick={() => setActiveTab("App.jsx")}
                                            className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${activeTab === "App.jsx"
                                                ? "bg-blue-500/30 text-white border-blue-400/20"
                                                : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"}  transition-all duration-300 whitespace-nowrap`}
                                        >
                                            App.jsx
                                        </button>

                                        <button button onClick={() => setActiveTab("Hero.jsx")}
                                            className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${activeTab === "Hero.jsx"
                                                ? "bg-blue-500/30 text-white border-blue-400/20"
                                                : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"}  transition-all duration-300 whitespace-nowrap`}
                                        >
                                            Hero.jsx
                                        </button>

                                        <button button onClick={() => setActiveTab("Navbar.jsx")}
                                            className={`px-3 py-2 backdrop-blur-sm text-xs sm:text-sm rounded-t-lg border ${activeTab === "Navbar.jsx"
                                                ? "bg-blue-500/30 text-white border-blue-400/20"
                                                : "bg-white/5 text-gray-300 border-white/10 hover:bg-white/10"}  transition-all duration-300 whitespace-nowrap`}
                                        >
                                            Navbar.jsx
                                        </button>
                                    </div>

                                    {/* Code-content */}
                                    <div className="relative oveflow-hidden flex-grow">
                                        <SyntaxHighlighter language="javascript" style={nightOwl} customStyle={{
                                            margin: 0,
                                            borderRadius: "8px",
                                            fontSize: "11px",
                                            lineHeight: "1.4",
                                            height: "100%",
                                            border: "solid 1px #3c3c3c",
                                        }}>
                                            {codeExamples[activeTab]}
                                        </SyntaxHighlighter>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Card */}
                            <div className={`hidden lg:block absolute bottom-4 right-4 transform translate-x-8 translate-y-8 w-72 ${currentFloatingCard.bgColor} backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl`}>

                                <div className="flex items-center space-x-2 mb-2">
                                    <div
                                        className={`w-6 h-6 ${currentFloatingCard.iconColor} flex items-center justify-center text-sm font-bold`}
                                    >
                                        {currentFloatingCard.icon}
                                    </div>

                                    <span className={`text-sm font-medium ${currentFloatingCard.textColor}`}>
                                        {currentFloatingCard.title}
                                    </span>
                                </div>

                                <div className="text-sm text-left">
                                    {currentFloatingCard.content}
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Hero;