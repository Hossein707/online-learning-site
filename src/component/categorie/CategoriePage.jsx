import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../reducers/CategorieSlice";
import { useEffect, useState } from "react";
import { sortedByLatest, sortedByNewest } from "../utils/sort";
import { paginate } from "../utils/paginate";
import SearchComponent from "../common/SearchComponent";
import CreationTimeFilterComponent from "../common/CreationTimeFilterComponent";
import Categories from "./Categories";
import Pagination from "../common/Pagination";

const CategoriePage = () => {
    const [perPage] = useState(8);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredCategorie, setFilteredCategorie] = useState([]);
    const [canFilter, setCanFilter] = useState(false);

    const dispatch = useDispatch();
    const categories = useSelector(state => state.categories.categories);
    const totalCategorie = useSelector(state => state.categories.totalCategorie);

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    useEffect(() => {

        dispatch(fetchCategories())
    }, [dispatch]);


    const newCategories = sortedByNewest(categories);
    const newestCategories = paginate(newCategories, currentPage, perPage);

    const filter = sortedByLatest(filteredCategorie);
    const archiveFilter = paginate(filter, currentPage, perPage);


    return (
        <>
            <title>خودآموز | دسته بندی ها</title>

            <div className="px-2 sm:px-6 lg:px-8 lg:mb-12">
                <div className="mb-8 mt-4 lg:w-3/4 lg:mx-auto border-2 border-gray-700 rounded-xl py-3">
                    <SearchComponent myItems={categories} query={query} setQuery={setQuery} setCanFilter={setCanFilter} setFilteredItems={setFilteredCategorie} />
                    <CreationTimeFilterComponent items={categories} setCanFilter={setCanFilter} setFilteredItem={setFilteredCategorie} />
                </div>

                <div className="flex justify-between items-center mb-3 sm:mb-5 text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-1 sm:pb-3 dark:text-dark-text">
                    <h2>تمامی دسته بندی ها</h2>
                    <span className="bg-primary p-[1px] px-2 pt-1 leading-4 rounded-full text-white">{totalCategorie}</span>
                </div>

                {(query.text === "" && canFilter === false) ? <Categories categories={newestCategories} /> : <Categories categories={archiveFilter} />}
            </div>

            {(query.text === "" && canFilter === false)
                ? <Pagination totalCourse={categories.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}

        </>
    )
}

export default CategoriePage;