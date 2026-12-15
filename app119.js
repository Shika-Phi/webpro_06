"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 機能1: 6つのレジごとの日別金額（紙幣・小銭別）記録
let registers = [
  // サンプルデータ（枚数で管理）
  {
    id: 1, day: "2026-01-01", regNum: 1,
    bill10000: 5, bill5000: 2, bill1000: 15,
    coin500: 10, coin100: 20, coin50: 10, coin10: 30, coin5: 10, coin1: 50,
    total: 82800
  },
  {
    id: 2, day: "2026-01-01", regNum: 2,
    bill10000: 3, bill5000: 4, bill1000: 10,
    coin500: 8, coin100: 15, coin50: 6, coin10: 20, coin5: 4, coin1: 30,
    total: 66050
  }
];

// 合計金額を計算する補助関数
function calcTotal(b) {
  return (
    Number(b.bill10000) * 10000 +
    Number(b.bill5000) * 5000 +
    Number(b.bill1000) * 1000 +
    Number(b.coin500) * 500 +
    Number(b.coin100) * 100 +
    Number(b.coin50) * 50 +
    Number(b.coin10) * 10 +
    Number(b.coin5) * 5 +
    Number(b.coin1) * 1
  );
}

// 一覧表示
app.get("/register", (req, res) => {
  res.render('register', { data: registers });
});

// 記録追加フォームへ遷移
app.get("/register/create", (req, res) => {
  res.redirect('/public/register.html');
});

// 詳細表示（各データに配列番号を付与して参照）
app.get("/register/:number", (req, res) => {
  const number = req.params.number;
  const detail = registers[number];
  res.render('register_detail', { numr: number, data: detail });
});

// データ削除
app.get("/register/delete/:number", (req, res) => {
  registers.splice(req.params.number, 1);
  res.redirect('/register');
});

// 新規登録処理
app.post("/register", (req, res) => {
  const id = registers.length > 0 ? registers[registers.length - 1].id + 1 : 1;
  const newdata = {
    id: id,
    day: req.body.day,
    regNum: Number(req.body.regNum),
    bill10000: Number(req.body.bill10000),
    bill5000: Number(req.body.bill5000),
    bill1000: Number(req.body.bill1000),
    coin500: Number(req.body.coin500),
    coin100: Number(req.body.coin100),
    coin50: Number(req.body.coin50),
    coin10: Number(req.body.coin10),
    coin5: Number(req.body.coin5),
    coin1: Number(req.body.coin1),
    total: calcTotal(req.body)
  };

  registers.push(newdata);
  console.log(registers);
  res.redirect('/register');
});

// 編集ページへ遷移
app.get("/register/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = registers[number];
  res.render('register_edit', { numr: number, data: detail });
});

// データ更新処理
app.post("/register/update/:number", (req, res) => {
  const number = req.params.number;
  registers[number].id = Number(req.body.id);
  registers[number].day = req.body.day;
  registers[number].regNum = Number(req.body.regNum);
  registers[number].bill10000 = Number(req.body.bill10000);
  registers[number].bill5000 = Number(req.body.bill5000);
  registers[number].bill1000 = Number(req.body.bill1000);
  registers[number].coin500 = Number(req.body.coin500);
  registers[number].coin100 = Number(req.body.coin100);
  registers[number].coin50 = Number(req.body.coin50);
  registers[number].coin10 = Number(req.body.coin10);
  registers[number].coin5 = Number(req.body.coin5);
  registers[number].coin1 = Number(req.body.coin1);
  registers[number].total = calcTotal(req.body);

  console.log(registers);
  res.redirect('/register');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));