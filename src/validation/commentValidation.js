import * as Yup from "yup";

export const commentSchema = Yup.object().shape({
    name: Yup.string().required("نام و نام خانوادگی الزامی می باشد"),
    email: Yup.string().email("آدرس ایمیل معتبر نمی باشد").required("وارد کردن ایمیل الزامی می باشد"),
    content: Yup.string().required("لطفا متن پیام خود را وارد کنید")
})