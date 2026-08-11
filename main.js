const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const SHEDULE_CONFIG = {
	start_time : 7,
	end_time : 19,
	slot_min : 15
}

const today = new Date();
const month = today.getMonth() + 1;
const date = today.getDate();
const day = today.getDay();
 
// 日にち表示設定
const formattedDate = `${month}/${date}(${days[day]})`
console.log(formattedDate);
document.querySelector(".sch_header label").textContent = formattedDate;

// 時間表示設定

let timeStr = document.querySelector(".time_str");
let wkStartTime = SHEDULE_CONFIG.start_time* 60;
let wkEndTime = SHEDULE_CONFIG.end_time * 60;

let i = 0;
while(i < wkEndTime - wkStartTime){
	let timeLabelElem = document.createElement("label");
	let hour = (wkStartTime + i) / 60;
	let min = (wkStartTime + i) - (60 * Math.floor(hour));
	console.log((60 * Math.floor(hour)));
	timeLabelElem.textContent = `${Math.floor(hour)}:${String(min).padStart(2, "0")}`
	timeStr.appendChild(timeLabelElem);
	i += SHEDULE_CONFIG.slot_min;
}