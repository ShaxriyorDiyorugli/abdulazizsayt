// ===== Mentorlar ro'yxati =====
const mentorlar = [
    { ism: "Abdulaziz Karimov", mutaxassislik: "Matematika mentori", rang: "linear-gradient(135deg,#7b2ff7,#ff5da2)", harf: "A" },
    { ism: "Dilnoza Yusupova", mutaxassislik: "Geometriya mentori", rang: "linear-gradient(135deg,#ff9a3c,#ffd23f)", harf: "D" },
    { ism: "Jasur Rahimov", mutaxassislik: "Algebra mentori", rang: "linear-gradient(135deg,#2f80ed,#2ecc71)", harf: "J" },
    { ism: "Madina Tosheva", mutaxassislik: "Statistika mentori", rang: "linear-gradient(135deg,#ff5da2,#ffd23f)", harf: "M" }
];

const mentorlarList = document.getElementById("mentorlar-list");
if (mentorlarList) {
    mentorlar.forEach(m => {
        mentorlarList.innerHTML += `
            <div class="col-md-3 col-sm-6 mb-4">
                <div class="mentor-card">
                    <div class="mentor-avatar" style="background:${m.rang}">${m.harf}</div>
                    <h5>${m.ism}</h5>
                    <p class="mentor-role">${m.mutaxassislik}</p>
                </div>
            </div>
        `;
    });
}

// ===== Talabalar fikrlari =====
const fikrlar = [
    { ism: "Sardor Aliyev", matn: "Darslar juda tushunarli va qiziqarli o'tiladi. Geometriyani yaxshi tushundim!", yulduz: 5 },
    { ism: "Nilufar Ergasheva", matn: "Mentorlar juda sabrli va yordamchi. Tavsiya qilaman!", yulduz: 5 },
    { ism: "Bekzod Murodov", matn: "Onlayn darslar formati juda qulay, istalgan vaqtda ko'rish mumkin.", yulduz: 4 }
];

const fikrlarList = document.getElementById("fikrlar-list");
if (fikrlarList) {
    fikrlar.forEach(f => {
        const yulduzlar = "★".repeat(f.yulduz) + "☆".repeat(5 - f.yulduz);
        fikrlarList.innerHTML += `
            <div class="col-md-4 mb-4">
                <div class="review-card">
                    <div class="stars">${yulduzlar}</div>
                    <p>"${f.matn}"</p>
                    <div class="review-author">${f.ism}</div>
                </div>
            </div>
        `;
    });
}