import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router";

import { editSingleCourse, fetchCourses } from "../../../reducers/CourseSlice";
import { fetchCategories } from "../../../reducers/CategorieSlice";
import { fetchMasters } from "../../../reducers/MasterSlice";

import { FieldArray, FormikProvider, useFormik } from "formik";
import { courseSchema } from "../../../validation/courseFormValidation";



const EditCourseForm = () => {

    const { courseId } = useParams();

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const course = useSelector(state => state.courses.courses.find(course => course._id === courseId));
    const categories = useSelector(state => state.categories.categories);
    const masters = useSelector(state => state.masters.masters);

    const [tag, setTag] = useState("");
    const [preNeeded, setPreNeeded] = useState("");
    const [imageName, setImageName] = useState(course?.image);

    const courseLevelArray = ["مقدماتی", "متوسط", "پیشرفته"];

    useEffect(() => {
        dispatch(fetchCourses())
        dispatch(fetchCategories())
        dispatch(fetchMasters());
    }, [dispatch])

    const handleSubmitForm = (myCourse) => {
        try {
            const formData = new FormData();
            formData.append("_id", courseId)
            formData.append("title", myCourse.title);
            formData.append("content", myCourse.content);
            formData.append("price", myCourse.price);
            formData.append("masterId", myCourse.masterId);
            formData.append("courseLevel", myCourse.courseLevel);
            formData.append("tagList", JSON.stringify(myCourse.tagList));
            formData.append("preNeededList", JSON.stringify(myCourse.preNeededList));
            formData.append("categorie", myCourse.categorie);
            formData.append("image", myCourse.image);

            dispatch(editSingleCourse(formData));

            setTag("");
            setPreNeeded("");
            setImageName("");
            navigate(-1)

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
            _id: courseId,
            title: course?.title,
            content: course?.content,
            price: course?.price,
            masterId: course?.masterId,
            courseLevel: course?.courseLevel,
            tagList: course?.tagList,
            preNeededList: course?.preNeededList,
            categorie: course?.categorie,
            image: ""
        },
        validationSchema: courseSchema,
        onSubmit: () => {
            handleSubmitForm(formik.values);
        },
        enableReinitialize: true,
    })


    return (<>

        <title>ادمین | ویرایش دوره</title>

        <FormikProvider value={formik}>
            <form autoComplete="off" className="admin-form" onSubmit={formik.handleSubmit} encType="multipart/form-data">

                <label className='mylabel' htmlFor="title">عنوان دوره :</label>
                <input
                    type="text"
                    name="title"
                    id="title"
                    className="myinput"
                    placeholder="عنوان دوره"
                    aria-describedby="title"
                    value={formik.values.title}
                    onChange={(e) => formik.setFieldValue("title", e.target.value)}
                />
                {formik.touched.title && formik.errors.title && (
                    <div className="input-error-message">{formik.errors.title}</div>
                )}


                <label className='mylabel'>توضیحات دوره :</label>
                <input
                    type="text"
                    name="content"
                    id="content"
                    className="myinput"
                    placeholder="توضیحات دوره"
                    value={formik.values.content}
                    onChange={(e) => {
                        formik.setFieldValue("content", e.target.value);

                    }}

                />
                {formik.touched.content && formik.errors.content && (
                    <div className="input-error-message">{formik.errors.content}</div>
                )}
                {/* <label>توضیحات دوره :</label>
                <CKEditor
                    initData={formik.values.content}
                    data={formik.values.content}
                    onChange={(event) => {
                        formik.setFieldValue("content", event.editor.getData());
                    }}
                />
                {formik.touched.content && formik.errors.content && (
                    <div className="input-error-message">{formik.errors.content}</div>
                )} */}

                <label className='mylabel' htmlFor="price">قیمت :</label>
                <input
                    type="number"
                    name="price"
                    id="price"
                    className="myinput"
                    placeholder="قیمت دوره به تومان"
                    aria-describedby="price"
                    value={formik.values.price}
                    onChange={(e) => handlePriceInput(e)}
                />
                {formik.touched.price && formik.errors.price && (
                    <div className="input-error-message">{formik.errors.price}</div>
                )}


                <label className='mylabel' htmlFor="masterId">نام استاد دوره :</label>
                <div className="mb-3">
                    <select className="text-sm p-[2px] text-white rounded cursor-pointer bg-primary  focus:outline-none ml-2" id="masterId" name="masterId" value={formik.values.masterId} onChange={(e) => formik.setFieldValue("masterId", e.target.value)} >
                        <option value="">نام استاد</option>
                        {masters?.map(m => (
                            <option key={m._id} value={m._id}>
                                {m.fullname}
                            </option>
                        ))}
                    </select>
                    <Link className="bg-green-600 p-1 text-sm text-white group rounded" to={"/admin/create-categorie"}><i className="fa fa-plus ml-1 transition-all group-hover:rotate-180 group-hover:ml-3"></i>استاد جدید</Link>
                    {formik.touched.masterId && formik.errors.masterId && (
                        <div className="input-error-message">{formik.errors.masterId}</div>
                    )}
                </div>

                <label className='mylabel' htmlFor="categorie">دسته بندی ها :</label>
                <div className="mb-3">
                    <select className="text-sm p-[2px] text-white rounded cursor-pointer bg-primary  focus:outline-none ml-2" id="categorie" name="categorie" value={formik.values.categorie}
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

                <label className='mylabel' htmlFor="courseLevel">سطح دوره :</label>
                <select className="mb-3 block text-sm p-[2px] text-white rounded cursor-pointer bg-primary  focus:outline-none ml-2" id="courseLevel" name="courseLevel" value={formik.values.courseLevel} onChange={(e) => formik.setFieldValue("courseLevel", e.target.value)}>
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
                            <label className='mylabel' htmlFor="tag">تگ ها :</label>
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
                            <label className='mylabel' htmlFor="preNeeded">پیش نیازهای این دوره :</label>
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
                    id="image"
                    type="file"
                    name="image"
                    className="myinput dark:text-light-bg2"
                    onChange={(e) => handleImageInput(e)}
                />
                <input className="w-full mb-4" readOnly value={imageName} type="text" name="imageName" />
                {formik.touched.image && formik.errors.image && (
                    <div className="input-error-message">{formik.errors.image}</div>
                )}

                <div className="flex justify-between">
                    <button
                        type="submit"
                        className="btn bg-primary"
                        onClick={() => handleSubmitForm()}
                    >
                        ویرایش دوره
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

export default EditCourseForm;