// import Navbar from "./Navbar";


const Header = () => {

    return (

        <header className="bg-light-bg mb-5 lg:mb-8 dark:bg-dark-bg2">
            <div className="mb-4 flex flex-col">
                {/* <Navbar /> */}

                <div className="text-center mt-6 lg:mt-16 mb-6 lg:mb-10">
                    <h2 className="text-xl lg:text-3xl/7 mb-2 lg:mb-4 w-9/12 mx-auto font-bold text-dark dark:text-dark-text">هر چیزی که دوست داری رو خیلی <span className="text-primary">سریع و راحت</span> یادبگیر</h2>
                    <p className="text-base lg:text-xl w-1/2 mx-auto text-light-black dark:text-dark-text">با دوره های ما میتونی به مهارت دلخواهت برسی پس همین امروز شروع کن و آیندت رو بساز</p>
                </div>

                {/* search */}
                <div className="relative mx-auto w-4/5">
                    <input className="px-3 py-2 text-sm border-2 w-full rounded-lg mx-auto focus-visible:outline-primary dark:bg-dark-bg3 dark:outline-none" placeholder="دنبال یادگیری چه چیزی هستی؟" />
                    <i className="fa-solid fa-search absolute text-light-dark text-lg left-2 top-1/2 -translate-y-1/2 hover:cursor-pointer dark:text-dark-text"></i>
                </div>

                <div className="flex justify-center gap-2 flex-wrap items-center my-5 lg:my-8 text-xs lg:text-sm px-4 md:px-8">
                    <div className="flex flex-grow basis-full justify-center gap-2">
                        <div className="flex basis-1/2 sm:basis-1/4 items-center gap-2 border-2 py-1 lg:py-2 px-1 lg:px-3 rounded-lg bg-white dark:bg-dark-bg4">
                            <i className="fa-solid fa-graduation-cap text-darkprimary"></i>
                            <p>+1000 دانشجو</p>
                        </div>
                        <div className="flex basis-1/2 sm:basis-1/4 items-center gap-2 border-2 py-1 lg:py-2 px-1 lg:px-3 rounded-lg bg-white dark:bg-dark-bg4">
                            <i className="fa-solid fa-user-tie text-darkprimary"></i>
                            <p>+300 مدرس</p>
                        </div>
                    </div>

                    <div className="flex flex-grow basis-full justify-center gap-2">
                        <div className="flex basis-1/2 sm:basis-1/4 items-center gap-2 border-2 py-1 lg:py-2 px-1 lg:px-3 rounded-lg bg-white dark:bg-dark-bg4">
                            <i className="fa-solid fa-newspaper text-darkprimary"></i>
                            <p>+400 عنوان آموزشی</p>
                        </div>
                        <div className="flex basis-1/2 sm:basis-1/4 items-center gap-2 border-2 py-1 lg:py-2 px-1 lg:px-3 rounded-lg bg-white dark:bg-dark-bg4">
                            <i className="fa-solid fa-pen-to-square text-darkprimary"></i>
                            <p>+100 حوزه تخصصی</p>
                        </div>
                    </div>


                </div>

                <div className="bg-white flex justify-around text-base lg:text-xl py-2 lg:py-3 text-light-black shadow-md [text-shadow:_0_4px_6px_rgb(99_102_241_/_0.8)] dark:bg-dark-bg4">
                    <span>html</span>
                    <span>css</span>
                    <span>javascript</span>
                    <span>php</span>
                    <span>react</span>

                </div>

            </div>
        </header>
    );
};

export default Header;
