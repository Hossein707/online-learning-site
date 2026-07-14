import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourses } from "../../reducers/CourseSlice";
import { fetchMasters } from "../../reducers/MasterSlice";
import { sortedByLatest, sortedByNewest } from "../utils/sort";
import { paginate } from "../utils/paginate";
import SearchComponent from "../common/SearchComponent";
import PriceFilterComponent from "../common/PriceFilterComponent";
import CreationTimeFilterComponent from "../common/CreationTimeFilterComponent";
import Pagination from "../common/Pagination";
import Courses from "./Courses";


// import Courses from './Courses';

// import { Helmet } from 'react-helmet-async';




const CourseArchive = () => {

    const [perPage] = useState(8);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredCourse, setFilteredCourse] = useState([]);
    const [canFilter, setCanFilter] = useState(false);


    const courses = useSelector(state => state.courses.courses);
    const totalCourse = useSelector(state => state.courses.totalCourse)

    const dispatch = useDispatch()



    const handlePageChange = page => {
        setCurrentPage(page);
    }

    useEffect(() => {
        dispatch(fetchCourses());
    }, [dispatch]);


    const newcourse = sortedByNewest(courses);
    const archiveCourses = paginate(newcourse, currentPage, perPage);

    const filter = sortedByLatest(filteredCourse);
    const archiveFilter = paginate(filter, currentPage, perPage);


    return (
        <>
            <title>خودآموز | تمامی دوره ها</title>


            <div className="px-2 sm:px-6 lg:px-8 lg:mb-12">

                <div className="mb-8 mt-4 lg:w-3/4 lg:mx-auto border-2 border-gray-700 rounded-xl py-3">
                    <SearchComponent myItems={courses} setCanFilter={setCanFilter} setFilteredItems={setFilteredCourse} query={query} setQuery={setQuery} />
                    <PriceFilterComponent items={courses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCourse} />
                    <CreationTimeFilterComponent items={courses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCourse} />
                </div>

                <div className="flex justify-between items-center mb-3 sm:mb-5 text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-1 sm:pb-3 dark:text-dark-text">
                    <h2>تمامی دوره ها</h2>
                    <span className="bg-primary p-[1px] px-2 pt-1 leading-4 rounded-full text-white">{totalCourse}</span>
                </div>

                <div className="flex justify-center sm:justify-start flex-wrap gap-1 lg:gap-8">
                    {(query.text === "" && canFilter === false) ? <Courses courses={archiveCourses} /> : <Courses courses={archiveFilter} />}
                </div>
            </div>

            {(query.text === "" && canFilter === false)
                ? <Pagination totalCourse={courses.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}

        </>
    );
}

export default CourseArchive;