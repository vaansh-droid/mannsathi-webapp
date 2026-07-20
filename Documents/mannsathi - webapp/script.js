// ===============================
// BOTTOM NAVIGATION (GLOBAL)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const navItems = document.querySelectorAll(".nav-item");
  const currentPage = window.location.pathname.split("/").pop();

  navItems.forEach(item => {
    const target = item.dataset.page;

    if (target === currentPage) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }

    item.addEventListener("click", () => {
      if (target && target !== currentPage) {
        window.location.href = target;
      }
    });
  });
});

// ===============================
// CHAT LOGIC
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  const companionName = localStorage.getItem("companionName") || "Sathi";
  chatMessages.innerHTML = "";

  addAIMessage(
    `Hey! I'm <strong>${companionName}</strong> 🌸<br>
     I'm here to listen. Batao, aaj kaisa lag raha hai?`
  );
});

function addAIMessage(text) {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  const msg = document.createElement("div");
  msg.className = "ai-msg";
  msg.innerHTML = text;

  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addUserMessage(text) {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  const msg = document.createElement("div");
  msg.className = "user-msg";
  msg.textContent = text;

  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("chatInput");
  if (!input || !input.value.trim()) return;

  const userText = input.value.trim();
  input.value = "";

  addUserMessage(userText);
  showTyping();

  const companionName = localStorage.getItem("companionName") || "Sathi";

  try {
    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userText,
        companionName: companionName
      })
    });

    const data = await response.json();
    hideTyping();

    if (data.reply) {
      addAIMessage(data.reply);
    } else {
      addAIMessage("🌱 I'm here with you. Tell me more.");
    }

  } catch (error) {
    hideTyping();
    addAIMessage("⚠️ I'm having trouble connecting. Please try again.");
    console.error(error);
  }
}

function showTyping() {
  const chatMessages = document.getElementById("chatMessages");
  if (!chatMessages) return;

  const typing = document.createElement("div");
  typing.id = "typing";
  typing.className = "typing";
  typing.textContent = "Sathi is typing…";

  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
  const typing = document.getElementById("typing");
  if (typing) typing.remove();
}

// ===============================
// MOOD + CALENDAR LOGIC
// ===============================
const moodEmojis = document.querySelectorAll(".mood-emoji");
const moodLabel = document.getElementById("moodLabel");
const saveBtn = document.getElementById("saveMoodBtn");
const noteInput = document.getElementById("moodNote");
const calendarGrid = document.getElementById("calendarGrid");
const calendarTitle = document.getElementById("calendarTitle");
const weeklyAverageBox = document.getElementById("weeklyAverage");

const labels = {
  1: "Very Sad",
  2: "Sad",
  3: "Okay",
  4: "Good",
  5: "Great"
};

const emojiMap = {
  1: "😢",
  2: "😔",
  3: "😐",
  4: "😊",
  5: "😁"
};

let selectedMood = null;
const today = new Date().toISOString().split("T")[0];
let moodData = JSON.parse(localStorage.getItem("moodData")) || {};

// ===============================
// LOAD TODAY MOOD
// ===============================
if (moodData[today]) {
  selectedMood = moodData[today].mood;
  if (moodLabel) moodLabel.textContent = labels[selectedMood];
  if (noteInput) noteInput.value = moodData[today].note || "";
  if (saveBtn) saveBtn.textContent = "Update Today's Mood";

  moodEmojis.forEach(e => {
    if (e.dataset.value == selectedMood) e.classList.add("selected");
  });
}

// ===============================
// SELECT MOOD
// ===============================
moodEmojis.forEach(emoji => {
  emoji.addEventListener("click", () => {
    moodEmojis.forEach(e => e.classList.remove("selected"));
    emoji.classList.add("selected");
    selectedMood = emoji.dataset.value;
    if (moodLabel) moodLabel.textContent = labels[selectedMood];
  });
});

// ===============================
// SAVE / UPDATE MOOD
// ===============================
if (saveBtn) {
  saveBtn.addEventListener("click", () => {
    if (!selectedMood) {
      alert("Please select a mood 😊");
      return;
    }

    moodData[today] = {
      mood: Number(selectedMood),
      note: noteInput ? noteInput.value : ""
    };

    localStorage.setItem("moodData", JSON.stringify(moodData));
    saveBtn.textContent = "Update Today's Mood";

    renderCalendar();
    updateWeeklyAverage();
  });
}

