// import { useDispatch, useSelector } from "react-redux";
// import { useParams } from "react-router-dom";
// import Courses from "../Course/Courses";
// import { fetchCourses } from "../../reducers/CourseSlice";
// import { useEffect, useState } from "react";
// import { fetchCategories } from "../../reducers/CategorieSlice";
// import { Helmet } from "react-helmet-async";
// import { sortedByLatest, sortedByNewest } from "../Utils/sort";
// import { paginate } from "../Utils/paginate";
// import SearchComponent from "../Common/SearchComponent";
// import PriceFilterComponent from "../Common/PriceFilterComponent";
// import CreationTimeFilterComponent from "../Common/CreationTimeFilterComponent";
// import Pagination from "../Common/Pagination";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { fetchCategories } from "../../reducers/CategorieSlice";
import { fetchCourses } from "../../reducers/CourseSlice";
import { sortedByLatest, sortedByNewest } from "../utils/sort";
import { paginate } from "../utils/paginate";
import SearchComponent from "../common/SearchComponent";
import PriceFilterComponent from "../common/PriceFilterComponent";
import CreationTimeFilterComponent from "../common/CreationTimeFilterComponent";
import Courses from "../course/Courses";
import Pagination from "../common/Pagination";



const SingleCategoriePage = () => {

    const [perPage] = useState(4);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredCategorie, setFilteredCategorie] = useState([]);
    const [canFilter, setCanFilter] = useState(false);

    const { categorieId } = useParams();
    const courses = useSelector(state => state.courses.courses.filter(course => course.categorie === categorieId));
    const categorie = useSelector(state => state.categories.categories.find(categorie => categorie._id === categorieId))

    const dispatch = useDispatch();

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    useEffect(() => {
        dispatch(fetchCategories())
        dispatch(fetchCourses());

    }, []);


    const newcourse = sortedByNewest(courses);
    const archiveCourses = paginate(newcourse, currentPage, perPage);

    const filter = sortedByLatest(filteredCategorie);
    const archiveFilter = paginate(filter, currentPage, perPage);


    return (


        <>
            <title>خودآموز | دوره های مرتبط با دسته بندی</title>

            <div className="px-2 sm:px-6 lg:px-8 lg:mb-12">

                <div className="mb-8 mt-4 lg:w-3/4 lg:mx-auto border-2 border-gray-700 rounded-xl py-3">
                    <SearchComponent myItems={courses} query={query} setQuery={setQuery} setCanFilter={setCanFilter} setFilteredItems={setFilteredCategorie} />
                    <PriceFilterComponent items={courses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCategorie} />
                    <CreationTimeFilterComponent items={courses} setCanFilter={setCanFilter} setFilteredItem={setFilteredCategorie} />
                </div>

                <div className="flex justify-between items-center mb-3 sm:mb-5 text-base lg:text-lg font-extrabold border-b-2 border-light-black pb-1 sm:pb-3 dark:text-dark-text">
                    <h2>دوره های مرتبط با دسته بندی {categorie?.title}</h2>
                    <span className="bg-primary p-[1px] px-2 pt-1 leading-4 rounded-full text-white">{courses?.length}</span>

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

export default SingleCategoriePage;