import { useState } from "react";


const SearchComponent = ({ myItems, query, setQuery, setFilteredItems, setCanFilter }) => {



    const searchFunc = (event) => {
        setQuery({ ...query, text: event.target.value });
        let searchCoursees = [];

        if (event.target.value !== "") {
            searchCoursees = myItems.filter(item => {

                return item.title.toLowerCase().includes(event.target.value.toLowerCase());
            })

            setFilteredItems(searchCoursees);
        } else {
            setCanFilter(false)
            searchCoursees = [];
            setFilteredItems([])

        }

    }

    return (
        // <div className="filter-box">
        //     <div className="search" id="search">
        //         <input type="text" placeholder="عنوان مورد نظر..." id="search-input" value={query.text} onChange={searchFunc} />
        //         <i className="fa">&#xf002;</i>
        //     </div>
        // </div>

        <div className="relative mx-auto lg:w-1/2 w-4/5">
            <input className="px-3 py-2 text-sm border-2 w-full rounded-lg mx-auto focus-visible:outline-primary dark:bg-dark-bg3 dark:text-dark-text dark:outline-none" placeholder="دنبال یادگیری چه چیزی هستی؟" value={query.text} onChange={searchFunc} />
            <i className="fa-solid fa-search absolute text-light-dark text-lg left-2 top-1/2 -translate-y-1/2 hover:cursor-pointer dark:text-dark-text"></i>
        </div>
    );
}

export default SearchComponent;