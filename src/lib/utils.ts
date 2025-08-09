import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function convertTimestamptoTime(unixTimestamp: number) {
    const timestamp = unixTimestamp;;

    // Convert to milliseconds and then create a new Date object
    const dateObj = new Date(timestamp * 1000);

    // Create a formatter for the desired locale and options
    const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "IST"
    };
    const formatter = new Intl.DateTimeFormat('en-US', options);

    // Format the date object to extract the time
    const formattedTime = formatter.format(dateObj);

    return formattedTime;
}
