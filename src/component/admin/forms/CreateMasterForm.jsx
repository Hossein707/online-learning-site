import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { useState } from "react";

import { useFormik } from "formik";

import { createSingleMaster } from "../../../reducers/MasterSlice";
import { masterSchema } from "../../../validation/masterFormValidation";


const CreateMasterForm = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch();

    const [imageName, setImageName] = useState("");

    const handleSubmitForm = async (myMaster) => {
        try {
            const date = new Date();

            const formData = new FormData();
            formData.append("createdAt", date.toISOString());
            formData.append("fullname", myMaster.fullname);
            formData.append("email", myMaster.email);
            formData.append("phoneNumber", myMaster.phoneNumber);
            formData.append("image", myMaster.image);

            dispatch(createSingleMaster(formData));

            setImageName("");
            navigate("/admin/masters")

        } catch (error) {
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


    const formik = useFormik({
        initialValues: {
            createdAt: "",
            fullname: "",
            email: "",
            phoneNumber: "",
            image: ""
        },
        validationSchema: masterSchema,
        onSubmit: () => {
            handleSubmitForm(formik.values);
        }
    })


    return (
        <>
            <title>ادمین | ثبت استاد</title>
            <form autoComplete="off" className="admin-form" onSubmit={formik.handleSubmit} encType="multipart/form-data">
                <label className="mylabel" htmlFor="fullname">نام و نام خانوادگی :</label>
                <input
                    type="text"
                    name="fullname"
                    id="fullname"
                    className="myinput"
                    placeholder="نام و نام خانوادگی"
                    onChange={(e) => formik.setFieldValue("fullname", e.target.value)}
                />
                {formik.touched.fullname && formik.errors.fullname && (
                    <div className="input-error-message">{formik.errors.fullname}</div>
                )}


                <label className="mylabel" htmlFor="email">ایمیل :</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="ایمیل"
                    className="myinput"
                    onChange={(e) => formik.setFieldValue("email", e.target.value)}
                />
                {formik.touched.email && formik.errors.email && (
                    <div className="input-error-message">{formik.errors.email}</div>
                )}


                <label className="mylabel" htmlFor="phoneNumber">شماره موبایل :</label>
                <input
                    type="text"
                    name="phoneNumber"
                    id="phoneNumber"
                    className="myinput"
                    placeholder="شماره موبایل"
                    onChange={(e) => formik.setFieldValue("phoneNumber", e.target.value)}
                />
                {formik.touched.phoneNumber && formik.errors.phoneNumber && (
                    <div className="input-error-message">{formik.errors.phoneNumber}</div>
                )}



                <label className="mylabel" htmlFor="image">عکس پروفایل :</label>
                <input
                    type="file"
                    name="image"
                    onChange={(e) => handleImageInput(e)}
                    className="myinput"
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
                        ثبت استاد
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
        </>
    );
}

export default CreateMasterForm;