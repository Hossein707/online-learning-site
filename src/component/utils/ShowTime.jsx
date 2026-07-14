import { formatDistanceToNow, parseISO } from "date-fns-jalali";


const ShowTime = ({ timestamp }) => {

    let timeAgo = "";
    if (timestamp) {
        const date = parseISO(timestamp);
        const time = formatDistanceToNow(date);
        timeAgo = `${time} قبل`
    }

    return (
        <span className="creation-time">
            <i>{timeAgo}</i>
        </span>
    );
}

export default ShowTime;