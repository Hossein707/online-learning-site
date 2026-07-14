import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import { createSingleCategorie, deleteSingleCategorie, editSingleCategorie, fetchCategories } from "../../../reducers/CategorieSlice";
import { sortedByNewest } from "../../utils/sort";
import { paginate } from "../../utils/paginate";
import SimpleSearchComponent from "../../common/SimpleSearchComponent";
import Pagination from './../../common/Pagination';
import { DeleteAlert } from "../../utils/DeleteAlert";


const CategorieForm = () => {


    const [perPage] = useState(2);
    const [currentPage, setCurrentPage] = useState(1);

    const [query, setQuery] = useState({ text: "" });
    const [filteredCategories, setFilteredCategories] = useState([]);

    const [title, setTitle] = useState("");
    const [editTitle, setEditTitle] = useState("");
    const [imageName, setImageName] = useState({});
    const [image, setImage] = useState("");

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const categories = useSelector(state => state.categories.categories)
    const categorie = useSelector(state => state.categories.categories.find(categorie => categorie.title === title));

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch])

    const handleSubmitForm = async () => {
        try {

            const formData = new FormData();
            formData.append("title", title)
            formData.append("image", imageName)

            dispatch(createSingleCategorie(formData));

            setTitle("");
            setImageName({})
            setImage("")

        } catch (error) {
            setTitle("");
            setImageName({})
            setImage("")
        } finally {
            setTitle("");
            setImageName({})
            setImage("")
        }

    }

    const handleImageInput = (e) => {
        if (e?.target?.files.length > 0) {

            // formik.setFieldValue("image", e.target.files[0])
            setImageName(e.target.files[0])
            setImage(e.target.files[0].name)
        } else {
            // formik.setFieldValue("image", "")
            setImageName({})
            setImage("")
        }
    }

    const handlePageChange = page => {
        setCurrentPage(page);
    }


    const editCategorie = (categorie) => {
        if (editTitle) {
            dispatch(editSingleCategorie(categorie));
            setEditTitle("")
        }

    }

    const handleDeleteCategorie = (categorieId) => {
        dispatch(deleteSingleCategorie(categorieId))
    }


    const categorieSearch = (event) => {
        setQuery({ ...query, text: event.target.value });
        let searchCategorie = [];

        if (event.target.value !== "") {
            searchCategorie = categories.filter(categorie => {

                return categorie.title.toLowerCase().includes(event.target.value.toLowerCase());
            })

            setFilteredCategories(searchCategorie);
        } else {

            searchCategorie = [];
            setFilteredCategories([])
        }

    }


    const newCategories = sortedByNewest(categories);
    const archiveCategories = paginate(newCategories, currentPage, perPage);

    const filter = sortedByNewest(filteredCategories);
    const archiveFilter = paginate(filter, currentPage, perPage);

    return (

        <>
            <title>ادمین | دسته بندی</title>


            <SimpleSearchComponent query={query} SearchFunc={categorieSearch} />

            <div className="overflow-x-scroll px-2 mt-4">
                <table className="border-collapse w-full text-sm">
                    <thead>
                        <tr>
                            <th scope="col">عنوان دسته بندی</th>
                            <th className="max-w-2" scope="col">ویرایش</th>
                            <th className="max-w-2" scope="col">حذف</th>
                        </tr>
                    </thead>
                    <tbody>
                        {query.text !== ""
                            ?
                            archiveFilter?.map((categorie) => (
                                <tr key={categorie._id}>
                                    <td className="dark:text-light-bg2">
                                        {categorie.title}

                                    </td>
                                    <td className="text-center">
                                        <button className="hover:scale-110 text-orange-400" onClick={() => editCategorie({ _id: categorie._id, title: editTitle })}>
                                            <i className="fa-solid fa-pen-to-square"></i>
                                        </button>
                                    </td>
                                    <td className="text-center">
                                        <button className="hover:scale-110 text-red-500" onClick={() => { DeleteAlert(handleDeleteCategorie, categorie._id, categorie.title) }}>
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                            :
                            archiveCategories?.map((categorie) => (
                                <tr key={categorie._id}>
                                    <td className="dark:text-light-bg2">
                                        {categorie.title}

                                    </td>
                                    <td className="text-center">

                                        <button className="hover:scale-110 text-orange-400" onClick={() => editCategorie({ _id: categorie._id, title: editTitle })}>
                                            <i className="fa-solid fa-pen-to-square"></i>
                                        </button>
                                    </td>
                                    <td className="text-center">
                                        <button className="hover:scale-110 text-red-500" onClick={() => { DeleteAlert(handleDeleteCategorie, categorie._id, categorie.title) }}>
                                            <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </td>
                                </tr>
                            ))
                        }


                    </tbody>

                </table>

            </div>
            {query.text !== "" ?
                <Pagination totalCourse={filter.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />
                : <Pagination totalCourse={categories.length} currentPage={currentPage} perPage={perPage} onPageChange={handlePageChange} />}

            <div className="py-2 px-5 border-2 rounded m-2 border-orange-400">
                <label htmlFor="Editcategorie" className="mylabel mb-2 inline-block font-bold text-dark">ویرایش دسته بندی ها :</label>
                <span className="bg-orange-400 block p-2 rounded mb-2"><i className="fa fa-exclamation-triangle ml-1"></i>ابتدا نام دسته بندی را وارد کرده سپس دکمه ی ویرایش دسته بندی که می خواهید تغییر دهید را بفشارید</span>
                <input
                    type="text"
                    name="Editcategorie"
                    id="Editcategorie"
                    className="m-0 mb-2 h-9 block w-10/12 py-2 px-3 text-lg text-light-dark border border-orange-400 focus:outline-orange-400 rounded"
                    placeholder="ویرایش دسته بندی"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value.trimStart())}
                />
            </div>

            <div className="py-2 px-5 border-2 rounded m-2 border-primary">
                <label htmlFor="categorie" className="mylabel mb-2 inline-block font-bold text-dark">ایجاد دسته بندی جدید:</label>
                <input
                    type="text"
                    name="categorie"
                    id="categorie"
                    className="m-0 mb-3 h-9  block w-10/12 py-2 px-3 text-lg text-light-dark border border-primary rounded focus:outline-primary"
                    placeholder="دسته بندی را وارد کنید"
                    aria-describedby="categorie"
                    value={title}
                    onChange={(e) => setTitle(e.target.value.trimStart())}
                />

                <input
                    type="file"
                    name="imageName"
                    onChange={(e) => handleImageInput(e)}
                    className="myinput dark:text-light-bg2"

                />
                <input className="w-full mb-4" readOnly value={image} type="text" name="image" />

                {title && !categorie ? (<button className="bg-primary w-fit mb-1 mt-2 p-2 rounded-md text-sm text-white hover:scale-105" onClick={handleSubmitForm}>اضافه کردن دسته بندی جدید</button>) :
                    (<button disabled className="bg-primary/60 w-fit mb-1 mt-2 p-2 rounded-md text-sm text-white hover:scale-105">اضافه کردن دسته بندی جدید</button>)}

            </div>


        </>
    );
}

export default CategorieForm;

