import { format } from "date-fns";

const formattedDate = (date) => format(new Date(date), "dd-MM-yyyy");

export default formattedDate;
