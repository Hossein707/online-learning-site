import { formatDistanceToNow, parseISO } from "date-fns-jalali";


const ShowTime = ({ timestamp }) => {

    let timeAgo = "";
    if (timestamp) {
        const date = parseISO(timestamp);
        const time = formatDistanceToNow(date);
        timeAgo = `${time} قبل`
    }

    return (
        <span className="creation-time absolute top-1 sm:top-2 left-1 sm:left-2 m-1 sm:m-3 group-hover:m-0 transition-all text-white bg-primary rounded-md p-1 sm:p-2">
            <i className="text-xs sm:text-base">{timeAgo}</i>
        </span>
    );
}

export default ShowTime;