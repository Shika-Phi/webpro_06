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

// 機能2: 廃棄品管理
let trash = [
  // サンプルデータ
  { id: 1, day: "2026-01-01", name: "おにぎり（鮭）", price: 150, count: 3, reason: "消費期限切れ", subtotal: 450 },
  { id: 2, day: "2026-01-02", name: "サンドイッチ", price: 280, count: 2, reason: "包装破損", subtotal: 560 }
];

// 一覧表示（廃棄金額の合計も計算して渡す）
app.get("/trash", (req, res) => {
  let totalLoss = 0;
  for (let row of trash) {
    totalLoss += row.subtotal;
  }
  res.render('trash', { data: trash, totalLoss: totalLoss });
});

// 記録追加フォームへ遷移
app.get("/trash/create", (req, res) => {
  res.redirect('/public/trash.html');
});

// 詳細表示
app.get("/trash/:number", (req, res) => {
  const number = req.params.number;
  const detail = trash[number];
  res.render('trash_detail', { numr: number, data: detail });
});

// データ削除
app.get("/trash/delete/:number", (req, res) => {
  trash.splice(req.params.number, 1);
  res.redirect('/trash');
});

// 新規登録処理
app.post("/trash", (req, res) => {
  const id = trash.length > 0 ? trash[trash.length - 1].id + 1 : 1;
  const price = Number(req.body.price);
  const count = Number(req.body.count);
  const newdata = {
    id: id,
    day: req.body.day,
    name: req.body.name,
    price: price,
    count: count,
    reason: req.body.reason,
    subtotal: price * count
  };

  trash.push(newdata);
  console.log(trash);
  res.redirect('/trash');
});

// 編集ページへ遷移
app.get("/trash/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = trash[number];
  res.render('trash_edit', { numr: number, data: detail });
});

// データ更新処理
app.post("/trash/update/:number", (req, res) => {
  const number = req.params.number;
  const price = Number(req.body.price);
  const count = Number(req.body.count);

  trash[number].id = Number(req.body.id);
  trash[number].day = req.body.day;
  trash[number].name = req.body.name;
  trash[number].price = price;
  trash[number].count = count;
  trash[number].reason = req.body.reason;
  trash[number].subtotal = price * count;

  console.log(trash);
  res.redirect('/trash');
});

// 機能3: 在庫管理ツール
let stock = [
  // サンプルデータ
  { id: 1, day: "2026-01-01", name: "天然水 500ml", count: 48, jan: "4901234567890" },
  { id: 2, day: "2026-01-02", name: "カップ麺（しょうゆ）", count: 24, jan: "4909876543210" }
];

// 一覧表示
app.get("/stock", (req, res) => {
  res.render('stock', { data: stock });
});

// 記録追加フォームへ遷移
app.get("/stock/create", (req, res) => {
  res.redirect('/public/stock.html');
});

// 詳細表示
app.get("/stock/:number", (req, res) => {
  const number = req.params.number;
  const detail = stock[number];
  res.render('stock_detail', { numr: number, data: detail });
});

// データ削除
app.get("/stock/delete/:number", (req, res) => {
  stock.splice(req.params.number, 1);
  res.redirect('/stock');
});

// 新規登録処理
app.post("/stock", (req, res) => {
  const id = stock.length > 0 ? stock[stock.length - 1].id + 1 : 1;
  const newdata = {
    id: id,
    day: req.body.day,
    name: req.body.name,
    count: Number(req.body.count),
    jan: req.body.jan
  };

  stock.push(newdata);
  console.log(stock);
  res.redirect('/stock');
});

// 編集ページへ遷移
app.get("/stock/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = stock[number];
  res.render('stock_edit', { numr: number, data: detail });
});

// データ更新処理
app.post("/stock/update/:number", (req, res) => {
  const number = req.params.number;
  stock[number].id = Number(req.body.id);
  stock[number].day = req.body.day;
  stock[number].name = req.body.name;
  stock[number].count = Number(req.body.count);
  stock[number].jan = req.body.jan;

  console.log(stock);
  res.redirect('/stock');
});


app.listen(8080, () => console.log("Example app listening on port 8080!"));