// ===============================
// CALENDAR RENDER (FIXED)
// ===============================
function renderCalendar() {
  if (!calendarGrid || !calendarTitle) return;

  calendarGrid.innerHTML = "";

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();

  const monthNames = [
    "January","February","March","April","May","June ", "July","August","September","October","November","December"
  ];

  calendarTitle.textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  ["Su","Mo","Tu","We","Th","Fr","Sa"].forEach(d => {
    const head = document.createElement("div");
    head.className = "calendar-head";
    head.textContent = d;
    calendarGrid.appendChild(head);
  });

  for (let i = 0; i < firstDay; i++) {
    calendarGrid.appendChild(document.createElement("div"));
  }

  for (let d = 1; d <= totalDays; d++) {
    const day = document.createElement("div");
    day.className = "calendar-day";

    const key = `${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;

    if (moodData[key]) {
      day.textContent = emojiMap[moodData[key].mood];
      day.classList.add("has-mood");
    } else {
      day.textContent = d;
    }

    calendarGrid.appendChild(day);
  }
}

// ===============================
// WEEKLY AVERAGE (FIXED)
// ===============================
function updateWeeklyAverage() {
  if (!weeklyAverageBox) return;

  const now = new Date();
  let sum = 0, count = 0;

  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(now.getDate() - i);
    const key = d.toISOString().split("T")[0];

    if (moodData[key]) {
      sum += moodData[key].mood;
      count++;
    }
  }

  weeklyAverageBox.innerHTML =
    count > 0
      ? `✨ <strong>Your average mood this week:</strong> ${(sum / count).toFixed(1)}/5 — You're doing well 🌱`
      : `✨ <strong>Your average mood this week:</strong> —`;
}

// INIT
renderCalendar();
updateWeeklyAverage();

// ===============================
// JOURNAL (GOOGLE KEEP STYLE)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("journalInput");
  const saveBtn = document.getElementById("saveNoteBtn");
  const list = document.getElementById("notesList");

  if (!input || !saveBtn || !list) return;

  let notes = JSON.parse(localStorage.getItem("journalNotes")) || [];
  let editingId = null;

  renderNotes();

  saveBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) return;

    if (editingId) {
      notes = notes.map(n =>
        n.id === editingId ? { ...n, text } : n
      );
      editingId = null;
      saveBtn.textContent = "Save";
    } else {
      notes.unshift({
        id: Date.now(),
        text,
        createdAt: Date.now()
      });
    }

    localStorage.setItem("journalNotes", JSON.stringify(notes));
    input.value = "";
    renderNotes();
  });

  function renderNotes() {
    list.innerHTML = "";

    if (notes.length === 0) {
      const empty = document.createElement("div");
      empty.className = "card";
      empty.style.opacity = "0.7";
      empty.innerHTML = "📖 Write your first note. It stays on your device.";
      list.appendChild(empty);
      return;
    }

    notes.forEach(note => {
      const card = document.createElement("div");
      card.className = "card";

      const date = new Date(note.createdAt).toLocaleString();

      card.innerHTML = `
        <div style="font-size:12px;opacity:0.6;margin-bottom:6px;">
          ${date}
        </div>
        <div style="white-space:pre-wrap;margin-bottom:10px;">
          ${note.text}
        </div>
        <div style="display:flex;gap:10px;">
          <button class="secondary-btn">Edit</button>
          <button class="secondary-btn">Delete</button>
        </div>
      `;

      const [editBtn, delBtn] = card.querySelectorAll("button");

      editBtn.onclick = () => {
        input.value = note.text;
        editingId = note.id;
        saveBtn.textContent = "Update";
        input.focus();
      };

      delBtn.onclick = () => {
        notes = notes.filter(n => n.id !== note.id);
        localStorage.setItem("journalNotes", JSON.stringify(notes));
        renderNotes();
      };

      list.appendChild(card);
    });
  }
});
