import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { FieldArray, FormikProvider, useFormik } from "formik";
// import { CKEditor } from "ckeditor4-react";
// import { cancelForm } from "../Utils/adminFormUtils";

import { fetchCategories } from "../../../reducers/CategorieSlice";
import { fetchMasters } from "../../../reducers/MasterSlice";
import { createSingleCourse } from "../../../reducers/CourseSlice";
import { courseSchema } from "../../../validation/courseFormValidation";

const CreateCourseForm = () => {

    const categories = useSelector(state => state.categories.categories);
    const masters = useSelector(state => state.masters.masters);

    const navigate = useNavigate()
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchCategories())
        dispatch(fetchMasters())
    }, [dispatch])


    const [tag, setTag] = useState("");
    const [preNeeded, setPreNeeded] = useState("");
    const [imageName, setImageName] = useState("");

    const courseLevelArray = ["مقدماتی", "متوسط", "پیشرفته"];

    const handleSubmitForm = async (myCourse) => {
        try {
            const date = new Date();

            const formData = new FormData();
            formData.append("createdAt", date.toISOString());
            formData.append("title", myCourse.title);
            formData.append("content", myCourse.content);
            formData.append("price", myCourse.price);
            formData.append("masterId", myCourse.masterId);
            formData.append("courseLevel", myCourse.courseLevel);
            formData.append("tagList", JSON.stringify(myCourse.tagList));
            formData.append("preNeededList", JSON.stringify(myCourse.preNeededList));
            formData.append("categorie", myCourse.categorie);
            formData.append("image", myCourse.image);
            // formData.append("videoes", myCourse.videoes);



            dispatch(createSingleCourse(formData));

            setTag("");
            setPreNeeded("");
            setImageName("");
            navigate("/admin/courses")

        } catch (error) {
            setTag("");
            setPreNeeded("");
            setImageName("");
        }

    }

    const handleImageInput = (e) => {
        if (e?.target?.files.length > 0) {
            formik.setFieldValue("image", e.target.files[0])
            setImageName(e.target.files[0]?.name)
        } else {
            formik.setFieldValue("image", "")
            setImageName("")
        }
    }

    const handlePriceInput = (e) => {
        if (e.target.value === "" || e.target.value === null) {
            formik.setFieldValue("price", 0)
        } else {
            formik.setFieldValue("price", e.target.value)
        }
    }



    const addTags = (e, arrayHelpers) => {
        e.preventDefault();
        if (tag) {
            arrayHelpers.push(tag)
            setTag("");
        }
    }

    const addPreneeded = (e, arrayHelpers) => {
        e.preventDefault();
        if (preNeeded) {
            arrayHelpers.push(preNeeded);
            setPreNeeded("");
        }
    }


    const formik = useFormik({
        initialValues: {
            createdAt: "",
            title: "",
            content: "",
            price: 0,
            masterId: "",
            courseLevel: "",
            tagList: [],
            preNeededList: [],
            categorie: "",
            image: "",
        },
        validationSchema: courseSchema,
        onSubmit: () => {
            handleSubmitForm(formik.values);
        }
    })


    return (<>
        <title>ادمین | ایجاد دوره</title>
        <FormikProvider value={formik}>
            <form autoComplete="off" onSubmit={formik.handleSubmit} className="admin-form" encType="multipart/form-data">
                <label className="mylabel" htmlFor="title">عنوان دوره :</label>
                <input
                    type="text"
                    name="title"
                    id="title"
                    className="myinput"
                    placeholder="عنوان دوره"
                    onChange={(e) => formik.setFieldValue("title", e.target.value)}
                />
                {formik.touched.title && formik.errors.title && (
                    <div className="input-error-message">{formik.errors.title}</div>
                )}


                <label className="mylabel">توضیحات دوره :</label>
                <input
                    type="text"
                    name="content"
                    id="content"
                    className="myinput"
                    placeholder="توضیحات دوره"
                    onChange={(e) => {
                        formik.setFieldValue("content", e.target.value);

                    }}

                />
                {formik.touched.content && formik.errors.content && (
                    <div className="input-error-message">{formik.errors.content}</div>
                )}
                {/* <label>توضیحات دوره :</label>
                <CKEditor
               
                    name="content"
                    onChange={(event) => {
                        formik.setFieldValue("content", event.editor.getData());

                    }}

                />
                {formik.touched.content && formik.errors.content && (
                    <div className="input-error-message">{formik.errors.content}</div>
                )} */}


                <label className="mylabel" htmlFor="price">قیمت :</label>
                <input
                    type="number"
                    name="price"
                    id="price"
                    placeholder="قیمت دوره"
                    className="myinput"
                    onChange={(e) => handlePriceInput(e)}
                />
                {formik.touched.price && formik.errors.price && (
                    <div className="input-error-message">{formik.errors.price}</div>
                )}

                <label className="mylabel" htmlFor="masterId">نام استاد دوره :</label>
                <div className="mb-3">
                    <select className="text-sm p-[2px] text-white rounded cursor-pointer bg-primary  focus:outline-none ml-2" id="masterId" name="masterId" onChange={(e) => formik.setFieldValue("masterId", e.target.value)}>
                        <option value="">نام استاد</option>
                        {masters?.map(m => (
                            <option key={m._id} value={m._id}>
                                {m.fullname}
                            </option>
                        ))}
                    </select>
                    <Link className="bg-green-600 p-1 text-sm text-white group rounded" to={"/admin/create-master"}><i className="fa fa-plus ml-1 transition-all group-hover:rotate-180 group-hover:ml-3"></i>استاد جدید</Link>
                </div>
                {formik.touched.masterId && formik.errors.masterId && (
                    <div className="input-error-message">{formik.errors.masterId}</div>
                )}

                <label className="mylabel" htmlFor="categorie">دسته بندی ها :</label>
                <div className="mb-3">
                    <select className="text-sm p-[2px] text-white rounded cursor-pointer bg-primary  focus:outline-none ml-2" id="categorie" name="categorie"
                        onChange={(e) => formik.setFieldValue("categorie", e.target.value)}>
                        <option value="">انتخاب دسته بندی</option>
                        {categories?.map(categorie => (
                            <option key={categorie._id} value={categorie._id}>
                                {categorie.title}
                            </option>
                        ))}

                    </select>
                    <Link className="bg-green-600 p-1 text-sm text-white group rounded" to={"/admin/create-categorie"}><i className="fa fa-plus ml-1 transition-all group-hover:rotate-180 group-hover:ml-3"></i>دسته بندی جدید</Link>
                    {formik.touched.categorie && formik.errors.categorie && (
                        <div className="input-error-message">{formik.errors.categorie}</div>
                    )}
                </div>

                <label className="mylabel" htmlFor="courseLevel">سطح دوره :</label>
                <select className="mb-3 block text-sm p-[2px] text-white rounded cursor-pointer bg-primary  focus:outline-none ml-2" id="courseLevel" name="courseLevel" onChange={(e) => formik.setFieldValue("courseLevel", e.target.value)}>
                    <option value="">سطح دوره</option>
                    {courseLevelArray?.map(c => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                    ))}
                </select>
                {formik.touched.courseLevel && formik.errors.courseLevel && (
                    <div className="input-error-message">{formik.errors.courseLevel}</div>
                )}


                <FieldArray
                    name="tagList"
                    render={arrayHelpers => (
                        <div className="border-2 border-dashed border-primary my-3 p-2">
                            <label className="mylabel" htmlFor="tag">تگ ها :</label>
                            <input
                                type="text"
                                name="tag"
                                id="tag"
                                placeholder="تگ های دوره"
                                className="myinput"
                                value={tag}
                                onChange={(e) => setTag(e.target.value.trimStart())}
                            />
                            <button className="bg-green-600 p-1 text-sm text-white group rounded" onClick={(e) => addTags(e, arrayHelpers)}><i className="fa fa-plus ml-1 transition-all group-hover:rotate-180 group-hover:ml-3"></i>اضافه کردن تگ</button>
                            <span className="flex flex-wrap text-sm bg-primary p-2 mt-1 rounded overflow-scroll min-h-8">{formik.values.tagList?.map((tag, index) => (
                                <p className="ml-2 py-[2px] px-1 rounded mb-2 bg-light-bg" key={index}>{tag} <i onClick={(e) => arrayHelpers.remove(index)} className="text-red-700 fa fa-remove"></i></p>

                            ))}
                            </span>
                        </div>
                    )}
                />

                <FieldArray
                    name="preNeededList"
                    render={arrayHelpers => (
                        <div className="border-2 border-dashed border-primary my-3 p-2">
                            <label className="mylabel" htmlFor="preNeeded">پیش نیازهای این دوره :</label>
                            <input
                                type="text"
                                name="preNeeded"
                                id="preNeeded"
                                placeholder="پیش نیازهای این دوره"
                                className="myinput"
                                value={preNeeded}
                                onChange={(e) => setPreNeeded(e.target.value.trimStart())}
                            />
                            <button className="bg-green-600 p-1 text-sm text-white group rounded" onClick={(e) => addPreneeded(e, arrayHelpers)}><i className="fa fa-plus ml-1 transition-all group-hover:rotate-180 group-hover:ml-3"></i>اضافه کردن پیش نیاز</button>
                            <span className="flex flex-wrap text-sm bg-primary p-2 mt-1 rounded overflow-scroll min-h-8">{formik.values.preNeededList?.map((preNeeded, index) => (
                                <p className="ml-2 py-[2px] px-1 rounded mb-2 bg-light-bg" key={index}>{preNeeded} <i onClick={(e) => arrayHelpers.remove(index)} className="text-red-700 fa fa-remove"></i></p>

                            ))}</span>

                        </div>
                    )}
                />

                <input
                    type="file"
                    name="image"
                    onChange={(e) => handleImageInput(e)}
                    className="myinput dark:text-light-bg2"

                />
                <input className="w-full mb-4" readOnly value={imageName} type="text" name="imageName" />


                <div className="flex justify-between">
                    <button
                        type="submit"
                        className="btn bg-primary "
                        onClick={() => handleSubmitForm()}
                    >
                        ثبت دوره
                    </button>
                    <button
                        type="button"
                        className="btn bg-red-500"
                        onClick={() => navigate(-1)}
                    >
                        انصراف
                    </button>
                </div>

            </form>

        </FormikProvider>

    </>
    );
}

export default CreateCourseForm;