import * as Yup from 'yup';

export const courseSchema = Yup.object().shape({
    title: Yup.string().required("عنوان دوره الزامی می باشد"),
    content: Yup.string().required("محتوای دوره الزامی می باشد"),
    price: Yup.number().nullable(),
    masterId: Yup.string().required("انتخاب استاد الزامی می باشد"),
    courseLevel: Yup.string().required("سطح دوره را انتخاب کنید"),
    tagList: Yup.array().nullable(),
    preNeededList: Yup.array().nullable(),
    categorie: Yup.string().nullable(),
    image: Yup.mixed().nullable()
        .test("FILE_SIZE", "حجم عکس باید کمتر از 1 مگابایت باشد", (value) => value === undefined || (value && value.size < 1024 * 1024))
        .test("FILE_TYPE", "فرمت فایل انتخاب شده قابل قبول نمی باشد،لطفا عکسی با پسوند png و یا jpeg انتخاب کنید.", (value) => value === undefined || (value && ['image/png', 'image/jpeg'].includes(value.type))),
    videoes: Yup.mixed().nullable()

})