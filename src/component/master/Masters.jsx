import Master from "./Master"

const Masters = ({masters}) => {
    return (
         <div className="flex flex-wrap gap-2 md:gap-5 lg:gap-10 justify-center sm:justify-start">
            {masters.length > 0
                ? masters.map((master, index) => (
                    <Master key={index} master={master} />
                ))
                : <h2 className="dark:text-dark-text">موردی یافت نشد</h2>
            }
        </div>
    )
}

export default Masters