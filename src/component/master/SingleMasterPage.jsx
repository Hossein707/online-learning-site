import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { fetchMasters } from "../../reducers/MasterSlice";
import { fetchCourses } from "../../reducers/CourseSlice";
import defaultImg from "../../image/default-master-img.png"
import SearchComponent from "../common/SearchComponent";
import PriceFilterComponent from "../common/PriceFilterComponent";
import CreationTimeFilterComponent from "../common/CreationTimeFilterComponent";
import { sortedByLatest, sortedByNewest } from "../utils/sort";
import { paginate } from "../utils/paginate";
import Courses from "../course/Courses";
import Pagination from "../common/Pagination";

const SingleMasterPage = () => {

    const [perPage] = useState(4);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredCourses, setFilteredCourses] = useState([]);
    const [canFilter, setCanFilter] = useState(false);

    const { masterId } = useParams();
    const master = useSelector(state => state.masters.masters.find(master => master._id === masterId))
    const masterCourses = useSelector(state => state.courses.courses.filter(course => course.masterId === masterId))

    const dispatch = useDispatch();

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    useEffect(() => {
        dispatch(fetchMasters())
        dispatch(fetchCourses());
    }, [dispatch]);

    const newcourse = sortedByNewest(masterCourses);
    const archiveCourses = paginate(newcourse, currentPage, perPage);

    const filter = sortedByLatest(filteredCourses);
    const archiveFilter = paginate(filter, currentPage, perPage);


    return (
        <>
            <div className="px-2 sm:px-6 lg:px-8 mb-6 lg:mb-12">
                <div className="flex justify-center items-center gap-4 my-4 border-2 border-gray-700 py-4">
                    <div>
                        {master?.image
                            ? <img className="rounded-full size-24 lg:size-32" src={`http://localhost:4000/images/master/${master.image}`} alt="" />
                            : <img className="rounded-full size-24 lg:size-32" src={defaultImg} alt="" />
                        }
                    </div>
                    <div>
                        <h2 className="text-base sm:text-lg lg:text-xl mb-2 dark:text-dark-text">{master?.fullname}</h2>
                        <a className="text-sm sm:text-base lg:text-lg dark:text-dark-text" href={`mailto:${master?.email}`}>{master?.email}</a>
                        <p className="text-sm sm:text-base lg:text-lg dark:text-dark-text">{master?.phoneNumber}</p>
                    </div>
                </div>

                <div className="mb-8 mt-4 lg:w-3/4 lg:mx-auto border-2 border-gray-700 rounded-xl py-3">
                    <SearchComponent myItems={masterCourses} query={query} setQuery={setQuery} setCanFilter={setCanFilter} setFilteredItems={setFilteredCourses} />
                    <PriceFilterComponent items={masterCourses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCourses} />
                    <CreationTimeFilterComponent items={masterCourses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCourses} />
                </div>

                <div className="flex justify-between items-center mb-3 sm:mb-5 text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-1 sm:pb-3 dark:text-dark-text">
                    <h2>دوره های استاد {master?.fullname}</h2>
                    <span className="bg-primary p-[1px] px-2 pt-1 leading-4 rounded-full text-white">{masterCourses?.length}</span>
                </div>

                <div className="flex justify-center sm:justify-start flex-wrap gap-1 lg:gap-8">
                    {(query.text === "" && canFilter === false) ? <Courses courses={archiveCourses} /> : <Courses courses={archiveFilter} />}
                </div>
            </div>

            {(query.text === "" && canFilter === false)
                ? <Pagination totalCourse={masterCourses.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}


        </>
    );
}

export default SingleMasterPage;