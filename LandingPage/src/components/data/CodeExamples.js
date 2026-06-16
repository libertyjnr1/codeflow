

export const codeExamples = {
    "App.jsx": `function MyButton() {
  return (
    <button>
      I'm a button
    </button>
  );
}

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
    </div>
  );
}
  
`,

    "Hero.jsx": `import { useState, useEffect } from "react";

function Hero() {
const [mousePosition, setMousePosition] = useState({
x: 0,
y: 0,
});

useEffect(() => {
function handleMouseMove(e) {
setMousePosition({
x: e.clientX,
y: e.clientY,
});
}
window.addEventListener("mousemove", handleMouseMove);

    return() => {
    window.removeEventListener("mousemove", handleMouseMove);
};


}, []);

return ( <section className="px-6 py-20 text-center"> <h1 className="text-5xl font-bold mb-4">
Learning React One Component At A Time </h1>


  <p className="text-gray-400 max-w-2xl mx-auto mb-8">
    This is a practice landing page built with React and Tailwind CSS.
    I'm learning hooks, state management, animations, and responsive design.
  </p>

  <div className="inline-block bg-gray-900 px-4 py-2 rounded-lg">
    Mouse X: {mousePosition.x} | Mouse Y: {mousePosition.y}
  </div>

);
}

export default Hero;

  
`,

    "Navbar.jsx": `import logo from "../assets/react.svg";

function Navbar() {
return (

CodeFlow

  <ul className="hidden md:flex gap-6 text-gray-400">
    <li className="hover:text-white cursor-pointer">Home</li>
    <li className="hover:text-white cursor-pointer">About</li>
    <li className="hover:text-white cursor-pointer">Projects</li>
    <li className="hover:text-white cursor-pointer">Contact</li>
  </ul>
</nav>

);
}
export default Navbar;
  
`,
};

export const floatingCards = {
    "App.jsx": {
        bgColor: "bg-blue-500/20",
        iconColor: "text-blue",
        textColor: "blue-200",
        contentColor: "blue-300",
        icon: "AI",
        title: "Smart Completion",
        content: "AI-Powered code sugesstion in real time",
    },

    "Hero.jsx": {
        bgColor: "bg-purple-500/20",
        iconColor: "text-purple",
        textColor: "purple-200",
        contentColor: "purple-300",
        icon: "🎯",
        title: "Auto Animation",
        content: "Dynamic typing effects generated automatically",
    },

    "Navbar.jsx": {
        bgColor: "bg-emerald-500/20",
        iconColor: "emerald-blue",
        textColor: "emerald-200",
        contentColor: "emerald-300",
        icon: "🔍",
        title: "Smart Search",
        content: "Intelligent Code search across your project",
    },


};
