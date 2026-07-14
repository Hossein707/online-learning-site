import { ErrorMessage, Field, Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { nanoid } from "@reduxjs/toolkit";
import { UserRegisterSchema } from "../../validation/userValidation";
import { ToastContainer } from "react-toastify";
import { apiRegisterUser } from "../../reducers/UserSlice";
import { Link, useNavigate } from "react-router";
import { useEffect, useState } from "react";

const Register = () => {

    const [visible, setVisible] = useState(false)
    const inputType = visible ? "text" : "password"



    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (values) => {
        dispatch(apiRegisterUser({ fullname: values.fullname, email: values.email, password: values.password })).then((res) => {
            res?.error
                ? null
                : navigate("/login")
        });

    }

    return (
        <>

            <title>عضویت</title>


            <div className=" flex items-center justify-center bg-primary h-screen w-full dark:bg-dark-bg2">
                <div className="bg-white rounded-lg flex flex-col items-center py-4 w-[16rem] sm:w-[19rem]">

                    <span className="font-bold mb-6 text-primary">فرم عضویت</span>

                    <Formik
                        initialValues={{ fullname: "", email: "", password: "" }}
                        validationSchema={UserRegisterSchema}
                        onSubmit={(values) => {
                            handleSubmit(values)

                        }}>
                        <Form className="w-full px-6">
                            <div className="px-0 mb-8">
                                <div className="mb-4">
                                    <Field className="border-b-2 pb-1 mb-2 border-b-primary text-gray-800 w-full text-sm sm:text-base focus:outline-none" type="text" placeholder="نام و نام خانوادگی" name="fullname" />
                                    <ErrorMessage name="fullname" render={(msg) => (
                                        <div className="input-error-message">{msg}</div>
                                    )} />
                                </div>

                                <div className="mb-4">
                                    <Field className="border-b-2 pb-1 mb-2 border-b-primary text-gray-800 w-full text-sm sm:text-base focus:outline-none" type="email" placeholder="آدرس ایمیل" name="email" />
                                    <ErrorMessage name="email" render={(msg) => (
                                        <div className="input-error-message">{msg}</div>
                                    )} />
                                </div>

                                <div className="relative mb-4">
                                    <Field className="border-b-2 pb-1 mb-2 border-b-primary text-gray-800 w-full text-sm sm:text-base focus:outline-none" type={inputType} placeholder="رمز عبور" name="password" />
                                    <span onClick={() => setVisible(visible => !visible)} className={visible ? "fa-solid fa-eye-slash absolute left-1 top-1" : "fa-solid fa-eye absolute left-1 top-1"}></span>
                                    <ErrorMessage name="password" render={(msg) => (
                                        <div className="input-error-message">{msg}</div>
                                    )} />
                                </div>

                            </div>
                            <div className="flex gap-2 mb-4">
                                <p className="text-gray-700">هم اکنون عضو هستید:</p>
                                <Link className="text-primary" to={"/login"}>ورود</Link>
                            </div>

                            <div className="flex flex-col">
                                <button type="submit" className="p-2 bg-primary text-white">عضویت</button>
                            </div>

                        </Form>
                    </Formik>

                </div>

            </div>
        </>
    );
}

export default Register;