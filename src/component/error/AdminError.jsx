import { Link } from "react-router";

const AdminError = () => {

    return (
        <div className="flex flex-col w-full h-screen items-center justify-center px-2 sm:px-6 lg:px-8">
            <p className="text-lg text-red-600 mb-4">اشتباهی رخ داده دوباره تلاش کنید</p>

            <p className="p-1 text-primary mb-1"><i className="fa-solid fa-link ml-2"></i>لینک های مفید</p>

            <Link className="px-2 py-1 rounded-md bg-primary mb-2 hover:text-white" to={"/admin"}><i className="fa-solid fa-home ml-2"></i>صفحه اصلی</Link>
            <Link className="px-2 py-1 rounded-md bg-primary mb-2 hover:text-white" to={"/admin/courses"}><i className="fa-solid fa-up-down-left-right ml-2"></i>تمامی دوره ها</Link>
            <Link className="px-2 py-1 rounded-md bg-primary mb-2 hover:text-white" to={"/admin/create-categorie"}><i className="fa-solid fa-table-list ml-2"></i>دسته بندی ها</Link>
            <Link className="px-2 py-1 rounded-md bg-primary mb-2 hover:text-white" to={"/admin/masters"}><i className="fa-solid fa-chalkboard-teacher ml-2"></i>اساتید</Link>
        </div>
    )

}

export default AdminError;