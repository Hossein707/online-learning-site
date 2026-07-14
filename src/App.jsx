
import { Link } from "react-router"
import Footer from "./component/common/Footer"
import Header from "./component/common/Header"
import telegramImg from "/src/image/telegram-svgrepo-com.svg"

function App() {


  return (
    <>
      <Header />
      <div>
        <div className="flex justify-between mx-4">
          <p>آموزش های جدید</p>
          <Link>دیدن همه</Link>
        </div>


      </div>

      <div className="snap-x overflow-x-scroll w-screen snap-mandatory ">

        <div className=" w-screen snap-start snap-always border-2 border-light-white rounded-md">
          <img src={telegramImg} className="w-full p-2 object-fill" alt="" />
          <h3 className="text-sm">آموزش برنامه نویسی</h3>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-chalkboard-user"></i>
            <p>حسین اینانلو</p>
          </div>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-clock"></i>
            <p>22 ساعت</p>
          </div>
        </div>

        <div className="w-screen snap-start snap-always border-2 border-light-white rounded-md">
          <img src={telegramImg} className="w-full p-2 object-fill" alt="" />
          <h3 className="text-sm">آموزش برنامه نویسی</h3>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-chalkboard-user"></i>
            <p>حسین اینانلو</p>
          </div>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-clock"></i>
            <p>22 ساعت</p>
          </div>
        </div>

        <div className="w-screen snap-start snap-always border-2 border-light-white rounded-md">
          <img src={telegramImg} className="w-full p-2 object-fill" alt="" />
          <h3 className="text-sm">آموزش برنامه نویسی</h3>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-chalkboard-user"></i>
            <p>حسین اینانلو</p>
          </div>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-clock"></i>
            <p>22 ساعت</p>
          </div>
        </div>

        <div className="w-screen snap-start snap-always border-2 border-light-white rounded-md">
          <img src={telegramImg} className="w-full p-2 object-fill" alt="" />
          <h3 className="text-sm">آموزش برنامه نویسی</h3>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-chalkboard-user"></i>
            <p>حسین اینانلو</p>
          </div>
          <div className="flex items-center gap-1 text-light-black text-xs">
            <i class="fa-solid fa-clock"></i>
            <p>22 ساعت</p>
          </div>
        </div>

      </div>
      <Footer />
    </>
  )
}

export default App
