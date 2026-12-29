// 본인의 Google Apps Script 웹 앱 URL
const API_URL = "https://script.google.com/macros/s/AKfycbwkMeQXHZH5qLo00-DUYI-o6f5nCrI4uJDQA4iaCD9RCO94HDVLArqDl_GcekpJGytEQQ/exec";

// 1. 구글 시트에서 데이터 불러오기 (페이지 열릴 때 실행)
async function loadFromSheet() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    // data.events (일정 목록), data.todos (장보기 목록)을 화면에 반영
    if (Array.isArray(data.events)) events = data.events;
    if (Array.isArray(data.todos)) todos = data.todos;
    renderAll(); // 화면 다시 그리기 함수
  } catch (err) {
    console.error("불러오기 실패:", err);
  }
}

// 2. 구글 시트에 데이터 저장하기 (일정/체크리스트 변경 시마다 실행)
async function saveToSheet() {
  try {
    const payload = JSON.stringify({ events, todos });
    await fetch(API_URL, {
      method: "POST",
      // Google Apps Script CORS 우회를 위해 text/plain 사용
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload,
    });
  } catch (err) {
    console.error("저장 실패:", err);
  }
}