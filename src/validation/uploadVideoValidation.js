import * as Yup from 'yup';

export const videoSchema = Yup.object().shape({
    video: Yup.mixed().nullable()
        .test("FILE_SIZE", "حجم ویدئو باید کمتر از 300 مگابایت باشد", (value) => value === undefined || (value && value.size < 300 * 1024 * 1024))
        .test("FILE_TYPE", "فرمت فایل انتخاب شده قابل قبول نمی باشد،لطفا عکسی با پسوند mp4 و یا mpeg انتخاب کنید.", (value) => value === undefined || (value && ['video/mp4', 'video/*'].includes(value.type)))

})