let schoolData = [];

// JSONファイルの読み込み
fetch("project.json")
  .then((res) => {
    if (!res.ok) throw new Error("JSONファイルの読み込みに失敗しました");
    return res.json();
  })
  .then((data) => {
    schoolData = data;
    displaySchools(schoolData); // 初期表示
  })
  .catch((err) => {
    console.error(err);
    document.getElementById("result").innerHTML =
      "<p>データの読み込みに失敗しました。</p>";
  });

// ===== 学校データを表示する関数 =====
function displaySchools(list) {
  const container = document.getElementById("result");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>該当する学校が見つかりません。</p>";
    return;
  }

  list.forEach((s) => {
    const box = document.createElement("div");
    box.className = "school-box";

    box.innerHTML = `
      <div class="school-header">
        <h3 style="color:gold;">${s.name}</h3>
        <p class="field">${s.field}</p>
      </div>

      <div class="school-body">
        <p class="info"><span>学費:</span>${s.tuition.toLocaleString()}円</p>
        <p class="info"><span>就職率:</span>${s.employment_rate}%</p>
        <p class="info"><span>住所:</span>${s.address}</p>
        <p class="info"><span>最寄駅:</span>${s.nearest_station}</p>
        <p class="info"><span>期間:</span>${s.program_length}</p>
        <p class="info"><span>特徴:</span>${s.comment}</p>
        <p class="info"><span>タグ:</span>${s.tags.join("・")}</p>
      </div>

      <div class="school-footer">
        <a href="${s.link}" target="_blank" class="btn-site">公式サイト</a>
      </div>
    `;

    container.appendChild(box);
  });
}

// ===== 検索機能 =====
const tuitionSearch = document.getElementById("tuitionSearch");
const employmentSearch = document.getElementById("employmentSearch");
const fieldFilter = document.getElementById("fieldFilter");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  let filtered = schoolData;

  // 学費フィルター
  const tuitionValue = tuitionSearch.value;
  if (tuitionValue) {
    const [min, max] = tuitionValue.split("-").map(Number);
    filtered = filtered.filter(
      (s) => s.tuition >= min && s.tuition <= max
    );
  }

  // 就職率フィルター
  const employmentValue = employmentSearch.value;
  if (employmentValue) {
    const [min, max] = employmentValue.split("-").map(Number);
    filtered = filtered.filter(
      (s) => s.employment_rate >= min && s.employment_rate <= max
    );
  }

  // 分野フィルター
  const fieldValue = fieldFilter.value;
  if (fieldValue) {
    filtered = filtered.filter((s) => s.field === fieldValue);
  }

  displaySchools(filtered);
});

// ===== 問い合わせフォーム =====
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();

  const form = e.target;
  const name = form.name.value;

  fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  })
  .then(response => {
    if(response.ok){
      // 名前付きURLで Thank You Page へ
      window.location.href = `thankyou.html?name=${encodeURIComponent(name)}`;
    } else {
      document.getElementById('formStatus').textContent = '送信に失敗しました。';
    }
  })
  .catch(() => {
    document.getElementById('formStatus').textContent = '送信に失敗しました。';
  });
});


// 星をランダム生成
const starsContainer = document.getElementById("stars");
for (let i = 0; i < 50; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.top = Math.random() * 100 + "vh";
  star.style.left = Math.random() * 100 + "vw";
  let size = Math.random() * 3 + 1;
  star.style.width = star.style.height = size + "px";
  starsContainer.appendChild(star);
}



 
