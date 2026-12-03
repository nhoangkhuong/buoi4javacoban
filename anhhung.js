let name = "Nguyen Hoang Khuong";
let mssv = 88243020270;
document.write("Tôi tên là " + name + " – MSSV: " + mssv + " sẽ quyết tâm trở thành 1 anh hùng JS");
let level = 1;
let xp = 0;
let skillPoints = 5;
level++;
xp = 150 * (level - 1) + 200;
skillPoints = skillPoints + xp / 10;
document.write("<br>" + name + " sẽ là Anh Hùng Javascript");
document.write("<br>Cấp độ hiện tại của bạn là " + level);
let strength = 0.6 * skillPoints + 0.1 * xp;
let agility = 0.2 * skillPoints + 0.2 * xp;
let intel = 0.2 * skillPoints + 10 * level;

document.write("<br>Chỉ số strength của bạn là " + strength);
document.write("<br>Chỉ số agility của bạn là " + agility);
document.write("<br>Chỉ số intel của bạn là " + intel);
level = 3;
xp = xp + 200;
document.write("<br><b>LEVEL UP! Chúc mừng bạn lên cấp 3! XP +200</b>");
let tenNhap = prompt("Nhập lại tên của bạn:");
if (tenNhap == name) {
    console.log("Chính xác! Bạn có trí nhớ rất tốt!");
    intel += 5;
} else {
    console.log("Tệ thật! Tên chính mình mà không nhớ sao?!");
    intel -= 5;
}
let phancap = "";
let luaChon = prompt("Bạn muốn chọn phân cấp nào? a: Chiến Binh | b: Sát Thủ | c: Thợ Săn");
if (luaChon == "a") {
    phancap = "Chiến Binh";
    strength += 15;
    agility -= 10;
    intel -= 5;
} else if (luaChon == "b") {
    phancap = "Sát Thủ";
    strength -= 15;
    agility += 10;
    intel += 5;
} else if (luaChon == "c") {
    phancap = "Thợ Săn";
    strength -= 15;
    intel += 15;
}
level = 4;
xp += 700;
document.write("<br><b>LEVEL UP! Chúc mừng bạn lên cấp 4! XP +700</b>");
document.write("<br>Phân cấp hiện tại: " + (phancap || "Chưa chọn"));
document.write("<br>Chỉ số sau cùng - Strength: " + strength + " | Agility: " + agility + " | Intel: " + intel);

level = 5;
var health = level + 100;
console.log("Máu (health):", health);
console.log("Strength:", strength);
console.log("Agility:", agility);
console.log("Intel:", intel);
var dragonHealth = 600;
var dragonStr = 100;
var dragonAgi = 15;
var dragonInt = 80;
var gameContinue = true;
while (gameContinue) {
    var heroHit = Math.random() * 100 > dragonAgi;
    if (heroHit) {
        dragonHealth = dragonHealth - strength;
        alert("TRẢM LONG! Bạn gây sát thương " + strength + " điểm cho Rồng!");
        var heroCritical = Math.random() * 100 < intel;
        if (heroCritical) {
            dragonHealth = dragonHealth - strength * 2;
            alert("CHÍ MẠNG! Bạn gây sát thương chí mạng thêm " + (strength * 2) + " điểm cho Rồng!");
        }
    } else {
        alert("XÍ HỤT! Rồng đã lượn tránh được đòn tấn công của Bạn!");
    }
    if (dragonHealth <= 0) {
        gameContinue = false;
        level = 6;
        xp += 600;
        alert("CHIẾN THẮNG!!! Chúc mừng bạn đã chiến thắng!!!");
        document.write("<br><b>BATTLE WON! Chúc mừng bạn đã đạt danh hiệu “Dũng sĩ diệt Rồng”!</b>");
        document.write("<br><b>LEVEL UP! Chúc mừng bạn lên cấp 6! XP +600</b>");
    } else {
        var dragonHit = Math.random() * 100 > agility;
        if (dragonHit) {
            health = health - dragonStr;
            alert("HỎA CẦU! Rồng gây sát thương " + dragonStr + " điểm cho Bạn!");

            var dragonCritical = Math.random() * 100 < dragonInt;
            if (dragonCritical) {
                health = health - dragonStr * 2;
                alert("CHÍ MẠNG! Rồng gây sát thương chí mạng thêm " + (dragonStr * 2) + " điểm cho Bạn!");
            }
        } else {
            alert("XÍ HỤT! Bạn đã tránh được đòn tấn công từ Rồng!");
        }
        if (health <= 0) {
            gameContinue = false;
            alert("THẤT BẠI!!! Chúc mừng bạn đã có tên trên menu món tối của Rồng: Hiệp sĩ nướng lá lốt!");
            document.write("<br><b>BATTLE LOST! Bạn đã gục ngã trước Rồng Già!</b>");
        }
    }
}

