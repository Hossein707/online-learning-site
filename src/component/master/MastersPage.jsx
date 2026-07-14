import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMasters } from "../../reducers/MasterSlice";
import { paginate } from "../utils/paginate";
import SearchComponent from "../common/SearchComponent";
import Masters from "./Masters";
import Pagination from "../common/Pagination";

const MastersPage = () => {
    const [perPage] = useState(6);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredMasters, setFilteredMasters] = useState([]);
    const [canFilter, setCanFilter] = useState(false);

    const dispatch = useDispatch();
    const masters = useSelector(state => state.masters.masters);
    const totalMaster = useSelector(state => state.masters.totalMaster);

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    useEffect(() => {
        dispatch(fetchMasters())
    }, [dispatch]);


    const paginatedMasters = paginate(masters, currentPage, perPage);
    const archiveFilter = paginate(filteredMasters, currentPage, perPage);



    return (
        <>
            <title>خودآموز | اساتید</title>

            <div className="px-2 sm:px-6 lg:px-8 mb-6 lg:mb-12">
                <div className="mb-8 mt-4 lg:w-3/4 lg:mx-auto border-2 border-gray-700 rounded-xl py-3">
                    <SearchComponent myItems={masters} query={query} setQuery={setQuery} setCanFilter={setCanFilter} setFilteredItems={setFilteredMasters} />
                </div>

                <div className="flex justify-between items-center mb-3 sm:mb-5 text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-1 sm:pb-3 dark:text-dark-text">
                    <h2>تمامی اساتید</h2>
                    <span className="bg-primary p-[1px] px-2 pt-1 leading-4 rounded-full text-white">{totalMaster}</span>
                </div>

                {(query.text === "" && canFilter === false) ? <Masters masters={paginatedMasters} /> : <Masters masters={archiveFilter} />}
            </div>

            {(query.text === "" && canFilter === false)
                ? <Pagination totalCourse={masters.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filteredMasters.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}

        </>
    )
}

export default MastersPage