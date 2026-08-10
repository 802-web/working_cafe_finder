const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

const today = new Date();
const month = today.getMonth() + 1;
const date = today.getDate();
const day = today.getDay();
 
const formattedDate = `${month}/${date}(${days[day]})`
console.log(formattedDate);
document.querySelector(".sch_header label").textContent 
= formattedDate;
