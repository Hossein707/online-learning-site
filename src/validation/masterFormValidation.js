import * as Yup from 'yup';

export const masterSchema = Yup.object().shape({
    fullname: Yup.string().required("نام و نام خانوادگی الزامی می باشد"),
    email: Yup.string().email("آدرس ایمیل معتبر نمی باشد").required("وارد کردن ایمیل الزامی می باشد"),
    phoneNumber: Yup.string().required("شماره موبایل الزامی می باشد"),
    image: Yup.mixed().nullable()
        .test("FILE_SIZE", "حجم عکس باید کمتر از 1 مگابایت باشد", (value) => value === undefined || (value && value.size < 1024 * 1024))
        .test("FILE_TYPE", "فرمت فایل انتخاب شده قابل قبول نمی باشد،لطفا عکسی با پسوند png و یا jpeg انتخاب کنید.", (value) => value === undefined || (value && ['image/png', 'image/jpeg'].includes(value.type)))
})