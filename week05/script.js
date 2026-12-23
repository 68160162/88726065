// ขั้นตอนที่ 1 เชื่อมไฟล์ JavaScript
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// ขั้นตอนที่ 2 ประกาศตัวแปร
const fullName = "ภัทราภรณ์ กันปี";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 2;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

// ขั้นตอนที่ 3 ฟังก์ชันคำนวณเกรด
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบฟังก์ชัน 5 ค่า
console.log(getGrade(95));
console.log(getGrade(75));
console.log(getGrade(65));
console.log(getGrade(40));
console.log(getGrade(100));

// ตรวจสอบค่าขอบ
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// ขั้นตอนที่ 4 วนซ้ำแสดงรายวิชา
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}
