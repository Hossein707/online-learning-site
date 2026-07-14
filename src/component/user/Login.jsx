import { useEffect, useState } from "react";
// import jwt from "jsonwebtoken";
// var jwt = require('jsonwebtoken');


import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { UserLoginSchema } from "../../validation/userValidation";
import { ToastContainer } from "react-toastify";
import { useLocation, useNavigate } from "react-router";
import { apiLoginUser } from "../../reducers/UserSlice";



const Login = () => {

    const [visible, setVisible] = useState(false)
    const inputType = visible ? "text" : "password"

    const dispatch = useDispatch();

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/"

    // const user = useSelector(state => state.users.users.find(user => user.username === loginUsername && user.password === loginPassword));





    // useEffect(() => {
    //     dispatch(fetchUsers());
    // }, [])


    const handleSubmit = (values) => {
        dispatch(apiLoginUser({ email: values.email, password: values.password })).then((res) => {
            res?.error
                ? null
                : navigate(from, { replace: true })
        });

    }

    return (
        <>
            <title>ورود</title>



            <div className=" flex items-center justify-center bg-primary h-screen w-full dark:bg-dark-bg2">
                <div className="bg-white rounded-lg flex flex-col items-center py-4 w-[16rem] sm:w-[19rem]">
                    <span className="font-bold mb-6 text-primary">فرم ورود</span>

                    <Formik
                        initialValues={{ email: "", password: "" }}
                        validationSchema={UserLoginSchema}
                        onSubmit={(values) => {
                            handleSubmit(values)

                        }}>
                        <Form className="w-full px-6">

                            <div className="px-0 mb-8">

                                <div className="mb-4">
                                    <Field className="border-b-2 pb-1 mb-2 border-b-primary text-gray-800 w-full text-sm sm:text-base focus:outline-none" type="email" placeholder="آدرس ایمیل" name="email" />
                                    <ErrorMessage name="email" render={(msg) => (
                                        <div className="input-error-message">{msg}</div>
                                    )} />
                                </div>
                                <div className="relative mb-4">

                                    <Field className="relative border-b-2 pb-1 mb-2 border-b-primary text-gray-800 w-full text-sm sm:text-base focus:outline-none" type={inputType} placeholder="رمز ورود" name="password" />
                                    <span onClick={() => setVisible(visible => !visible)} className={visible ? "fa-solid fa-eye-slash absolute left-1 top-1" : "fa-solid fa-eye absolute left-1 top-1"}></span>
                                    <ErrorMessage name="password" render={(msg) => (
                                        <div className="input-error-message">{msg}</div>
                                    )} />
                                </div>

                            </div>
                            <div className="flex flex-col">
                                <button type="submit" className="p-2 bg-primary text-white">ورود</button>
                                <a className="text-center text-primary mt-2" href="">فراموشی رمز</a>
                            </div>

                        </Form>
                    </Formik>
                </div>
            </div>

        </>


    );
}

export default Login;