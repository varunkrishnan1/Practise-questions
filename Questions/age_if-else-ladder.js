const age = (num) => {
    if (num > 60) {
        return "Overaged";  
    } else if (num >= 18) {
        return "Adult";
    } else if (num >= 13) {  
        return "Teen";
    } else if (num >= 0) {   
        return "Child";
    } else {
        return "Invalid age"; 
    }
};


console.log(age(40));   
  
  