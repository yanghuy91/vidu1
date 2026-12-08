/**
 * =========================================================================
 * EDUCLASS - APP QUẢN LÝ LỚP HỌC & HỌC SINH (DUC PHO)
 * =========================================================================
 */

// 35 Học sinh mẫu khởi tạo
const DEFAULT_STUDENTS = [
  { id: "HS01", name: "Nguyễn Tuấn Anh", gender: "Nam", group: "Tổ 1", role: "Lớp trưởng", points: 100, stars: 15 },
  { id: "HS02", name: "Trần Thị Mai Anh", gender: "Nữ", group: "Tổ 1", role: "Lớp phó học tập", points: 98, stars: 12 },
  { id: "HS03", name: "Lê Hoàng Bách", gender: "Nam", group: "Tổ 1", role: "Tổ trưởng", points: 96, stars: 9 },
  { id: "HS04", name: "Phạm Ngọc Bảo", gender: "Nam", group: "Tổ 1", role: "Thành viên", points: 95, stars: 7 },
  { id: "HS05", name: "Hoàng Minh Châu", gender: "Nữ", group: "Tổ 1", role: "Thành viên", points: 99, stars: 14 },
  { id: "HS06", name: "Vũ Quốc Cường", gender: "Nam", group: "Tổ 1", role: "Thành viên", points: 92, stars: 5 },
  { id: "HS07", name: "Đặng Thùy Dung", gender: "Nữ", group: "Tổ 1", role: "Thành viên", points: 97, stars: 10 },
  { id: "HS08", name: "Bùi Tiến Đạt", gender: "Nam", group: "Tổ 1", role: "Thành viên", points: 94, stars: 6 },
  { id: "HS09", name: "Đỗ Khánh Đan", gender: "Nữ", group: "Tổ 1", role: "Thành viên", points: 99, stars: 13 },

  { id: "HS10", name: "Ngô Quang Hải", gender: "Nam", group: "Tổ 2", role: "Lớp phó văn thể", points: 98, stars: 11 },
  { id: "HS11", name: "Dương Thu Hằng", gender: "Nữ", group: "Tổ 2", role: "Tổ trưởng", points: 97, stars: 10 },
  { id: "HS12", name: "Lý Gia Hưng", gender: "Nam", group: "Tổ 2", role: "Thành viên", points: 93, stars: 6 },
  { id: "HS13", name: "Phan Mỹ Huyền", gender: "Nữ", group: "Tổ 2", role: "Thành viên", points: 96, stars: 8 },
  { id: "HS14", name: "Trịnh Khang Kiệt", gender: "Nam", group: "Tổ 2", role: "Thành viên", points: 91, stars: 4 },
  { id: "HS15", name: "Mai Trúc Linh", gender: "Nữ", group: "Tổ 2", role: "Thành viên", points: 100, stars: 16 },
  { id: "HS16", name: "Hồ Nhật Long", gender: "Nam", group: "Tổ 2", role: "Thành viên", points: 94, stars: 7 },
  { id: "HS17", name: "Võ Thảo My", gender: "Nữ", group: "Tổ 2", role: "Thành viên", points: 98, stars: 11 },
  { id: "HS18", name: "Đinh Trọng Nam", gender: "Nam", group: "Tổ 2", role: "Thành viên", points: 95, stars: 8 },

  { id: "HS19", name: "Lâm Yến Nhi", gender: "Nữ", group: "Tổ 3", role: "Lớp phó lao động", points: 97, stars: 12 },
  { id: "HS20", name: "Quách Đại Nghĩa", gender: "Nam", group: "Tổ 3", role: "Tổ trưởng", points: 96, stars: 9 },
  { id: "HS21", name: "Tạ Kim Oanh", gender: "Nữ", group: "Tổ 3", role: "Thành viên", points: 95, stars: 7 },
  { id: "HS22", name: "Cao Hoài Phong", gender: "Nam", group: "Tổ 3", role: "Thành viên", points: 93, stars: 5 },
  { id: "HS23", name: "Phùng Lệ Quyên", gender: "Nữ", group: "Tổ 3", role: "Thành viên", points: 99, stars: 14 },
  { id: "HS24", name: "Đoàn Minh Sang", gender: "Nam", group: "Tổ 3", role: "Thành viên", points: 94, stars: 6 },
  { id: "HS25", name: "Trương Thảo Tiên", gender: "Nữ", group: "Tổ 3", role: "Thành viên", points: 98, stars: 10 },
  { id: "HS26", name: "Lưu Quốc Thịnh", gender: "Nam", group: "Tổ 3", role: "Thành viên", points: 92, stars: 4 },

  { id: "HS27", name: "Huỳnh Thanh Tùng", gender: "Nam", group: "Tổ 4", role: "Tổ trưởng", points: 96, stars: 8 },
  { id: "HS28", name: "Bạch Phương Uyên", gender: "Nữ", group: "Tổ 4", role: "Thành viên", points: 99, stars: 15 },
  { id: "HS29", name: "Nghiêm Tuấn Vũ", gender: "Nam", group: "Tổ 4", role: "Thành viên", points: 95, stars: 7 },
  { id: "HS30", name: "Thạch Cẩm Vân", gender: "Nữ", group: "Tổ 4", role: "Thành viên", points: 97, stars: 11 },
  { id: "HS31", name: "Phạm Xuân Vĩnh", gender: "Nam", group: "Tổ 4", role: "Thành viên", points: 94, stars: 6 },
  { id: "HS32", name: "Châu Ngọc Vy", gender: "Nữ", group: "Tổ 4", role: "Thành viên", points: 98, stars: 12 },
  { id: "HS33", name: "Tô Minh Trí", gender: "Nam", group: "Tổ 4", role: "Thành viên", points: 93, stars: 5 },
  { id: "HS34", name: "La Tuyết Mai", gender: "Nữ", group: "Tổ 4", role: "Thành viên", points: 97, stars: 9 },
  { id: "HS35", name: "Đào Quang Dũng", gender: "Nam", group: "Tổ 4", role: "Thành viên", points: 95, stars: 7 }
];

