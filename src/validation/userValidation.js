import * as Yup from "yup";

export const UserRegisterSchema = Yup.object().shape({
    fullname: Yup.string().required("نام و نام خانوادگی الزامی می باشد").min(5,"نام و نام خانوتدگی باید بیشتر از 4 حرف باشد").trim(),
    email: Yup.string().email("آدرس ایمیل معتبر نمی باشد").required("وارد کردن ایمیل الزامی می باشد"),
    password: Yup.string().required("رمز الزامی می باشد").min(5,"رمز عبور باید بیشتر از 4 حرف باشد").trim()
})

export const UserLoginSchema = Yup.object().shape({
    email: Yup.string().email("آدرس ایمیل معتبر نمی باشد").required("وارد کردن ایمیل الزامی می باشد"),
    password: Yup.string().required("رمز الزامی می باشد")
})