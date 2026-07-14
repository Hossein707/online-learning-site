import instagramImg from "../../image/instagram-svgrepo-com.svg"
import linkedinImg from "../../image/linkedin-svgrepo-com.svg"
import telegramImg from "../../image/telegram-svgrepo-com.svg"

const Footer = () => {
    return (

        <footer className="bg-footer-bg border-t-8 border-t-primary">


            <div className="mx-3 py-5 lg:pt-5 md:flex md:items-start justify-evenly">

                <div className="text-center mb-5 lg:mb-8 text-white md:basis-1/3">
                    <h3 className="text-lg">درباره ی ما</h3>
                    <p className="text-sm text-center mt-2 lg:mt-6">وب سایت ما بستریست که به شما کمک می کند تا با یادگیری دانش های کاربردی، وارد بازار کار
                        شوید و کسب درامد کنید.</p>
                </div>


                <div className="px-2 mb-5 md:basis-1/3">
                    <div className="text-center mb-2 pb-2 border-b-2 drop-shadow-md border-b-primary text-primary">
                        <h3 className="[text-shadow:_0_4px_6px_rgb(99_102_241_/_0.8)]">ارتباط با ما</h3>
                    </div>
                    <div className="">
                        <div className="hover:cursor-pointer text-base text-white hover:pr-3 hover:transition-all ease-in-out">
                            <i className="fa fa-mobile ml-2"></i>
                            <a href="tel:+98339919985">09339919985</a>
                        </div>

                        <div className="hover:cursor-pointer text-base text-white hover:pr-3 hover:transition-all">
                            <i className="fa fa-envelope ml-2"></i>
                            <a href="mailto:inanloo94@gmail.com">inanloo94@gmail.com</a>
                        </div>

                    </div>
                </div>

                <div className="flex justify-center items-center gap-4 md:basis-1/4 md:self-center">
                    <a target="_blank" href="https://instagram.com/hossein_inanloo1"><img className="w-12 hover:scale-110 transition-all" src={instagramImg} alt="" /></a>
                    <a target="_blank" href="https://t.me/hosseinenan"><img className="w-12 hover:scale-110 transition-all" src={telegramImg} alt="" /></a>
                    <a target="_blank" href="https://www.linkedin.com/in/hossein-inanloo-194a58147"><img className="w-12 hover:scale-110 transition-all" src={linkedinImg} alt="" /></a>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
