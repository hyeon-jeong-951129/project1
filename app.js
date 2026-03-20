const mentors = [
  { id: 1, name: "김민준", role: "데이터 분석가", job: "data", companyType: "enterprise", company: "대기업", exp: "4년" },
  { id: 2, name: "이서연", role: "백엔드 개발자", job: "dev", companyType: "startup", company: "스타트업", exp: "3년" },
  { id: 3, name: "박지훈", role: "프로덕트 매니저", job: "pm", companyType: "mid", company: "중견기업", exp: "5년" },
  { id: 4, name: "최유진", role: "퍼포먼스 마케터", job: "marketing", companyType: "startup", company: "스타트업", exp: "6년" },
  { id: 5, name: "정하늘", role: "데이터 사이언티스트", job: "data", companyType: "mid", company: "중소기업", exp: "7년" }
];

const studentBtn = document.getElementById("studentBtn");
const mentorBtn = document.getElementById("mentorBtn");
const roleInfo = document.getElementById("roleInfo");
const jobFilter = document.getElementById("jobFilter");
const companyFilter = document.getElementById("companyFilter");
const mentorList = document.getElementById("mentorList");
const selectedMentorInput = document.getElementById("selectedMentor");
const chatForm = document.getElementById("chatForm");
const result = document.getElementById("result");

let currentRole = "student";
let selectedMentor = null;

function setRole(role) {
  currentRole = role;
  const studentMode = role === "student";
  studentBtn.classList.toggle("active", studentMode);
  mentorBtn.classList.toggle("active", !studentMode);
  roleInfo.textContent = studentMode
    ? "재학생: 멘토를 찾아 커피챗을 신청하고 1만원을 결제합니다."
    : "졸업생: 멘토 프로필을 등록해 재학생 상담을 받을 수 있습니다. (MVP에서는 조회만 제공)";
}

function filteredMentors() {
  return mentors.filter((m) => {
    const jobMatch = jobFilter.value === "all" || m.job === jobFilter.value;
    const companyMatch = companyFilter.value === "all" || m.companyType === companyFilter.value;
    return jobMatch && companyMatch;
  });
}

function selectMentor(mentor) {
  selectedMentor = mentor;
  selectedMentorInput.value = `${mentor.name} (${mentor.role}, ${mentor.company})`;
}

function renderMentors() {
  const list = filteredMentors();
  mentorList.innerHTML = "";

  if (!list.length) {
    mentorList.innerHTML = "<p class='muted'>조건에 맞는 멘토가 없습니다.</p>";
    return;
  }

  list.forEach((mentor) => {
    const card = document.createElement("div");
    card.className = "mentor-card";

    const info = document.createElement("div");
    info.innerHTML = `
      <h3>${mentor.name} · ${mentor.role}</h3>
      <p>${mentor.company} · 경력 ${mentor.exp}</p>
    `;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "멘토 선택";
    btn.addEventListener("click", () => selectMentor(mentor));

    card.appendChild(info);
    card.appendChild(btn);
    mentorList.appendChild(card);
  });
}

function fakePayment() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ ok: true, amount: 10000, method: "카드(테스트)" }), 600);
  });
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const topic = document.getElementById("topic").value.trim();
  const schedule = document.getElementById("schedule").value;

  if (!selectedMentor) {
    alert("멘토를 먼저 선택하세요.");
    return;
  }
  if (!topic || !schedule) {
    alert("상담 주제와 일정을 입력하세요.");
    return;
  }

  const payment = await fakePayment();

  result.classList.remove("hidden");
  result.textContent = [
    "신청이 완료되었습니다.",
    `멘토: ${selectedMentor.name}`,
    `결제: ${payment.amount.toLocaleString()}원 (${payment.method})`,
    `일정: ${new Date(schedule).toLocaleString("ko-KR")}`,
    `주제: ${topic}`
  ].join(" ");
});

studentBtn.addEventListener("click", () => setRole("student"));
mentorBtn.addEventListener("click", () => setRole("mentor"));
jobFilter.addEventListener("change", renderMentors);
companyFilter.addEventListener("change", renderMentors);

setRole("student");
renderMentors();
