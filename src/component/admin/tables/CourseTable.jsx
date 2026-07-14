import { Link } from "react-router-dom";
import CourseLooper from "./CourseLooper";

const CourseTable = ({ courses }) => {


    return (
            <div className="overflow-x-scroll px-2">
                <div className="flex text-sm items-center justify-between my-0 mx-1 py-2 px-2">
                    <h2 className="dark:text-white">جدول آموزش ها</h2>
                    <Link className="text-white py-1 px-1 rounded bg-primary transition-all hover:scale-110" to={"/admin/courses"}>تمامی آموزش ها</Link>
                </div>
                <table className="border-collapse w-full text-sm dark:bg-dark-bg2">
                    <thead>
                        <tr>
                            <th className="min-w-80" scope="col">عنوان دوره</th>
                            <th className="min-w-24" scope="col">تصویر دوره</th>
                            <th className="min-w-36" scope="col">قیمت دوره (تومان)</th>
                            <th className="min-w-20" scope="col">آپلود ویدئو</th>
                            <th scope="col">ویرایش</th>
                            <th scope="col">حذف</th>
                        </tr>
                    </thead>
                    <tbody>
                        <CourseLooper courses={courses}/>
                    </tbody>
                </table>
            </div>
    );
}

export default CourseTable;