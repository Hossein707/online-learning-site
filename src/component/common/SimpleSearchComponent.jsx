const SimpleSearchComponent = ({query,SearchFunc}) => {
    return (
                <div className="relative mx-auto w-4/5">
                    <input className="px-3 py-2 text-sm border-2 w-full rounded-lg mx-auto focus-visible:outline-primary dark:focus:outline-light-black dark:bg-light-bg2" type="text" placeholder="عنوان مورد نظر را وارد کنید" value={query.text} onChange={SearchFunc} />
                    <i className="fa-solid fa-search absolute text-light-dark text-lg left-2 top-1/2 -translate-y-1/2 hover:cursor-pointer"></i>
                </div>
    );
}

export default SimpleSearchComponent;