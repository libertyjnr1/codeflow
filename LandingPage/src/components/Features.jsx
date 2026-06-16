import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { codeExamples, floatingCards } from "./data/CodeExamples";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/hljs";


const features = [
    {
        title: "Smart Bug Detection",
        description:
            "Identify bugs and potential issues before deployment with real-time AI-powered code analysis.",
        codeSnippet: `function handleSubmit() {
        //AI Suggests next line
        // const data = await fetch("/api/submit")
         Auto Completed by AI
        // }`,
        imagePosition: "left",
    },

    {
        title: "AI Code Completion",
        description: "Intelligent code sugesstion powered by advanced AI thta learns from you",
        codeSnippet: `function handleSubmit() {
        //AI Suggests next line
        // const data = await fetch("/api/submit")
         Auto Completed by AI
        // }`,
        imagePosition: "left",
    },

    {
        title: "AI Documentation",
        description:
            "Generate clear documentation and comments instantly, keeping your projects easy to maintain.",
        codeSnippet: `function handleSubmit() {
        //AI Suggests next line
        // const data = await fetch("/api/submit")
         Auto Completed by AI
        // }`,
        imagePosition: "left",
    },
]

function Features() {
    return (
        <section id="features" className="py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12 sm:mb-16 lg:mb-20">
                    <h2 className="text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                        <span className="bg-gradient-to-b from-white to gray-300 bg-clip-text text-transparent ">Your Complete Development</span>
                        <br />
                        <span className="bg-gradient-to-b from-blue-400 to cyan-400 bg-clip-text text-transparent ">Workflow</span>
                    </h2>
                </div>
                <div className="space-y-16 sm:space-y-20 lg:space-y-32">
                    {features.map((feature, key) => (
                        <div
                            key={key}
                            className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${key % 2 !== 0 ? "lg:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Text Section */}
                            <div className="flex-1 w-full">
                                <div className="max-w-lg mx-auto lg:mx-0 text-center lg:text-left">
                                    <h3 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6 text-white">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-300 text-lg leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>

                            {/* Code Section */}
                            <div className="flex-1 w-full">
                                <div className="relative group">
                                    <div className="relative bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-4 overflow-hidden transition-all duration-300 group-hover:border-blue-600/50 shadow-2xl">

                                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl sm:rounded-2xl transition-all duration-500" />

                                        {/* IDE Interface */}
                                        <div className="relative z-10 bg-gray-950 rounded-lg p-3 sm:p-4 font-mono text-xs sm:text-sm">
                                            <div className="flex items-center mb-4">
                                                <div className="flex items-center space-x-2">
                                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                                </div>

                                                <span className="text-gray-400 ml-4 text-sm">
                                                    {feature.title}
                                                </span>
                                            </div>

                                            <SyntaxHighlighter
                                                language="javascript"
                                                style={nightOwl}
                                                customStyle={{
                                                    margin: 0,
                                                    background: "transparent",
                                                    borderRadius: "8px",
                                                    fontSize: "0.75rem",
                                                    lineHeight: "1.4",
                                                }}
                                                wrapLines={true}
                                            >
                                                {feature.codeSnippet}
                                            </SyntaxHighlighter>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div >
        </section >
    )
}

export default Features;