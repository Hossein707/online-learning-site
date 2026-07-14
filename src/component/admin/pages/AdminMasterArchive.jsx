import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchMasters } from "../../../reducers/MasterSlice";
import { paginate } from "../../utils/paginate";
import { sortedByNewest } from "../../utils/sort";
import SimpleSearchComponent from "../../common/SimpleSearchComponent";
import Pagination from "../../common/Pagination";
import MasterLooper from "../tables/MasterLooper";
import { Link } from "react-router";



const AdminMasterArchive = () => {

    const dispatch = useDispatch();
    const masters = useSelector(state => state.masters.masters);

    const [perPage] = useState(4);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });

    const [filteredMaster, setFilteredMaster] = useState([]);


    useEffect(() => {
        dispatch(fetchMasters());
    }, [dispatch]);


    const masterSearch = (event) => {
        setQuery({ ...query, text: event.target.value });
        let searchMasters = [];

        if (event.target.value !== "") {
            searchMasters = masters.filter(master => {

                return master.fullname.toLowerCase().includes(event.target.value.toLowerCase());
            })

            setFilteredMaster(searchMasters);
        } else {
            searchMasters = [];
            setFilteredMaster([])
        }

    }

    const handlePageChange = page => {
        setCurrentPage(page);
    }

    const newmasters = sortedByNewest(masters);
    const archiveMasters = paginate(newmasters, currentPage, perPage);

    const filter = sortedByNewest(filteredMaster);
    const archiveFilter = paginate(filter, currentPage, perPage);


    return (
        <>
            <title>ادمین | اساتید</title>

            <SimpleSearchComponent query={query} SearchFunc={masterSearch} />

            <div className="overflow-x-scroll px-2 mt-4">
                <div className="bg-primary w-fit mb-1 mt-2 p-2 rounded-md text-sm text-white hover:scale-105">
                    <Link to={"/admin/create-master"}><i className="fa fa-plus ml-2 border-[1px] p-1 rounded-md"></i>ساخت استاد جدید</Link>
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
                        {(query.text === "") ? <MasterLooper masters={archiveMasters} /> : <MasterLooper masters={archiveFilter} />}
                    </tbody>
                </table>
            </div>

            {(query.text === "") ? <Pagination totalCourse={masters.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}


        </>
    );
}

export default AdminMasterArchive;