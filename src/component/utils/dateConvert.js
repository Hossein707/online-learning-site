import { format, parseISO } from 'date-fns-jalali';

export const getCreationFullDate = (timestamp) => {
    const date = parseISO(timestamp);
    const time = format(date, "yyyy MMMM d");
    return time;
}