const DEFAULT_DUTY = [
  { day: "Thứ 2", group: "Tổ 1", task: "Quét lớp, lau bảng & gom rác", rating: "Xuất sắc" },
  { day: "Thứ 3", group: "Tổ 2", task: "Lau bàn ghế, giặt khăn lau bảng", rating: "Tốt" },
  { day: "Thứ 4", group: "Tổ 3", task: "Chăm sóc bồn hoa & vệ sinh hành lang", rating: "Tốt" },
  { day: "Thứ 5", group: "Tổ 4", task: "Quét lớp, kiểm tra thiết bị quạt/đèn", rating: "Tốt" },
  { day: "Thứ 6", group: "Cả Lớp", task: "Tổng vệ sinh cuối tuần toàn diện", rating: "Xuất sắc" }
];

// App State
let state = {
  students: JSON.parse(localStorage.getItem('edu_students')) || DEFAULT_STUDENTS,
  attendance: JSON.parse(localStorage.getItem('edu_attendance')) || {},
  disciplineLog: JSON.parse(localStorage.getItem('edu_discipline')) || [],
  dutySchedule: JSON.parse(localStorage.getItem('edu_duty')) || DEFAULT_DUTY,
  googleScriptUrl: localStorage.getItem('edu_google_url') || '',
  dailyNote: localStorage.getItem('edu_daily_note') || ''
};

// =========================================================================
// KHỞI TẠO ỨNG DỤNG
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  initDateInput();
  renderDashboard();
  renderStudentsTable();
  renderAttendance();
  renderDisciplineLog();
  renderDutyWeek();
  initMysteryBoxes();
  initWheelCanvas();

  document.getElementById('googleScriptUrlInput').value = state.googleScriptUrl;
  document.getElementById('dailyNoteText').value = state.dailyNote;
  updateSyncStatusBadge();
});

function saveState() {
  localStorage.setItem('edu_students', JSON.stringify(state.students));
  localStorage.setItem('edu_attendance', JSON.stringify(state.attendance));
  localStorage.setItem('edu_discipline', JSON.stringify(state.disciplineLog));
  localStorage.setItem('edu_duty', JSON.stringify(state.dutySchedule));
  localStorage.setItem('edu_google_url', state.googleScriptUrl);
  localStorage.setItem('edu_daily_note', state.dailyNote);
}

function updateSyncStatusBadge() {
  const badge = document.getElementById('syncStatusBadge');
  if (state.googleScriptUrl && state.googleScriptUrl.startsWith('http')) {
    badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    badge.innerText = 'Google Sheet Đã Kết Nối';
  } else {
    badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30';
    badge.innerText = 'Offline Local';
  }
}

