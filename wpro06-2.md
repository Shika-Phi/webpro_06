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
detail-->delete/score2/：delete2
delete/score2/：delete2-->home:データ削除
edit-->home:編集完了
entry : ボウリング・1ゲーム別記録アクセス
home : データ表示(/score2)
day:年月日表示
id:データ番号表示
add:データ追加
detail:詳細表示(ID,年月日,各フレームスコア,最終スコア)     /score/：detail2
edit:データ編集/score2/：edit2
```

