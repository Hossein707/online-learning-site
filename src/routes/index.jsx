import { createBrowserRouter } from "react-router";
import MainLayout from "../component/layout/MainLayout";
import CourseLayout from "../component/layout/CourseLayout";
import CourseArchive from "../component/course/CourseArchive";
import AdminLayout from "../component/admin/layout/AdminLayout";
import AdminHomePage from "../component/admin/pages/AdminHomePage";
import AdminCourseArchive from "../component/admin/pages/AdminCourseArchive";
// import CreateCourseForm from "../component/admin/forms/CreateCourseForm";
import CategorieForm from "../component/admin/forms/CategorieForm";
import AdminMasterArchive from "../component/admin/pages/AdminMasterArchive";
import CreateMasterForm from "../component/admin/forms/CreateMasterForm";
import EditMasterForm from "../component/admin/forms/EditMasterForm";
import CreateCourseForm from "../component/admin/forms/CreateCourseForm";
import EditCourseForm from "../component/admin/forms/EditCourseForm";
import SingleCategoriePage from "../component/categorie/SingleCategoriePage";
import CategoriePage from "../component/categorie/CategoriePage";
import MastersPage from "../component/master/MastersPage";
import SingleMasterPage from "../component/master/SingleMasterPage";
import SingleCoursePage from "../component/course/SingleCoursePage";
import UploadVideoForm from "../component/admin/forms/UploadVideoForm";
import NotFound from "../component/common/NotFound";
import Tag from "../component/tag/Tag";
import Error from './../component/error/Error';
import AdminError from "../component/error/AdminError";
import Login from "../component/user/Login";
import Register from "../component/user/Register";
import CartPage from "../component/cart/CartPage";
import UserPage from "../component/user/UserPage";


export const router = createBrowserRouter([

    {
        path: "/admin",
        element: <AdminLayout />,
        errorElement: <AdminError />,
        children: [
            {
                path: "",
                element: <AdminHomePage />,
            },
            {
                path: "courses",
                element: <AdminCourseArchive />,

            },

            {
                path: "create-course",
                element: <CreateCourseForm />
            }
            ,
            {
                path: "edit-course/:courseId",
                element: <EditCourseForm />
            }
            ,
            {
                path: "video-upload/:courseId",
                element: <UploadVideoForm />
            }
            ,
            // {
            //     path: "articles",
            //     element: <AdminArticleArchive />,
            // }
            // ,
            // {
            //     path: "create-article",
            //     element: <CreateArticleForm />
            // },
            // {
            //     path: "edit-article/:articleId",
            //     element: <EditArticleForm />
            // }
            // ,
            {
                path: "masters",
                element: <AdminMasterArchive />,
            }
            ,
            {
                path: "create-master",
                element: <CreateMasterForm />
            },
            {
                path: "edit-master/:masterId",
                element: <EditMasterForm />
            },
            {
                path: "create-categorie",
                element: <CategorieForm />
            }
        ]
    },

    {
        path: "/",
        element: <MainLayout />,
        errorElement: <Error />,
        children: [

        ]
    },
    {
        path: "*",
        element: <NotFound />
    }
    ,
    {
        path: "/",
        element: <CourseLayout />,
        errorElement: <Error />,
        children: [

            // {
            //     path: "articlearchive",
            //     element: <ArticleArchive />
            // }
            // ,
            // {
            //     path: "articles/:articleId",
            //     element: <SingleArticle />
            // },
            {
                path: "cart",
                element: <CartPage />
            },

            {
                path: "coursearchive",
                element: <CourseArchive />
            },
            {
                path: "courses/:courseId",
                element: <SingleCoursePage />
            },

            {
                path: "masters",
                element: <MastersPage />
            }
            ,
            {
                path: "masters/:masterId",
                element: <SingleMasterPage />
            }
            ,
            {
                path: "categoriePage",
                element: <CategoriePage />
            }
            ,
            {
                path: "categories/:categorieId",
                element: <SingleCategoriePage />
            }
            ,
            {
                path: "tags/*",
                element: <Tag />
            }
            ,
            {
                path: "login",
                element: <Login />
            }
            ,
            {
                path: "register",
                element: <Register />
            }
            ,
            {
                path: "user/:userId",
                element: <UserPage />
            }

        ]
    }


]);