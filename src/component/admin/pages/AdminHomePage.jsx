import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import CourseTable from "../tables/CourseTable";
import { fetchCourses } from "../../../reducers/CourseSlice";
import { sortedByNewest } from "../../utils/sort";
import { paginate } from "../../utils/paginate";
import MasterTable from "../tables/MasterTable";
import { fetchMasters } from "../../../reducers/MasterSlice";


const AdminHomePage = () => {

  const dispatch = useDispatch();
  const courses = useSelector(state => state.courses.courses);
  const masters = useSelector(state => state.masters.masters);

  useEffect(() => {
    dispatch(fetchCourses());
    dispatch(fetchMasters());
  }, [dispatch]);


  const newCourses = sortedByNewest(courses);
  const paginatedCourses = paginate(newCourses, 1, 5);

  const newMasters = sortedByNewest(masters);
  const paginatedMasters = paginate(newMasters, 1, 5);

  return (
    <>
      <title>ادمین | صفحه ی اصلی</title>

      <CourseTable courses={paginatedCourses} />
      <MasterTable masters={paginatedMasters} />
    </>
  );
}

export default AdminHomePage;