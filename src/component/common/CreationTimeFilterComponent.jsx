import { sortedByLatest, sortedByNewest } from "../utils/sort";



const CreationTimeFilterComponent = ({ items, setCanFilter, setFilteredItem }) => {
    const sortedByNewestFunc = () => {
        setCanFilter(true);
        setFilteredItem(sortedByNewest(items));

    }
    const sortedByLastFunc = () => {
        setCanFilter(true);
        setFilteredItem(sortedByLatest(items));

    }

    return (
        <div className="flex justify-center my-1">
            <button className="border border-gray-700 mx-1 p-1 rounded-full hover:bg-gray-700 hover:text-white  dark:bg-dark-bg4 dark:hover:bg-gray-700" onClick={sortedByLastFunc}><i className="fa-solid fa-angles-down ml-2"></i>قدیمی ها</button>
            <button className="border border-gray-700 mx-1 p-1 rounded-full hover:bg-gray-700 hover:text-white  dark:bg-dark-bg4 dark:hover:bg-gray-700" onClick={sortedByNewestFunc}><i className="fa-solid fa-angles-up ml-2"></i>تازه ترین ها</button>
        </div>
    );
}

export default CreationTimeFilterComponent;