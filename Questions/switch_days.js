const switch1 = (day) => {
    switch (day) {
        case "Monday":
            return "Monday";  
        case "Tuesday":
            return "Tuesday";
        case "Wednesday":
            return "Wednesday";
        case "Thursday":  
            return "Thursday";
        case "Friday":
            return "Friday";
        case "Saturday":
            return "Saturday";
        case "Sunday":
            return "Sunday";
        default:
            return "Invalid day";
    }
}

console.log(switch1("Monday"))