// =========================================================================
// CHUYỂN TAB ĐIỀU HƯỚNG
// =========================================================================
function switchTab(tabId) {
  // Hide all contents
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.getElementById(`tab-${tabId}`).classList.add('active');

  // Update nav buttons
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('bg-indigo-800', 'text-white', 'shadow-sm');
    btn.classList.add('text-indigo-200');
  });
  const activeBtn = document.getElementById(`nav-${tabId}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-indigo-800', 'text-white', 'shadow-sm');
    activeBtn.classList.remove('text-indigo-200');
  }

  // Update header titles
  const titles = {
    dashboard: ["Tổng Quan Lớp Học", "Năm học 2026 - 2027 • Lớp chủ nhiệm Đức Phổ"],
    students: ["Danh Sách Học Sinh", "Quản lý thông tin, phân tổ và chức vụ học sinh"],
    attendance: ["Điểm Danh & Chuyên Cần", "Theo dõi có mặt, đi trễ, nghỉ học có phép/không phép"],
    discipline: ["Nội Quy & Thi Đua", "Cộng/Trừ điểm rèn luyện và vinh danh học sinh"],
    duty: ["Lao Động & Trực Nhật", "Lịch phân công trực nhật và vệ sinh lớp học"],
    games: ["Trò Chơi Lớp Học", "Vòng quay may mắn, hộp quà bí mật và chia nhóm"],
    settings: ["Cài Đặt & Đồng Bộ", "Kết nối Google Sheet 2 chiều qua Google Apps Script"]
  };
  if (titles[tabId]) {
    document.getElementById('pageTitle').innerText = titles[tabId][0];
    document.getElementById('pageSubtitle').innerText = titles[tabId][1];
  }

  if (tabId === 'dashboard') renderDashboard();
  if (tabId === 'students') renderStudentsTable();
  if (tabId === 'games') drawWheel();
}

// =========================================================================
// 1. TỔNG QUAN (DASHBOARD)
// =========================================================================
function renderDashboard() {
  const total = state.students.length;
  const boys = state.students.filter(s => s.gender === 'Nam').length;
  const girls = total - boys;

  document.getElementById('statTotalStudents').innerText = total;
  document.getElementById('statGenderRatio').innerText = `${boys} Nam • ${girls} Nữ`;

  // Chuyên cần hôm nay
  const todayStr = getTodayDateStr();
  const todayAtt = state.attendance[todayStr] || {};
  let presentCount = 0;
  state.students.forEach(s => {
    const status = todayAtt[s.id]?.status || 'present';
    if (status === 'present') presentCount++;
  });
  const rate = total > 0 ? Math.round((presentCount / total) * 100) : 100;
  document.getElementById('statAttendanceRate').innerText = `${rate}%`;
  document.getElementById('statAbsentSummary').innerText = `Có mặt: ${presentCount}/${total}`;

  // Điểm TB
  const avgPoints = total > 0 ? (state.students.reduce((acc, s) => acc + s.points, 0) / total).toFixed(1) : 0;
  document.getElementById('statAvgPoints').innerText = avgPoints;

  // Top 5 học sinh
  const topList = [...state.students].sort((a, b) => b.points - a.points || b.stars - a.stars).slice(0, 5);
  const tbody = document.getElementById('topStudentsTableBody');
  tbody.innerHTML = '';
  topList.forEach((s, idx) => {
    const medals = ['🥇', '🥈', '🥉', '4', '5'];
    tbody.innerHTML += `
      <tr class="hover:bg-slate-50 transition">
        <td class="py-2.5 font-bold text-center text-sm">${medals[idx]}</td>
        <td class="py-2.5 font-bold text-slate-800">${s.name} <span class="text-[11px] text-slate-400 font-normal">(${s.role})</span></td>
        <td class="py-2.5 text-xs text-slate-500">${s.group}</td>
        <td class="py-2.5 text-center font-bold text-amber-500">⭐ ${s.stars}</td>
        <td class="py-2.5 text-right font-black text-indigo-600">${s.points}đ</td>
      </tr>
    `;
  });
}

function saveDailyNote() {
  state.dailyNote = document.getElementById('dailyNoteText').value;
  saveState();
  playAudioBeep(520, 0.1);
  alert('Đã lưu ghi chú nhắc nhở thành công!');
}

// =========================================================================
// 2. DANH SÁCH HỌC SINH
// =========================================================================
function renderStudentsTable(filteredList = null) {
  const list = filteredList || state.students;
  const tbody = document.getElementById('studentTableBody');
  tbody.innerHTML = '';

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" class="text-center py-8 text-slate-400">Không tìm thấy học sinh nào.</td></tr>`;
    return;
  }

  list.forEach((s, idx) => {
    tbody.innerHTML += `
      <tr class="hover:bg-slate-50/80 transition">
        <td class="p-3 text-center text-slate-400 font-semibold text-xs">${idx + 1}</td>
        <td class="p-3 font-bold text-slate-800">${s.name}</td>
        <td class="p-3 text-xs"><span class="px-2 py-0.5 rounded-full ${s.gender === 'Nam' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'} font-semibold">${s.gender}</span></td>
        <td class="p-3 text-xs text-slate-600 font-medium">${s.group}</td>
        <td class="p-3 text-xs text-slate-500">${s.role || 'Thành viên'}</td>
        <td class="p-3 text-center font-black ${s.points >= 95 ? 'text-emerald-600' : s.points >= 80 ? 'text-amber-600' : 'text-rose-600'}">${s.points}đ</td>
        <td class="p-3 text-center font-bold text-amber-500">⭐ ${s.stars}</td>
        <td class="p-3 text-right">
          <div class="flex items-center justify-end gap-1.5">
            <button onclick="quickAddPoints('${s.id}', 1)" title="+1 Điểm" class="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded text-xs font-bold">+1</button>
            <button onclick="quickAddPoints('${s.id}', -1)" title="-1 Điểm" class="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded text-xs font-bold">-1</button>
            <button onclick="deleteStudent('${s.id}')" title="Xóa học sinh" class="p-1 hover:bg-slate-100 text-slate-400 hover:text-rose-600 rounded text-xs">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  });
}

function filterStudents() {
  const keyword = document.getElementById('studentSearchInput').value.toLowerCase();
  const group = document.getElementById('filterGroupSelect').value;

  const filtered = state.students.filter(s => {
    const matchName = s.name.toLowerCase().includes(keyword) || s.group.toLowerCase().includes(keyword);
    const matchGroup = group === 'all' || s.group === group;
    return matchName && matchGroup;
  });

  renderStudentsTable(filtered);
}

function openAddStudentModal() {
  document.getElementById('addStudentModal').classList.remove('hidden');
}

function handleSaveNewStudent(e) {
  e.preventDefault();
  const name = document.getElementById('newStudentName').value.trim();
  const gender = document.getElementById('newStudentGender').value;
  const group = document.getElementById('newStudentGroup').value;
  const role = document.getElementById('newStudentRole').value.trim() || 'Thành viên';

  if (!name) return;

  const newId = "HS" + String(state.students.length + 1).padStart(2, '0');
  state.students.push({
    id: newId,
    name: name,
    gender: gender,
    group: group,
    role: role,
    points: 100,
    stars: 5
  });

  saveState();
  renderStudentsTable();
  renderDashboard();
  initWheelCanvas();
  closeModal('addStudentModal');
  document.getElementById('newStudentName').value = '';
  playAudioBeep(600, 0.1);
}

function deleteStudent(id) {
  const student = state.students.find(s => s.id === id);
  if (!student) return;
  if (confirm(`Bạn có chắc muốn xóa học sinh "${student.name}" khỏi danh sách?`)) {
    state.students = state.students.filter(s => s.id !== id);
    saveState();
    renderStudentsTable();
    renderDashboard();
    initWheelCanvas();
  }
}

function openImportModal() {
  document.getElementById('importModal').classList.remove('hidden');
}

function handleImportStudents() {
  const text = document.getElementById('importNamesTextarea').value.trim();
  if (!text) return;
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

  lines.forEach((line, idx) => {
    const id = "HS" + String(state.students.length + 1).padStart(2, '0');
    // Phân đều vào 4 tổ
    const groupNum = (idx % 4) + 1;
    state.students.push({
      id: id,
      name: line,
      gender: "Nam",
      group: `Tổ ${groupNum}`,
      role: "Thành viên",
      points: 100,
      stars: 5
    });
  });

  saveState();
  renderStudentsTable();
  renderDashboard();
  initWheelCanvas();
  closeModal('importModal');
  document.getElementById('importNamesTextarea').value = '';
  alert(`Đã nhập thành công ${lines.length} học sinh!`);
}

// =========================================================================
// 3. ĐIỂM DANH & CHUYÊN CẦN
// =========================================================================
function initDateInput() {
  document.getElementById('attendanceDateInput').value = getTodayDateStr();
}

function getTodayDateStr() {
  const d = new Date();
  return d.toISOString().split('T')[0];
}

function loadAttendanceForDate() {
  renderAttendance();
}

function renderAttendance() {
  const dateStr = document.getElementById('attendanceDateInput').value || getTodayDateStr();
  if (!state.attendance[dateStr]) {
    state.attendance[dateStr] = {};
  }
  const dayRecords = state.attendance[dateStr];
  const container = document.getElementById('attendanceCardsContainer');
  container.innerHTML = '';

  state.students.forEach(s => {
    const status = dayRecords[s.id]?.status || 'present';
    container.innerHTML += `
      <div class="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <div class="font-bold text-xs text-slate-800">${s.name}</div>
          <div class="text-[11px] text-slate-400">${s.group} • ${s.role}</div>
        </div>
        <div class="flex items-center gap-1">
          <button onclick="setAttendanceStatus('${s.id}', 'present')" class="px-2 py-1 rounded-lg text-xs font-bold transition ${status === 'present' ? 'bg-emerald-600 text-white shadow' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}">Có mặt</button>
          <button onclick="setAttendanceStatus('${s.id}', 'late')" class="px-2 py-1 rounded-lg text-xs font-bold transition ${status === 'late' ? 'bg-amber-500 text-white shadow' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}">Trễ</button>
          <button onclick="setAttendanceStatus('${s.id}', 'excused')" class="px-2 py-1 rounded-lg text-xs font-bold transition ${status === 'excused' ? 'bg-blue-600 text-white shadow' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}">Phép</button>
          <button onclick="setAttendanceStatus('${s.id}', 'absent')" class="px-2 py-1 rounded-lg text-xs font-bold transition ${status === 'absent' ? 'bg-rose-600 text-white shadow' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}">Không phép</button>
        </div>
      </div>
    `;
  });
}

function setAttendanceStatus(studentId, status) {
  const dateStr = document.getElementById('attendanceDateInput').value;
  if (!state.attendance[dateStr]) state.attendance[dateStr] = {};
  state.attendance[dateStr][studentId] = { status: status };
  saveState();
  renderAttendance();
  renderDashboard();
  playAudioBeep(500, 0.05);
}

function quickMarkAllPresent() {
  const dateStr = document.getElementById('attendanceDateInput').value || getTodayDateStr();
  if (!state.attendance[dateStr]) state.attendance[dateStr] = {};
  state.students.forEach(s => {
    state.attendance[dateStr][s.id] = { status: 'present' };
  });
  saveState();
  renderAttendance();
  renderDashboard();
  playAudioBeep(650, 0.1);
  alert('Đã đánh dấu toàn bộ học sinh có mặt hôm nay!');
}

function saveAttendanceCurrent() {
  saveState();
  playAudioBeep(600, 0.1);
  alert('Đã lưu điểm danh thành công!');
}

// =========================================================================
// 4. NỘI QUY & THI ĐUA
// =========================================================================
let currentDisciplineRule = null;

function applyDisciplineRule(reason, score) {
  currentDisciplineRule = { reason, score };
  document.getElementById('selectStudentModalTitle').innerText = `Chọn học sinh để ${score > 0 ? 'cộng' : 'trừ'} điểm`;
  document.getElementById('selectStudentModalDesc').innerText = `Lý do: "${reason}" (${score > 0 ? '+' : ''}${score} điểm)`;

  const list = document.getElementById('selectStudentList');
  list.innerHTML = '';
  state.students.forEach(s => {
    list.innerHTML += `
      <button onclick="confirmDisciplineForStudent('${s.id}')" class="w-full p-2.5 text-left hover:bg-indigo-50 flex items-center justify-between text-xs transition">
        <span class="font-bold text-slate-800">${s.name} <span class="text-slate-400 font-normal">(${s.group})</span></span>
        <span class="font-semibold text-indigo-600">Chọn ➔</span>
      </button>
    `;
  });

  document.getElementById('selectStudentModal').classList.remove('hidden');
}

function confirmDisciplineForStudent(studentId) {
  const student = state.students.find(s => s.id === studentId);
  if (!student || !currentDisciplineRule) return;

  student.points += currentDisciplineRule.score;
  if (currentDisciplineRule.score > 0) {
    student.stars += 1;
  }

  // Ghi log
  state.disciplineLog.unshift({
    time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + getTodayDateStr(),
    studentId: student.id,
    studentName: student.name,
    reason: currentDisciplineRule.reason,
    score: currentDisciplineRule.score,
    by: "Giáo viên"
  });

  saveState();
  renderDisciplineLog();
  renderStudentsTable();
  renderDashboard();
  closeModal('selectStudentModal');
  playAudioBeep(currentDisciplineRule.score > 0 ? 700 : 300, 0.15);
}

function quickAddPoints(studentId, delta) {
  const student = state.students.find(s => s.id === studentId);
  if (!student) return;
  student.points += delta;
  if (delta > 0) student.stars += 1;

  state.disciplineLog.unshift({
    time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    studentId: student.id,
    studentName: student.name,
    reason: delta > 0 ? "Cộng điểm trực tiếp" : "Trừ điểm trực tiếp",
    score: delta,
    by: "Giáo viên"
  });

  saveState();
  renderStudentsTable();
  renderDisciplineLog();
  renderDashboard();
}

function renderDisciplineLog() {
  const list = document.getElementById('disciplineLogList');
  list.innerHTML = '';
  if (state.disciplineLog.length === 0) {
    list.innerHTML = `<div class="text-slate-400 py-6 text-center text-xs">Chưa có vi phạm hay khen thưởng nào hôm nay.</div>`;
    return;
  }
  state.disciplineLog.slice(0, 30).forEach(log => {
    list.innerHTML += `
      <div class="p-2.5 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between text-xs">
        <div>
          <div class="font-bold text-slate-800">${log.studentName}</div>
          <div class="text-[11px] text-slate-500">${log.reason} • <span class="text-slate-400">${log.time}</span></div>
        </div>
        <div class="font-black ${log.score > 0 ? 'text-emerald-600' : 'text-rose-600'}">
          ${log.score > 0 ? '+' : ''}${log.score}đ
        </div>
      </div>
    `;
  });
}

function clearDisciplineLog() {
  if (confirm('Bạn có chắc muốn xóa lịch sử nhật ký nề nếp?')) {
    state.disciplineLog = [];
    saveState();
    renderDisciplineLog();
  }
}

// =========================================================================
// 5. LAO ĐỘNG & TRỰC NHẬT
// =========================================================================
function renderDutyWeek() {
  const grid = document.getElementById('dutyWeekGrid');
  grid.innerHTML = '';
  state.dutySchedule.forEach((duty, idx) => {
    grid.innerHTML += `
      <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
        <div>
          <div class="text-xs font-black uppercase text-indigo-700 mb-1">${duty.day}</div>
          <div class="text-sm font-bold text-slate-800">${duty.group}</div>
          <div class="text-xs text-slate-500 mt-1 leading-snug">${duty.task}</div>
        </div>
        <div class="mt-4 pt-3 border-t border-slate-200">
          <label class="block text-[11px] font-semibold text-slate-400 mb-1">Đánh giá:</label>
          <select onchange="updateDutyRating(${idx}, this.value)" class="w-full text-xs p-1.5 rounded-lg border border-slate-300 bg-white font-semibold">
            <option value="Xuất sắc" ${duty.rating === 'Xuất sắc' ? 'selected' : ''}>🌟 Xuất sắc (+5 sao)</option>
            <option value="Tốt" ${duty.rating === 'Tốt' ? 'selected' : ''}>👍 Tốt (+3 sao)</option>
            <option value="Đạt" ${duty.rating === 'Đạt' ? 'selected' : ''}>👌 Đạt</option>
            <option value="Chưa đạt" ${duty.rating === 'Chưa đạt' ? 'selected' : ''}>⚠️ Cần cố gắng</option>
          </select>
        </div>
      </div>
    `;
  });
}

function updateDutyRating(index, val) {
  state.dutySchedule[index].rating = val;
  saveState();
  playAudioBeep(550, 0.08);
}

function saveDutySchedule() {
  saveState();
  playAudioBeep(600, 0.1);
  alert('Đã lưu lịch phân công trực nhật thành công!');
}

// =========================================================================
// 6. TRÒ CHƠI TƯƠNG TÁC (GAMES)
// =========================================================================
function switchGameMode(mode) {
  document.getElementById('game-view-wheel').classList.add('hidden');
  document.getElementById('game-view-box').classList.add('hidden');
  document.getElementById('game-view-teams').classList.add('hidden');

  document.querySelectorAll('#tab-games button').forEach(b => {
    b.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
  });

  document.getElementById(`game-view-${mode}`).classList.remove('hidden');
  document.getElementById(`game-tab-${mode}`).className = 'px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white transition';

  if (mode === 'wheel') drawWheel();
}

// --- VÒNG QUAY MAY MẮN (CANVAS) ---
let wheelAngle = 0;
let isSpinning = false;
const wheelColors = [
  '#4f46e5', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6',
  '#3b82f6', '#14b8a6', '#84cc16', '#eab308', '#f43f5e', '#a855f7'
];

function initWheelCanvas() {
  drawWheel();
}

function drawWheel() {
  const canvas = document.getElementById('wheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const numStudents = state.students.length;
  if (numStudents === 0) return;

  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const radius = cx - 10;
  const sliceAngle = (2 * Math.PI) / numStudents;

  ctx.clearRect(0, 0, width, height);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(wheelAngle);

  for (let i = 0; i < numStudents; i++) {
    const angle = i * sliceAngle;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, angle, angle + sliceAngle);
    ctx.fillStyle = wheelColors[i % wheelColors.length];
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw text (student name)
    ctx.save();
    ctx.rotate(angle + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px sans-serif';
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 3;
    
    // Rút ngắn tên hiển thị nếu dài
    const shortName = state.students[i].name.split(' ').slice(-2).join(' ');
    ctx.fillText(shortName, radius - 15, 4);
    ctx.restore();
  }

  ctx.restore();
}

function spinLuckyWheel() {
  if (isSpinning || state.students.length === 0) return;
  isSpinning = true;
  document.getElementById('wheelWinnerBanner').classList.add('hidden');

  let spinVelocity = 0.4 + Math.random() * 0.3; // initial speed
  const friction = 0.988; // deceleration

  let lastTickAngle = wheelAngle;

  function animate() {
    wheelAngle += spinVelocity;
    spinVelocity *= friction;

    // Tick sound every slice passed
    const sliceAngle = (2 * Math.PI) / state.students.length;
    if (Math.abs(wheelAngle - lastTickAngle) >= sliceAngle) {
      playAudioBeep(800, 0.02);
      lastTickAngle = wheelAngle;
    }

    drawWheel();

    if (spinVelocity > 0.002) {
      requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      announceWheelWinner();
    }
  }

  requestAnimationFrame(animate);
}

function announceWheelWinner() {
  const num = state.students.length;
  const sliceAngle = (2 * Math.PI) / num;
  // Con trỏ ở đỉnh (angle = -PI/2)
  const normalizedAngle = (1.5 * Math.PI - (wheelAngle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  const winningIndex = Math.floor(normalizedAngle / sliceAngle) % num;
  const winner = state.students[winningIndex];

  document.getElementById('wheelWinnerName').innerText = `${winner.name} (${winner.group})`;
  document.getElementById('wheelWinnerBanner').classList.remove('hidden');

  // Âm thanh vinh danh và hiệu ứng pháo hoa
  playVictorySound();
  launchConfetti();
}

// --- HỘP QUÀ BÍ MẬT ---
const MYSTERY_REWARDS = [
  "🌟 Nhận 1 Ngôi Sao May Mắn!",
  "💯 +1 Điểm Kiểm Tra Miệng!",
  "👏 Cả lớp dành 1 tràng pháo tay!",
  "🎵 Được chọn 1 bài hát mở giờ ra chơi!",
  "❓ Trả lời 1 câu hỏi bí ẩn nhận quà!",
  "🎁 Miễn 1 lần trực nhật tuần sau!"
];

function initMysteryBoxes() {
  const grid = document.getElementById('mysteryBoxesGrid');
  grid.innerHTML = '';
  MYSTERY_REWARDS.forEach((reward, idx) => {
    grid.innerHTML += `
      <div id="box-${idx}" onclick="openMysteryBox(${idx})" class="p-6 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50 hover:bg-amber-100 cursor-pointer flex flex-col items-center justify-center text-center transition hover:scale-105 shadow-sm">
        <div class="text-4xl mb-2">🎁</div>
        <div class="font-bold text-xs text-amber-800">Hộp Quà Số ${idx + 1}</div>
        <div class="text-[11px] text-amber-600 font-medium">Bấm để mở</div>
      </div>
    `;
  });
}

function openMysteryBox(idx) {
  const box = document.getElementById(`box-${idx}`);
  box.className = 'p-6 rounded-2xl border-2 border-emerald-500 bg-emerald-50 text-center transition scale-105 shadow-md';
  box.innerHTML = `
    <div class="text-4xl mb-2 animate-bounce">🎉</div>
    <div class="font-bold text-xs text-emerald-800 uppercase tracking-wide">Phần Quà Bí Ẩn:</div>
    <div class="font-black text-xs text-emerald-700 mt-1 leading-snug">${MYSTERY_REWARDS[idx]}</div>
  `;
  playVictorySound();
  launchConfetti();
}

// --- CHIA NHÓM NGẪU NHIÊN ---
function generateRandomTeams() {
  const teamCount = parseInt(document.getElementById('teamCountSelect').value);
  const container = document.getElementById('teamsResultContainer');
  container.innerHTML = '';

  // Xáo trộn danh sách (Fisher-Yates)
  const shuffled = [...state.students].sort(() => Math.random() - 0.5);

  const teams = Array.from({ length: teamCount }, () => []);
  shuffled.forEach((s, idx) => {
    teams[idx % teamCount].push(s);
  });

  teams.forEach((members, idx) => {
    let membersHtml = members.map(m => `
      <li class="py-1 flex items-center justify-between text-xs text-slate-700 border-b border-slate-100 last:border-0">
        <span>${m.name}</span>
        <span class="text-[10px] text-slate-400">${m.gender}</span>
      </li>
    `).join('');

    container.innerHTML += `
      <div class="p-4 rounded-2xl border border-slate-200 bg-slate-50">
        <div class="flex items-center justify-between mb-2">
          <span class="font-black text-sm text-indigo-700">Nhóm ${idx + 1}</span>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">${members.length} học sinh</span>
        </div>
        <ul class="mt-2 divide-y divide-slate-100">
          ${membersHtml}
        </ul>
      </div>
    `;
  });

  playAudioBeep(600, 0.1);
}

// =========================================================================
// 7. GOOGLE SHEETS SYNC & CÀI ĐẶT
// =========================================================================
function saveGoogleScriptUrl() {
  const url = document.getElementById('googleScriptUrlInput').value.trim();
  state.googleScriptUrl = url;
  saveState();
  updateSyncStatusBadge();
  playAudioBeep(600, 0.1);
  alert('Đã lưu đường link Google Apps Script thành công!');
}

async function quickSyncToGoogleSheet() {
  if (!state.googleScriptUrl || !state.googleScriptUrl.startsWith('http')) {
    alert('Vui lòng vào tab "Cài Đặt Google Sheet" và nhập đường link Web App trước!');
    switchTab('settings');
    return;
  }

  const badge = document.getElementById('syncStatusBadge');
  badge.innerText = 'Đang đồng bộ...';

  // Chuẩn bị payload đồng bộ toàn bộ dữ liệu
  const payload = {
    action: "syncAll",
    students: state.students,
    attendance: flattenAttendance(),
    discipline: state.disciplineLog,
    duty: state.dutySchedule
  };

  try {
    const res = await fetch(state.googleScriptUrl, {
      method: "POST",
      mode: "no-cors", // Google Apps Script Web App bypass CORS
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    badge.className = 'px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    badge.innerText = 'Đã Đồng Bộ Xong!';
    playVictorySound();
    alert('Đã gửi toàn bộ dữ liệu đồng bộ lên Google Sheet của bạn thành công!');
  } catch (err) {
    alert('Lỗi khi gửi dữ liệu lên Google Sheet: ' + err.message);
    badge.innerText = 'Lỗi Đồng Bộ';
  }
}

async function pullDataFromGoogleSheet() {
  if (!state.googleScriptUrl || !state.googleScriptUrl.startsWith('http')) {
    alert('Vui lòng nhập đường link Google Apps Script trước!');
    return;
  }

  try {
    const res = await fetch(state.googleScriptUrl);
    const data = await res.json();
    if (data.status === 'success' && data.students && data.students.length > 0) {
      state.students = data.students.map(s => ({
        id: s.ID || s.id,
        name: s["Họ và Tên"] || s.name,
        gender: s["Giới Tính"] || s.gender,
        group: s["Tổ"] || s.group,
        role: s["Chức Vụ"] || s.role,
        points: parseInt(s["Điểm Nề Nếp"] || s.points || 100),
        stars: parseInt(s["Sao Thưởng"] || s.stars || 5)
      }));
      saveState();
      renderStudentsTable();
      renderDashboard();
      initWheelCanvas();
      alert(`Đã tải về thành công ${state.students.length} học sinh từ Google Sheet!`);
    } else {
      alert('Không tìm thấy dữ liệu học sinh hợp lệ trên Google Sheet.');
    }
  } catch (err) {
    alert('Không thể kết nối lấy dữ liệu: ' + err.message);
  }
}

function flattenAttendance() {
  const list = [];
  for (const date in state.attendance) {
    for (const sId in state.attendance[date]) {
      const student = state.students.find(s => s.id === sId);
      list.push({
        date: date,
        studentId: sId,
        studentName: student ? student.name : sId,
        status: state.attendance[date][sId].status
      });
    }
  }
  return list;
}

function resetToDemoData() {
  if (confirm('Khôi phục danh sách về 35 học sinh mẫu ban đầu?')) {
    state.students = [...DEFAULT_STUDENTS];
    state.dutySchedule = [...DEFAULT_DUTY];
    saveState();
    renderStudentsTable();
    renderDashboard();
    initWheelCanvas();
    renderDutyWeek();
    alert('Đã khôi phục 35 học sinh mẫu thành công!');
  }
}

// =========================================================================
// 8. XUẤT FILE EXCEL / CSV (UTF-8 BOM CHO TIẾNG VIỆT)
// =========================================================================
function exportToCSV() {
  let csv = '\uFEFF'; // UTF-8 BOM
  csv += 'STT,ID,Họ và Tên,Giới Tính,Tổ,Chức Vụ,Điểm Thi Đua,Sao Thưởng\n';
  state.students.forEach((s, idx) => {
    csv += `"${idx + 1}","${s.id}","${s.name}","${s.gender}","${s.group}","${s.role}","${s.points}","${s.stars}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Danh_Sach_Lop_DucPho_${getTodayDateStr()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// =========================================================================
// TIỆN ÍCH MODAL & HIỆU ỨNG ÂM THANH / PHÁO HOA
// =========================================================================
function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// Web Audio API: Sinh âm thanh trực tiếp (Không cần tải file ngoài)
function playAudioBeep(freq = 600, duration = 0.1) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function playVictorySound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.1);
      osc.stop(ctx.currentTime + idx * 0.1 + 0.3);
    });
  } catch (e) {}
}

// Canvas Confetti Particles
function launchConfetti() {
  const canvas = document.createElement('canvas');
  canvas.className = 'fixed inset-0 pointer-events-none z-50';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const particles = Array.from({ length: 60 }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: (Math.random() - 0.5) * 15,
    vy: (Math.random() - 0.8) * 15,
    size: 6 + Math.random() * 6,
    color: ['#f43f5e', '#ec4899', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b'][Math.floor(Math.random() * 6)],
    alpha: 1
  }));

  let frame = 0;
  function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.3; // gravity
      p.alpha -= 0.015;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillRect(p.x, p.y, p.size, p.size);
    });

    frame++;
    if (frame < 70) {
      requestAnimationFrame(updateConfetti);
    } else {
      document.body.removeChild(canvas);
    }
  }
  requestAnimationFrame(updateConfetti);
}
