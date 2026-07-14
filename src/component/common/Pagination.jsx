import { range } from "lodash";

const Pagination = ({ totalCourse, currentPage, perPage, onPageChange }) => {
    const pageCount = Math.ceil(totalCourse / perPage);
    const nextPage = currentPage + 1;
    const previousPage = currentPage - 1;
    const hasNextPage = perPage * currentPage < totalCourse;
    const hasPreviousPage = currentPage > 1;
    const lastPage = Math.ceil(totalCourse / perPage)


    if (pageCount === 1) return null;


    const pages = range(1, pageCount + 1);

    const prevBtn = () => {
        if (currentPage > 1) {
            onPageChange(--currentPage)
        }

    }

    const nextBtn = () => {
        if (currentPage < pages.length) {
            onPageChange(++currentPage)
        }

    }

    return (

        totalCourse > 0
            ?

            < div className="w-full flex items-center justify-center mb-4 mt-4" >
                <div className="flex items-center text-base sm:text-lg bg-light-bg text-light-black p-1 sm:p-2 rounded-md dark:bg-light-bg2">
                    <button onMouseDown={prevBtn}><span className="text-primary text-xl sm:text-2xl fa fa-arrow-circle-right dark:text-dark-bg"></span></button>
                    <ul className="py-0 px-2">

                        {currentPage !== 1 && previousPage !== 1 ? <li className="inline-block my-0 mx-2 size-5 sm:size-6 rounded text-center hover:cursor-pointer " onClick={() => onPageChange(1)}>1</li> : null}
                        {hasPreviousPage ? <li className="inline-block my-0 mx-2 size-5 sm:size-6 rounded text-center hover:cursor-pointer link" onClick={() => onPageChange(previousPage)}>{previousPage}</li> : null}
                        <li className="inline-block my-0 mx-2 size-5 sm:size-6 rounded text-center hover:cursor-pointer link active" onClick={() => onPageChange(currentPage)}>{currentPage}</li>
                        {hasNextPage ? <li className="inline-block my-0 mx-2 size-5 sm:size-6 rounded text-center hover:cursor-pointer link" onClick={() => onPageChange(nextPage)}>{nextPage}</li> : null}
                        {lastPage !== currentPage && nextPage !== lastPage ? <li className="inline-block my-0 mx-2 size-5 sm:size-6 rounded text-center hover:cursor-pointer link" onClick={() => onPageChange(lastPage)}>{lastPage}</li> : null}


                    </ul>
                    <button onMouseDown={nextBtn}><span className="text-primary text-xl sm:text-2xl fa fa-arrow-circle-left dark:text-dark-bg"></span></button>
                </div>
            </div>

            :
            null









    )
};

export default Pagination;
