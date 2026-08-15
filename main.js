const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const SHEDULE_CONFIG = {
	start_time : 7,
	end_time : 19,
	slot_min : 15,
	slot_main_class : "time_slot",
	slot_sel_class : "sel_slot"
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
let timeBar = document.querySelector(".time_bar");
let wkStartTime = SHEDULE_CONFIG.start_time* 60;
let wkEndTime = SHEDULE_CONFIG.end_time * 60;

let elapsedMinutes = 0;
let i = 0;
while(elapsedMinutes < wkEndTime - wkStartTime){
	let timeLabelElem = document.createElement("label");
	let hour = (wkStartTime + elapsedMinutes) / 60;
	let min = (wkStartTime + elapsedMinutes) - (60 * Math.floor(hour));
	timeLabelElem.textContent = `${Math.floor(hour)}:${String(min).padStart(2, "0")}`
	timeStr.appendChild(timeLabelElem);

	let slot = document.createElement("div");
	slot.classList.add(SHEDULE_CONFIG.slot_main_class);
	slot.dataset.slotIndex = i;
	timeBar.appendChild(slot);

	elapsedMinutes += SHEDULE_CONFIG.slot_min;
	i++;
}
const slots = document.querySelectorAll(`.${SHEDULE_CONFIG.slot_main_class}`);

let isSelecting = false;
let startIdx  = -1;
let currentIdx  = -1;
timeBar.addEventListener("pointerdown", (e) => {
	isSelecting = true;
	startIdx = Number(e.target.closest(`.${SHEDULE_CONFIG.slot_main_class}`).dataset.slotIndex);
	currentIdx = startIdx;
	setBackgroundColour(startIdx, currentIdx);
});
timeBar.addEventListener("pointermove", (e) => {
	if(isSelecting){
		currentIdx = Number(e.target.closest(`.${SHEDULE_CONFIG.slot_main_class}`).dataset.slotIndex);
		
		// 選択範囲を設定（規準を初回選択セルにして、そこから現在値を比較して選択範囲を計算可能にする）
		let selTopIdx = Math.min(startIdx, currentIdx);
		let selBtmIdx = Math.max(startIdx, currentIdx);
		
		setBackgroundColour(selTopIdx, selBtmIdx);
	}
});
timeBar.addEventListener("pointerup", (e) => {
	if(isSelecting){
		isSelecting = false;
	}
});

function setBackgroundColour(top, bottom){
	for(let i = 0; i < slots.length; i++){
		let slotIdx = Number(slots[i].dataset.slotIndex);
		if(slotIdx >= top && slotIdx <= bottom){
			slots[i].classList.add(SHEDULE_CONFIG.slot_sel_class);
		}
		else{
			slots[i].classList.remove(SHEDULE_CONFIG.slot_sel_class);
		}
	}
}