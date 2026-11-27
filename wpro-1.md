```mermaid
stateDiagram-v2
entry --> home
home-->day
home-->id
home-->add:追加ボタン
add-->add.html
add.html-->home:追加
id-->detail:データ番号s参照         
detail-->edit:編集ボタン
detail-->delete/score/：delete
delete/score/：delete-->home:データ削除
edit-->home:編集完了
entry : ボウリング・1ゲーム別記録アクセス
home : データ表示(/score)
day:年月日表示
id:データ番号表示
add:データ追加
detail:詳細表示(ID,年月日,合計スコア,平均スコア)     /score/：detail
edit:データ編集/score/：edit
```