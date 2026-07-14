import Categorie from "./Categorie";


const Categories = ({ categories }) => {



    return (
        <div className="flex flex-wrap gap-5 lg:gap-10 justify-center sm:justify-start">
            {categories.length > 0
                ? categories.map((categorie, index) => (
                    <Categorie key={index} categorie={categorie} />
                ))
                : <h2 className="dark:text-dark-text">موردی یافت نشد</h2>
            }
        </div>



    );
}

export default Categories;