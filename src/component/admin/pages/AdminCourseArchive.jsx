import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { paginate } from "../../utils/paginate";
import { sortedByLatest, sortedByLowerPrice, sortedByNewest, sortedByPrice } from "../../utils/sort";
import Pagination from './../../common/Pagination';
import { fetchCourses } from "../../../reducers/CourseSlice";
import { Link } from "react-router";
import SimpleSearchComponent from "../../common/SimpleSearchComponent";
import CourseLooper from "../tables/CourseLooper";


const AdminCourseArchive = () => {

    const dispatch = useDispatch();
    const courses = useSelector(state => state.courses.courses);

    const [perPage] = useState(4);
    const [currentPage, setCurrentPage] = useState(1);
    const [canFilter, setCanFilter] = useState(false);

    const [query, setQuery] = useState({ text: "" });

    const [filteredCourse, setFilteredCourse] = useState([]);


    useEffect(() => {
        dispatch(fetchCourses());
    }, [dispatch]);

    const courseSearch = (event) => {
        setQuery({ ...query, text: event.target.value });
        let searchCoursees = [];

        if (event.target.value !== "") {
            searchCoursees = courses.filter(course => {

                return course.title.toLowerCase().includes(event.target.value.toLowerCase());
            })

            setFilteredCourse(searchCoursees);
        } else {
            setCanFilter(false)
            searchCoursees = [];
            setFilteredCourse([])
        }

    }

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    const newcourse = sortedByNewest(courses);
    const archiveCourses = paginate(newcourse, currentPage, perPage);

    const filter = sortedByNewest(filteredCourse);
    const archiveFilter = paginate(filter, currentPage, perPage);

    const sortByDefault = () => {
        setCanFilter(true);
        setFilteredCourse(courses);
    }

    const sortedByCoursePrice = () => {
        setCanFilter(true);
        setFilteredCourse(sortedByPrice(courses));

    }
    const sortedByLowerCoursePrice = () => {
        setCanFilter(true);
        setFilteredCourse(sortedByLowerPrice(courses));

    }


    return (
        <>
            <title>ادمین | دوره ها</title>

            <SimpleSearchComponent query={query} SearchFunc={courseSearch} />

            <div className="overflow-x-scroll mt-6 px-2">
                <div className="bg-primary w-fit mb-1 mt-2 p-2 rounded-md text-sm text-white hover:scale-105">
                    <Link to={"/admin/create-course"}><i className="fa fa-plus ml-2 border-[1px] p-1 rounded-md"></i>ساخت دوره ی جدید</Link>
                </div>
                <table className="border-collapse w-full text-sm dark:bg-dark-bg2">
                    <thead>
                        <tr>
                            <th className="min-w-80" scope="col">عنوان دوره</th>
                            <th className="min-w-24" scope="col">تصویر دوره</th>
                            <th className="min-w-36" scope="col">قیمت دوره (تومان)
                                <div className="flex mt-1 gap-2 justify-center">
                                    <button onClick={sortedByCoursePrice}><i className="p-1 rounded-full bg-white text-primary fa fa-arrow-up"></i></button>
                                    <button onClick={sortedByLowerCoursePrice}><i className="p-1 rounded-full bg-white text-primary fa fa-arrow-down"></i></button>
                                    <button className="p-1 rounded-full bg-white text-primary" onClick={sortByDefault}>پیشفرض</button>
                                </div>

                            </th>
                            <th className="min-w-20" scope="col">آپلود ویدئو</th>
                            <th scope="col">ویرایش</th>
                            <th scope="col">حذف</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(query.text === "" && canFilter === false) ? <CourseLooper courses={archiveCourses} /> : <CourseLooper courses={archiveFilter} />}
                    </tbody>
                </table>
            </div>

            {(query.text === "" && canFilter === false) ? <Pagination totalCourse={courses.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}

        </>
    );
}

export default AdminCourseArchive;