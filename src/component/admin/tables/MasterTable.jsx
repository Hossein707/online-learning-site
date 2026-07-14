import { Link } from "react-router";
import MasterLooper from "./MasterLooper";


const MasterTable = ({ masters }) => {
    return (
        <div className="overflow-x-scroll px-2 mt-4">
            <div className="flex text-sm items-center justify-between my-0 mx-1 py-2 px-2">
                <h2 className="dark:text-white">جدول اساتید</h2>
                <Link className="text-white py-1 px-1 rounded bg-primary transition-all hover:scale-110" to={"/admin/masters"}>تمامی اساتید</Link>
            </div>
            <table className="border-collapse w-full text-sm dark:bg-dark-bg2">
                <thead>
                    <tr>
                        <th className="min-w-36" scope="col">نام استاد</th>
                        <th className="min-w-24" scope="col">تصویر</th>
                        <th scope="col">ایمیل</th>
                        <th scope="col">شماره موبایل</th>
                        <th scope="col">ویرایش</th>
                        <th scope="col">حذف</th>
                    </tr>
                </thead>
                <tbody>
                    <MasterLooper masters={masters} />
                </tbody>
            </table>
        </div>
    );
}

export default MasterTable;