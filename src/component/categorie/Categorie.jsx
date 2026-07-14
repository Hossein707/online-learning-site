import { Link } from "react-router";
import defaultImg from "../../image/encyclopedia-learn-svgrepo-com.svg"


const Categorie = ({ categorie }) => {



    return (
        <>

            <div className="hover:scale-110 hover:cursor-pointer transition-all flex flex-col items-center justify-center">
                <div className="size-24 lg:size-32 bg-light-bg2 mb-1 rounded-md flex items-center justify-center">
                    <Link to={`/categories/${categorie._id}`}>
                        {categorie.image
                            ? <img className="size-16 lg:size-24" src={`http://localhost:4000/images/categorie/${categorie.image}`} alt="" />
                            : <img className="size-16 lg:size-24" src={defaultImg} alt="" />
                        }
                    </Link>


                </div>
                <Link to={`/categories/${categorie._id}`} className="text-lg lg:text-xl dark:text-dark-text">{categorie.title}</Link>
            </div>
        </>
    )
}

export default Categorie;