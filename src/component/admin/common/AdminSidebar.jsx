import { Link } from "react-router";

const AdminSidebar = ({closemenu}) => {

    return (
        <section id="admin-sidebar" className="deactive-clip-path transition-all duration-500 absolute z-10 top-0 left-0 right-0 bg-white md:relative md:col-span-2 dark:bg-dark-bg">
            <div className="sidebar-container md:w-full">
                <ul className="list-none pt-2 pb-2 text-center text-base text-light-black md:text-right md:pr-3">
                    <li className="pb-2 pt-2 border-b border-white hover:bg-bg-primary group hover:text-primary dark:text-light-white dark:hover:bg-light-dark dark:hover:text-white"><Link onClick={closemenu} to="/admin"><i className="text-light-dark group-hover:text-primary group-hover:cursor-pointer ml-3 fa-solid fa-house dark:text-light-white dark:group-hover:text-white"></i>صفحه ی اصلی </Link></li>
                    <li className="pb-2 pt-2 border-b border-white hover:bg-bg-primary group hover:text-primary dark:text-light-white dark:hover:bg-light-dark dark:hover:text-white"><Link onClick={closemenu} to="/admin/courses"><i className="text-light-dark group-hover:text-primary group-hover:cursor-pointer ml-3 fa-solid fa-up-down-left-right dark:text-light-white dark:group-hover:text-white"></i>تمامی دوره ها</Link></li>
                    <li className="pb-2 pt-2 border-b border-white hover:bg-bg-primary group hover:text-primary dark:text-light-white dark:hover:bg-light-dark dark:hover:text-white"><Link onClick={closemenu} to="/admin/masters"><i className="text-light-dark group-hover:text-primary group-hover:cursor-pointer ml-3 fa-solid fa-chalkboard-user dark:text-light-white dark:group-hover:text-white"></i>تمامی اساتید</Link></li>
                    <li className="pb-2 pt-2 border-b border-white hover:bg-bg-primary group hover:text-primary dark:text-light-white dark:hover:bg-light-dark dark:hover:text-white"><Link onClick={closemenu} to="/admin/create-course"><i className="text-light-dark group-hover:text-primary group-hover:cursor-pointer ml-3 fa-solid fa-square-plus dark:text-light-white dark:group-hover:text-white"></i>ساخت دوره جدید</Link></li>
                    <li className="pb-2 pt-2 border-b border-white hover:bg-bg-primary group hover:text-primary dark:text-light-white dark:hover:bg-light-dark dark:hover:text-white"><Link onClick={closemenu} to="/admin/create-master"><i className="text-light-dark group-hover:text-primary group-hover:cursor-pointer ml-3 fa-solid fa-user-plus dark:text-light-white dark:group-hover:text-white"></i>ثبت اساتید</Link></li>
                    <li className="pb-2 pt-2 border-b border-white hover:bg-bg-primary group hover:text-primary dark:text-light-white dark:hover:bg-light-dark dark:hover:text-white"><Link onClick={closemenu} to="/admin/create-categorie"><i className="text-light-dark group-hover:text-primary group-hover:cursor-pointer ml-3 fa-solid fa-table-list dark:text-light-white dark:group-hover:text-white"></i>ایجاد دسته بندی جدید</Link></li>
                </ul>
            </div>

        </section>
    )
}

export default AdminSidebar;