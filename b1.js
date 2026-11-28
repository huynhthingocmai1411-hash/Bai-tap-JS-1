let tienVay = parseFloat(prompt("Nhập số tiền vay (triệu đồng):"));
let laiSuat = parseFloat(prompt("Nhập lãi suất (%/năm):"));
let soNam = parseInt(prompt("Nhập số năm vay (n):"));


let tienLaiMotNam = tienVay * (laiSuat / 100);
let tongTienPhaiTra = tienVay + soNam * tienLaiMotNam;


alert("Số tiền phải trả sau " + soNam + " năm là: " + tongTienPhaiTra + " (triệu đồng)");
console.log("Số tiền phải trả sau " + soNam + " năm là: " + tongTienPhaiTra + " (triệu đồng)");