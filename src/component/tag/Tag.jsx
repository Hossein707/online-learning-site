import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router";
import { fetchCourses } from "../../reducers/CourseSlice";
import { sortedByLatest, sortedByNewest } from "../utils/sort";
import { paginate } from "../utils/paginate";
import SearchComponent from "../common/SearchComponent";
import PriceFilterComponent from "../common/PriceFilterComponent";
import CreationTimeFilterComponent from "../common/CreationTimeFilterComponent";
import Courses from "../course/Courses";
import Pagination from "../common/Pagination";


const Tag = () => {
    const location = useLocation();
    var appId = decodeURIComponent(location.pathname.split('/')[2])


    const [perPage] = useState(4);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredCourse, setFilteredCourse] = useState([]);
    const [canFilter, setCanFilter] = useState(false);

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    const tagCourses = useSelector(state => state.courses.courses.filter(course => course.tagList.find(t => t === appId)))
    console.log(tagCourses)
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchCourses())
    }, [dispatch])

    const newtagcourse = sortedByNewest(tagCourses);
    const archiveTagCourses = paginate(newtagcourse, currentPage, perPage);

    const filter = sortedByLatest(filteredCourse);
    const archiveFilter = paginate(filter, currentPage, perPage);

    return (

        <>
            <title>{appId}</title>

            <div className="px-2 sm:px-6 lg:px-8 lg:mb-12">

                <div className="mb-8 mt-4 lg:w-3/4 lg:mx-auto border-2 border-gray-700 rounded-xl py-3">

                    <SearchComponent myItems={tagCourses} setCanFilter={setCanFilter} setFilteredItems={setFilteredCourse} query={query} setQuery={setQuery} />
                    <PriceFilterComponent items={tagCourses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCourse} />
                    <CreationTimeFilterComponent items={tagCourses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCourse} />

                </div>



                <div className="flex justify-between items-center mb-3 sm:mb-5 text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-1 sm:pb-3 dark:text-dark-text">
                    <h2>دوره ها ی مرتبط با {appId}</h2>
                    <span className="bg-primary p-[1px] px-2 pt-1 leading-4 rounded-full text-white">{tagCourses?.length}</span>
                </div>

                <div className="flex justify-center sm:justify-start flex-wrap gap-1 lg:gap-8">
                    {(query.text === "" && canFilter === false) ?
                        tagCourses ? <Courses courses={archiveTagCourses} />
                            : <div>پستی با این تگ موجود نمی باشد</div>
                        : tagCourses ? <Courses courses={archiveFilter} />
                            : <div>پستی با این تگ موجود نمی باشد</div>}
                </div>
            </div>

            {(query.text === "" && canFilter === false)
                ? <Pagination totalCourse={tagCourses.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}
        </>
    );
}

export default Tag;