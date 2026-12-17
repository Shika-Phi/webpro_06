```mermaid
stateDiagram-v2
entry --> home : webアクセス
home-->day
home-->id
home-->add:追加ボタン
add-->register.html
register.html-->home:オブジェクト変数によって追加
id-->detail:年月日参照 /register/:number         
detail-->edit:編集ボタン
detail-->delete:削除ボタン
delete --> home : 削除後/registerに<br>リダイレクト
edit-->home:編集完了


entry : http://localhost8080/register/
home : データ一覧表示(/reigister)
id:年月日表示
day:番号表示
add:データ追加
detail:詳細表示<br>(ID,day,bill10000〜coin1,total)<br>/register/：detail
delete:/register/delete/:number
edit:データ編集 /regiter/：edit
```