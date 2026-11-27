"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));


//機能1:日別スコア記録

let score = [//サンプルデータ
  { id:1,day: "2024-01-01", game: 3, alls: 500, ave: 166 },
  { id:2,day: "2024-01-02", game: 3, alls: 500, ave: 166 },
  { id:3,day: "2024-01-03", game: 3, alls: 500, ave: 166 }
];

app.get("/score", (req, res) => {
    res.render('score', { data: score });
});

app.get("/score/create", (req, res) => {//記録追加フォームに遷移
  res.redirect('/public/bowlingscore.html');
});



app.get("/score/:number", (req, res) => {//各データに固有番号を付与

  const number = req.params.number;
  const detail = score[number];
  res.render('score_detail', {numr:number, data: detail });
});



app.get("/score/delete/:number", (req, res) => {//指定した番号の記録データを削除
  score.splice( req.params.number, 1 );
  res.redirect('/score' );
});

app.post("/score", (req, res) => {//記録データの型・名前を指定し、変数にデータを格納、web上に表示する.

  const id = score.length + 1;
  const day = req.body.day;   
  const game = req.body.game; 
  const alls = req.body.alls; 
  const ave = req.body.ave;   
  const newdata = {id:id, day: day, game: game, alls: alls, ave: ave };

  score.push(newdata); // 1回だけ追加
  console.log( score );
  res.render('score', {data: score} );
});

app.get("/score/edit/:number", (req, res) => {//スコア編集ページへと遷移
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = score[ number ];
  res.render('score_edit', {numr: number, data: detail} );
});


// Update
app.post("/score/update/:number", (req, res) => {///editから受け取ったデータを/scoreの変数群に格納
  const number = req.params.number;
  score[req.params.number].id = req.body.id;
  score[req.params.number].day = req.body.day;
  score[req.params.number].game = req.body.game;
  score[req.params.number].alls = req.body.alls;
  score[req.params.number].ave = req.body.ave;
  console.log( score );
  res.redirect('/score' );
});


//機能2:1ゲーム別記録
let score2=[
    { id2:1 , day2 :"2024-01-02", game2:1,one:"S", two:"S" ,three:"S",four:"S",five:"S",six:"S",seven:"S",eight:"S",nine:"S",ten:"SSS",allscore:300},
    { id2:2 , day2 :"2024-01-03", game2:2,one:"7S", two:"S" ,three:"S",four:"S",five:"S",six:"S",seven:"S",eight:"S",nine:"S",ten:"SSS",allscore:290},
    { id2:3 , day2 :"2024-01-04", game2:3,one:"9S", two:"S" ,three:"S",four:"S",five:"S",six:"S",seven:"S",eight:"S",nine:"S",ten:"SS9",allscore:289}

]

app.get("/score2", (req, res) => {
    res.render('score2', { data: score2 });
});

app.get("/score2/create2", (req, res) => {//記録追加フォームに遷移
  res.redirect('/public/onegame.html');
});


app.get("/score2/:number2", (req, res) => {
  const number2 = req.params.number2; 
  const detail2 = score2[number2];    //各データに固有番号を付与
  res.render('score2_detail', {numr:number2, data: detail2 });
});

app.get("/score2/delete2/:number2", (req, res) => {//指定した番号の記録データを削除
  score2.splice( req.params.number2, 1 ); 
  res.redirect('/score2' );
});


app.post("/score2", (req, res) => {//記録データの型・名前を指定し、変数にデータを格納、web上に表示する.

  const id2 = score2.length + 1; 
  const day2 = req.body.day2;   
  const game2 = req.body.game2; 
  const one = req.body.one;
  const two = req.body.two;
  const three = req.body.three;
  const four = req.body.four;
  const five = req.body.five;
  const six = req.body.six;
  const seven = req.body.seven; 
  const eight = req.body.eight;
  const nine = req.body.nine;
  const ten = req.body.ten;
  const allscore = req.body.allscore;  
  
  const newdata = {
      id2: id2, 
      day2: day2, 
      game2: game2,
      one: one, two: two, three: three, four: four, five: five, 
      six: six, seven: seven, eight: eight, nine: nine, ten: ten,
      allscore: allscore 
  };
  score2.push(newdata); 

  console.log( score2 );
  res.render('score2', {data: score2} );
});


app.get("/score2/edit2/:number2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number2 = req.params.number2;
  const detail2 = score2[ number2 ];
  res.render('score2_edit', {numr: number2, data: detail2} );
});


// Update
app.post("/score2/update2/:number2", (req, res) => {
  const number2 = req.params.number2;
  score[req.params.number2].id2 = req.body.id2;
  score[req.params.number2].day2 = req.body.day2;
  score[req.params.number2].game2 = req.body.game2;
  score[req.params.number2].one = req.body.one;
  score[req.params.number2].two = req.body.two;
  score[req.params.number2].three = req.body.three;
  score[req.params.number2].four = req.body.four;
  score[req.params.number2].five = req.body.five;
  score[req.params.number2].six = req.body.six;
  score[req.params.number2].seven = req.body.seven; 
  score[req.params.number2].eight = req.body.eight;
  score[req.params.number2].nine = req.body.nine;
  score[req.params.number2].ten = req.body.ten;
  score[req.params.number2].allscore = req.body.allscore;  
  console.log( score2 );
  res.redirect('/score2' );
});






//日別記録

let score3 = [
  { id3:1,day: "2024-01-01", game3: 3, alls3: 500, ave3: 166 },
  { id3:2,day: "2024-01-02", game3: 3, alls3: 500, ave3: 166 },
  { id3:3,day: "2024-01-03", game3: 3, alls3: 500, ave3: 166 }
];

app.get("/score3", (req, res) => {
    res.render('score3', { data3: score3 });
});

app.get("/score3/create3", (req, res) => {
  res.redirect('/public/twogame.html');
});



app.get("/score/3:number3", (req, res) => {

  const number3 = req.params.number3;
  const detail3 = score3[number3];
  res.render('score_detail3', {numr3:number3, data3: detail3 });
});



app.get("/score3/delete3/:number3", (req, res) => {
  score3.splice( req.params.number3, 1 );
  res.redirect('/score3' );
});

app.post("/score3", (req, res) => {
  // 本来ならここにDBとのやり取りが入る

  const id3 = score3.length + 1;
  const day3 = req.body.day3;   
  const game3 = req.body.game3; 
  const alls3 = req.body.alls3; 
  const ave3 = req.body.ave3;   
  const newdata3 = {id3:id3, day3: day3, game3: game3};

  score3.push(newdata3); // 1回だけ追加
  console.log( score3 );
  res.render('score3', {data: score3} );
});

app.get("/score3/edit3/:number3", (req, res) => {
  // 本来ならここにDBとのやり取りが入る//スコア編集ページへと遷移
  const number3 = req.params.number3;
  const detail3 = score3[ number3 ];
  res.render('score3_edit', {numr3: number3, data3: detail3} );
});


// Update
app.post("/score3/update3/:number3", (req, res) => {
  const number = req.params.number;
  score3[req.params.number3].id3 = req.body.id3;
  score3[req.params.number3].day3 = req.body.day3;
  score3[req.params.number3].game3 = req.body.game3;
  score3[req.params.number3].alls3 = req.body.alls3;
  score3[req.params.number3].ave3 = req.body.ave3;
  console.log( score );
  res.redirect('/score3' );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));