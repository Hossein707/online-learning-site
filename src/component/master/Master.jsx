import { Link } from "react-router";
import defaultImg from "../../image/default-master-img.png"


const Master = ({ master }) => {
    return (
        <div className="hover:scale-105 md:hover:scale-110 hover:cursor-pointer transition-all w-36 md:w-52 border-2 border-gray-700 p-1 md:p-2 rounded-md flex flex-col items-center justify-center dark:bg-dark-bg2">
            <Link className="mb-1 md:mb-2" to={`/masters/${master._id}`}>
                {master.image
                    ? <img className="rounded-full size-24 lg:size-32" src={`http://localhost:4000/images/master/${master.image}`} alt="" />
                    : <img className="rounded-full size-24 lg:size-32" src={defaultImg} alt="" />
                }
            </Link>
            <Link to={`/masters/${master._id}`} className="text-base md:text-lg lg:text-xl dark:text-dark-text">{master.fullname}</Link>
            <a className="text-xs md:text-base dark:text-dark-text2" href={`mailto:${master.email}`}>{master.email}</a>
            <p className="text-xs md:text-base dark:text-dark-text2">{master.phoneNumber}</p>

        </div>
    )
}

export default Master