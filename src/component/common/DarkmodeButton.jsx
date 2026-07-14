import { useEffect } from "react";

function DarkmodeButton() {

    const themeToggler = () => {
        const themeToggler = document.querySelector("#theme");
        const rootElement = document.body;

        themeToggler.querySelector('i:nth-child(1)').classList.toggle('active');
        themeToggler.querySelector('i:nth-child(2)').classList.toggle('active');

        if (localStorage.getItem("theme") == "light") {
            localStorage.setItem("theme", "dark")
            rootElement.classList.add("dark");
        } else {
            localStorage.setItem("theme", "light")
            rootElement.classList.remove("dark")
        }
    }

    const setTheme = () => {
        const themeToggler = document.querySelector("#theme")
        if (localStorage.getItem("theme") == "light") {
            themeToggler.querySelector('i:nth-child(1)').classList.remove('active');
            themeToggler.querySelector('i:nth-child(2)').classList.add('active');
            document.body.classList.remove("dark")
        } else if (localStorage.getItem("theme") == "dark") {
            themeToggler.querySelector('i:nth-child(1)').classList.add('active');
            themeToggler.querySelector('i:nth-child(2)').classList.remove('active');
            document.body.classList.add("dark")
        } else {
            localStorage.setItem("theme", "light")
        }
    }

    useEffect(() => {
        setTheme();
    }, []);


    return (
        <div id="theme" onClick={themeToggler} className="bg-light-white flex basis-1/2 justify-between items-center w-[74px] cursor-pointer rounded-full  p-[2px] lg:p-[3px] border-2 border-primary mx-1 lg:mx-2 transition-all dark:bg-light-black dark:border-gray-300" >
            <i className="fa-solid fa-moon text-sm lg:text-base rounded-full px-[6px]"></i>
            <i className="active fa-solid fa-sun text-sm lg:text-base px-1"></i>
        </div>
    );
}

export default DarkmodeButton;