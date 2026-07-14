import { Link } from "react-router"


const AccessDenied = () => {
  return (
    <div className="flex flex-col w-full h-screen justify-center items-center">
        <i className="fa-solid fa-remove text-red-700 text-9xl"></i>
        <p className="text-red-700 text-xl">شما به این صفحه دسترسی ندارید</p>
        <div className="flex flex-col gap-1 text-white mt-4 items-center">
            <Link className="bg-primary py-1 px-2 rounded-md hover:bg-darkprimary" to={"/login"}>ورود</Link>
            <Link className="bg-primary py-1 px-2 rounded-md hover:bg-darkprimary" to={"/"}>صفحه اصلی</Link>
        </div>
    </div>
  )
}

export default AccessDenied