const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const SHEDULE_CONFIG = {
	start_time : 7,
	end_time : 19,
	slot_min : 15,
	slot_main_class : "time_slot",
	slot_sel_class : "sel_slot"
}

// 要素取得
const timeStr = document.querySelector(".time_str");
const timeBar = document.querySelector(".time_bar");
const taskDialog = document.querySelector(".task_dialog")
const taskTime = document.querySelector(".task_time")
const taskCancel = document.querySelector(".task_cancel")

const today = new Date();
const month = today.getMonth() + 1;
const date = today.getDate();
const day = today.getDay();
 
// 日にち表示設定
const formattedDate = `${month}/${date}(${days[day]})`
console.log(formattedDate);
document.querySelector(".sch_header label").textContent = formattedDate;

// 時間表示設定
let wkStartTime = SHEDULE_CONFIG.start_time* 60;
let wkEndTime = SHEDULE_CONFIG.end_time * 60;
let isSelecting = false;
let startIdx  = -1;
let currentIdx  = -1;
let i = 0;

while((i * SHEDULE_CONFIG.slot_min) < wkEndTime - wkStartTime){
	let timeLabelElem = document.createElement("label");
	timeLabelElem.textContent = formatTime(wkStartTime + (i * SHEDULE_CONFIG.slot_min))
	timeStr.appendChild(timeLabelElem);

	let slot = document.createElement("div");
	slot.classList.add(SHEDULE_CONFIG.slot_main_class);
	slot.dataset.slotIndex = i;
	timeBar.appendChild(slot);

	i++;
}
const slots = document.querySelectorAll(`.${SHEDULE_CONFIG.slot_main_class}`);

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

		// 表示内容を設定
		let selTopIdx = Math.min(startIdx, currentIdx);
		let selBtmIdx = Math.max(startIdx, currentIdx);

		// 開始時間を取得
		let startMin = wkStartTime + (selTopIdx * SHEDULE_CONFIG.slot_min);
		let endMin = wkStartTime + ((selBtmIdx+1) * SHEDULE_CONFIG.slot_min);

		formattedStartTime = formatTime(startMin);
		formattedEndTime = formatTime(endMin);
		console.log(formattedStartTime);
		console.log(formattedEndTime);
		
		taskTime.textContent = `${formattedStartTime} ～ ${formattedEndTime}`
		taskDialog.showModal();
	}
});

taskCancel.addEventListener("click", ()=>{
	resetSetting();
	taskDialog.close();
});

function setBackgroundColour(top, bottom){
	for(const slot of slots){
		let slotIdx = Number(slot.dataset.slotIndex);
		if(slotIdx >= top && slotIdx <= bottom){
			slot.classList.add(SHEDULE_CONFIG.slot_sel_class);
		}
		else{
			slot.classList.remove(SHEDULE_CONFIG.slot_sel_class);
		}
	}
}

function formatTime(totalMin){
	let hour = (totalMin) / 60;
	let min = (totalMin) - (60 * Math.floor(hour));
	return `${Math.floor(hour)}:${String(min).padStart(2, "0")}`;
}

function resetSetting(){
	startIdx  = -1;
	currentIdx  = -1;
	for(const slot of slots){
		slot.classList.remove(SHEDULE_CONFIG.slot_sel_class);
	}
}