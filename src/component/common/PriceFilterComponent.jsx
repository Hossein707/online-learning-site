import { sortedByLowerPrice, sortedByPrice } from "../utils/sort";

const PriceFilterComponent = ({ items, setCanFilter, setFilteredItem }) => {

    const sortedByHigherPriceFunc = () => {
        setCanFilter(true);
        setFilteredItem(sortedByPrice(items));


    }
    const sortedByLowerPriceFunc = () => {
        setCanFilter(true);
        setFilteredItem(sortedByLowerPrice(items));

    }
    return (
        <div className="flex justify-center my-1">
            <button className="border border-gray-700 mx-1 p-1 rounded-full hover:bg-gray-700 hover:text-white dark:bg-dark-bg4 dark:hover:bg-gray-700" onClick={sortedByHigherPriceFunc}><i className="fa-solid fa-arrow-trend-up ml-2"></i>بیشترین قیمت</button>
            <button className="border border-gray-700 mx-1 p-1 rounded-full hover:bg-gray-700 hover:text-white dark:bg-dark-bg4 dark:hover:bg-gray-700" onClick={sortedByLowerPriceFunc}><i className="fa-solid fa-arrow-trend-down ml-2"></i>کمترین قیمت</button>
        </div>
    );
}

export default PriceFilterComponent;