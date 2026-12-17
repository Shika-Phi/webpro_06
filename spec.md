# 一覧表示ベースのスーパー店員向け業務管理システム仕様書

#### 25G1119  
#### 星凛太朗   

## GithubURL
https://github.com/Shika-Phi/webpro_06

## 1.概要
このシステムはJavaScript（Node.js / Express）・HTML・EJSによって構築されている．
スーパーマーケットの店舗業務を支援するため，以下の3つの独立した管理機能を1つのWebアプリケーション "app119.js"内に統合している．

機能1：レジ別 日別売上管理（/register）：店舗内6台のレジ(html内のオプションタグで定義)ごとの日別格納金額（紙幣・硬貨の枚数および合計金額）を記録・管理する．

 機能2：廃棄品管理（/trash）：賞味・消費期限切れや破損等(入力名は任意)による廃棄商品の個数と個数に基づく廃棄金額（小計および全体の合計損失額）を記録・管理する．

 機能3：在庫管理ツール（/stock）：店舗商品の在庫数および商品JANコードを記録・管理する．

## 2. 開発者向け仕様書


本アプリケーションでは，3種の機能のデータをJavaScriptのオブジェクト配列としてサーバー内のメモリ上に保持しており，各機能ごとに変数を設けている．また，3機能すべてにおいてリソース名（/<機能名>，/<機能名>/create，/<機能名>/:number，/<機能名>/edit/:number，/<機能名>/update/:number，/<機能名>/delete/:number）および画面遷移を統一した設計としている．詳細な画面遷移の流れについては各節の画面遷移図を参照．


### 2.1 機能1：レジ別 日別売上管理（/register）
6つのレジごとの日別売上・格納現金データをオブジェクト配列 registers内に保持する．登録・更新時には補助関数 calcTotal() により各金種の枚数から合計金額を自動算出する．

#### 2.1.1 データ構造
各オブジェクトのデータ構造は表1の通りである．
表1：レジ金オブジェクト（register）の定義と表示仕様
| キー変数名 | 表示名 | データ型 | HTML上データ型 | 一覧表示 | 備考 |
| - | - | - | - | - | - |
| id | データ番号 | Number | number | ○ | 自動で割り振られる現在のidの数+1で加算される |
| day | 年月日 | String | date | ○ | YYYY-MM-DD形式で統一する．詳細画面へのリンクとなる． |
| regNum | レジ番号 | Number | select (1〜6) | ○ | 1〜6のレジ番号．一覧画面では年月日の横にレジNとして表示する． |
| bill10000 | 10,000円札（枚） | Number | number | × | 1万円札の枚数．詳細画面でのみ枚数と金額を表示する． |
| bill5000 | 5,000円札（枚） | Number | number | × | 5千円札の枚数．詳細画面でのみ枚数と金額を表示する． |
| bill1000 | 1,000円札（枚） | Number | number | × | 千円札の枚数．詳細画面でのみ枚数と金額を表示する． |
| coin500 | 500円玉（枚） | Number | number | × | 500円硬貨の枚数．詳細画面でのみ枚数と金額を表示する． |
| coin100 | 100円玉（枚） | Number | number | × | 100円硬貨の枚数．詳細画面でのみ枚数と金額を表示する． |
| coin50 | 50円玉（枚） | Number | number | × | 50円硬貨の枚数．詳細画面でのみ枚数と金額を表示する． |
| coin10 | 10円玉（枚） | Number | number | × | 10円硬貨の枚数．詳細画面でのみ枚数と金額を表示する． |
| coin5 | 5円玉（枚） | Number | number | × | 5円硬貨の枚数．詳細画面でのみ枚数と金額を表示する． |
| coin1 | 1円玉（枚） | Number | number | × | 1円硬貨の枚数．詳細画面でのみ枚数と金額を表示する． |
| total | 合計金額 | Number | - | × | calcTotal関数により全金種の枚数から算出される合計金額（円）．詳細画面(detail)でのみ表示する． |

#### 2.1.2 ページ遷移とリソース操作仕様
レジ別日別売上管理のページ遷移を図1に示す．
ホーム画面（/public/index.html）から GET /register で一覧画面（register.ejs）へ遷移する．一覧画面から「追加」をクリックすると /public/register.html へリダイレクトし，フォーム送信（POST /register）後に一覧画面へリダイレクトする．一覧画面の記録年月日（レジ番号）リンクをクリックすると詳細画面（register_detail.ejs）をレンダリングし，詳細画面から「詳細の編集」をクリックすると編集画面（register_edit.ejs）へ遷移してデータを更新（POST /register/update/:number）できる．
また，詳細画面の「データ削除」リンクをクリックすると GET /register/delete/:number が呼び出され，配列 registers の該当要素を splice() で削除したのち一覧画面へリダイレクトする．新規登録・更新・削除の各処理後は，処理内容が反映された一覧画面が表示される．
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
図1:レジ別日別売上管理ページ遷移図


#### 2.1.3 レジ別日別売上管理の各リソースの詳細
本機能のリソースごとのメソッド詳細処理は表の通りである．URL内の :number は配列 registers のインデックス（0始まり）に対応する．

表2：リソース詳細
| リソース | メソッド | 詳細機能 |
| - | - | - |
| /register | GET | 一覧表示：配列 registers の全データを取得し，views/register.ejs をレンダリングする． |
| /register/create | GET | 登録フォーム表示：新規登録用静的ファイル /public/register.html へリダイレクトする． |
| /register/:number | GET | 詳細表示：インデックス :number のデータを registers から取得し，views/register_detail.ejs をレンダリングする． |
| /register/delete/:number | GET | 削除実行：registers からインデックス :number の要素を削除し，/register へリダイレクトする． |
| /register | POST | 新規登録実行**：フォーム入力値と calcTotal() で算出した合計金額をオブジェクト化し，registers の末尾に追加して /register へリダイレクトする． |
| /register/edit/:number | GET | 編集フォーム表示：インデックス :number のデータを埋め込んだ状態で views/register_edit.ejs をレンダリングする． |
| /register/update/:number | POST | 更新実行：フォーム入力値および再計算した total で registers[number] を上書き更新し，/register へリダイレクトする． |


### 2.2 機能2：廃棄品管理（/trash）
廃棄品データをオブジェクト配列 trash 内に保持する．登録・更新時には単価（price）と個数（count）から廃棄金額の小計（subtotal）を算出する．また，一覧表示時には全データの subtotal を合算した totalLoss を計算して画面へ渡す．

#### 2.2.1 データ構造
各オブジェクトのデータ構造は表3の通りである．

表3：廃棄品オブジェクト（trash）の定義と表示仕様

| キー変数名 | 表示名 | データ型 | HTML上データ型 | 一覧表示 | 備考 |
| - | - | - | - | - | - |
| id | データ番号 | Number | number (readonly) | ○ | 自動で割り振られる現在のidの数+1で加算される |
| day | 年月日 | String | date | ○ | YYYY-MM-DD形式で統一する．詳細画面へのリンクとなる． |
| name | 商品名 | String | text | ○ | 廃棄対象となった商品の名称． |
| price | 商品価格（税抜・円） | Number | number | × | 商品の税抜単価（円）．詳細画面でのみ表示する． |
| count | 個数 | Number | number | × | 廃棄した商品の個数．詳細画面でのみ表示する． |
| reason | 廃棄理由 | String | text | × | 「消費期限切れ」「包装破損」などの廃棄理由．詳細画面でのみ表示する． |
| subtotal | 廃棄金額（小計） | Number | （自動計算） | × | price * count で算出される小計（円）．詳細画面でのみ表示する． |

#### 2.2.2 ページ遷移とリソース操作仕様
廃棄品管理のページ遷移を図2に示す．
ホーム画面（/public/index.html）からGET /trash で一覧画面（trash.ejs）へ遷移する．一覧画面から「追加」をクリックすると /public/trash.html へリダイレクトし，フォーム送信（POST /trash）後に一覧画面へリダイレクトする．一覧画面の記録年月日リンクをクリックすると詳細画面（trash_detail.ejs）をレンダリングし，詳細画面から「詳細の編集」をクリックすると編集画面（trash_edit.ejs）へ遷移してデータを更新（POST /trash/update/:number）できる．
また，詳細画面の「データ削除」リンクをクリックすると GET /trash/delete/:number が呼び出され，配列 trash の該当要素を splice() で削除したのち一覧画面へリダイレクトする．新規登録・更新・削除の各処理後は，変更および totalLoss の再計算結果が反映された一覧画面が表示される．また，

```mermaid
stateDiagram-v2
entry --> home : webアクセス
home-->name
home-->day
home-->id
home-->add:追加ボタン
add-->trash.html
trash.html-->home:オブジェクト変数によって追加
id-->detail:年月日参照 /trash/:number         
detail-->edit:編集ボタン
detail-->delete:削除ボタン
delete --> home : 削除後/trashに<br>リダイレクト
edit-->home:編集完了


entry : http://localhost8080/trash/
home : データ一覧表示(/trash)
id:年月日表示
day:番号表示
name : 廃棄商品名
add:データ追加
detail:詳細表示<br>(ID,day,bill10000〜coin1,total)<br>/trash/：detail
delete:/trash/delete/:number
edit:データ編集 /trash/：edit
```
図2:廃棄品管理ツールのページ遷移図

#### 2.2.3 廃棄品管理システムの各リソースの詳細
本機能のリソースごとのメソッド詳細処理は表の通りである．URL内の :number は配列 trash のインデックス（0始まり）に対応する．

表4：廃棄品管理システムリソース詳細
| リソース | メソッド | 詳細機能 |
| - | - | - |
| /trash | GET | 一覧表示：配列 trash の全データを取得し，全体の廃棄金額合計 totalLoss を計算した上で views/trash.ejs をレンダリングする． |
| /trash/create | GET | 登録フォーム表示：新規登録用静的ファイル /public/trash.html へリダイレクトする． |
| /trash/:number | GET | 詳細表示：インデックス :number のデータを trash から取得し，views/trash_detail.ejs をレンダリングする． |
| /trash/delete/:number | GET | 削除実行：trash からインデックス :number の要素を削除し，/trash へリダイレクトする． |
| /trash | POST | 新規登録実行：フォーム入力値と price * count で算出した subtotal をオブジェクト化し，trash の末尾に追加して /trash へリダイレクトする． |
| /trash/edit/:number | GET | 編集フォーム表示：インデックス :number のデータを埋め込んだ状態で views/trash_edit.ejs をレンダリングする． |
| /trash/update/:number | POST | 更新実行：フォーム入力値および再計算した subtotal で trash[number] を上書き更新し，/trash へリダイレクトする． |


### 2.3 機能3：在庫管理ツール（/stock）
在庫管理データをオブジェクト配列 stock 内に保持する．

#### 2.3.1 データ構造
各オブジェクトのデータ構造は表5の通りである．

表5：在庫オブジェクト（stock）のデータ定義と表示仕様

| キー変数名 | 表示名 | データ型 | HTML上データ型 | 一覧表示 | 備考 |
| - | - | - | - | - | - |
| id | データ番号 | Number | number (readonly) | ○ | 自動で割り振られる現在のidの数+1で加算される． |
| day | 年月日 | String | date | ○ | YYYY-MM-DD形式で統一する．詳細画面へのリンクとなる． |
| name | 商品名 | String | text | × | 在庫管理対象となる商品の名称．詳細画面でのみ表示する． |
| count | 個数 | Number | number | × | 該当商品の在庫個数．詳細画面でのみ表示する． |
| jan | 商品JANコード | String | text | × | 商品のバーコード番号（JANコード）．詳細画面でのみ表示する． |

#### 2.3.2 ページ遷移とリソース操作仕様
在庫管理ツールのページ遷移を図3に示す．
ホーム画面（/public/index.html）から GET /stock で一覧画面（stock.ejs）へ遷移する．一覧画面から「追加」をクリックすると /public/stock.html へリダイレクトし，フォーム送信（POST /stock）後に一覧画面へリダイレクトする．一覧画面の記録年月日リンクをクリックすると詳細画面（stock_detail.ejs）をレンダリングし，詳細画面から「詳細の編集」をクリックすると編集画面（stock_edit.ejs）へ遷移してデータを更新（POST /stock/update/:number）できる．
また，詳細画面の「データ削除」リンクをクリックすると GET /stock/delete/:number が呼び出され，配列 stock の該当要素を splice() で削除したのち一覧画面へリダイレクトする．新規登録・更新・削除の各処理後は，処理内容が反映された一覧画面が表示される．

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
図3：在庫管理ツールのページ遷移図


#### 2.3.3 在庫管理ツールの各リソースの詳細
本機能のリソースごとのメソッド詳細処理は表6の通りである．URL内の :number は配列 stock のインデックス（0始まり）に対応する．

表6：在庫管理ツールのリソース詳細

| リソース | メソッド | 詳細機能 |
| - | - | - |
| /stock | GET | 一覧表示：配列 stock の全データを取得し，views/stock.ejs をレンダリングする． |
| /stock/create | GET | 登録フォーム表示：新規登録用静的ファイル /public/stock.html へリダイレクトする． |
| /stock/:number | GET | 詳細表示：インデックス :number のデータを stock から取得し，views/stock_detail.ejs をレンダリングする． |
| /stock/delete/:number | GET | 削除実行：stock からインデックス :number の要素を削除し，/stock へリダイレクトする． |
| /stock | POST | 新規登録実行：フォーム入力値をオブジェクト化し，stock の末尾に追加して /stock へリダイレクトする． |
| /stock/edit/:number | GET | 編集フォーム表示：インデックス :number のデータを埋め込んだ状態で views/stock_edit.ejs をレンダリングする． |
| /stock/update/:number | POST | 更新実行：フォーム入力値で stock[number] を上書き更新し，/stock へリダイレクトする． |


### 2.4 新規機能実装
このシステムのメインファイルは webpro_06 ディレクトリ内の app119.js というファイルであり，このファイル内で3機能すべてのルーティング定義やデータ配列・補助関数の定義を行う．
ExpressフレームワークとテンプレートエンジンEJSを使用しており，基本構成は以下の通りである．

- 静的ファイルの配信：app.use("/public", express.static(__dirname + "/public")); により，/public ディレクトリ配下の index.html，register.html，trash.html，stock.html を提供する．

- POSTデータの解析：app.use(express.urlencoded({ extended: true })); により，各編集・登録フォームから送信された req.body の値を取得する．
- テンプレートエンジンの設定：app.set('view engine', 'ejs'); により，./views ディレクトリ内の9つの .ejs ファイル（register*.ejs，trash*.ejs，stock*.ejsなど）をレンダリング対象とする．
- 新規機能の追加手順：新たに4つ目の業務機能を追加したい場合は，app119.js 内に let でデータ格納用配列を定義し，既存機能と同様に app.get / app.post によるCRUDルートを記述する．あわせて ./public に新規登録用HTMLファイルを， ./views に一覧・詳細・編集用の3つの .ejs ファイルを作成し，res.render('テンプレート名', { data: 配列名 }); の形式でデータを渡す．

### 2.5 エラーの対処
仮にサーバを立ち上げた際にエラーを吐いた際，変数関連のエラー（ReferenceError 等）が検出されていれば，参照不足か変数の未定義がほとんどである．その場合は app119.js を編集し，変数が定義されていない場合は let で定義を行う．
その他，開発時によく発生するエラーと対処法は以下の通りである．

- テンプレート未検出エラー（Failed to lookup view）：res.render() に指定した名前（例：register_detail，trash_edit，stock）と ./views ディレクトリ内の .ejs ファイル名が一致しているか確認する．特にタイプミスなどによるテンプレート未検出エラーが発生しやすい．registerをregistrなどの人的ミスが非常に多いため，ファイル名をそのままコピー&ペーストすることで対策となる．
- ルーティング不一致（Cannot GET /... / Cannot POST /...）：フォームの action 属性（例：/register/update/<%= numr %>）や method 属性（POST）と，app119.js 側のルート定義が一致しているか確認する．また，/register/create 等の固定パスが /register/:number よりも前に定義されているかを確認する必要がある．定義順が違う場合にこのエラーが発生するため，リリースの際に定義順をを確認する．
- 配列参照エラー（Cannot read properties of undefined）**：URLパラメータ :number が配列（registers，trash，stock）の範囲外を指していないか確認する．


## 3. システム管理者向け仕様書

### 3.1 はじめに
本システムはNode.jsおよびExpress上で動作するWebアプリケーションであり，3つの業務機能（レジ別日別売上管理・廃棄品管理・在庫管理ツール）のすべてのデータはサーバープロセスのメモリ（RAM）上で管理している．本章では，本システムの動作要件，導入手順，運用操作，およびエラー発生時の対処方法について記載する．

### 3.2 動作要件
本システムを稼働させるためのサーバー環境要件は以下の通りである．

- ランタイム：Node.js 
- ネットワーク：TCPポート 8080 が利用可能であること
- 実行環境 ：ターミナルやWindowsPowerShell等の実行環境があること

### 3.3 導入手順
1. リポジトリの取得・ファイル構成の確認：ターミナルより git clone を実行するか，以下のファイル一式を webpro_06 ディレクトリ配下に配置する．
  - メインプログラム：app119.js
  - テンプレートファイル（/views）：register.ejs，register_detail.ejs，register_edit.ejs，trash.ejs，trash_detail.ejs，trash_edit.ejs，stock.ejs，stock_detail.ejs，stock_edit.ejs
  - 静的ファイル(html)（/public）：index.html，register.html，trash.html，stock.html

2. 依存パッケージのインストール：webpro_06 ディレクトリ内で以下のコマンドを実行し，ExpressおよびEJSをインストールする．

   $ npm install

### 3.4 運用操作

#### 3.4.1 システムの起動
webpro_06 ディレクトリ内で以下のコマンドを実行し，アプリケーションを起動する．

$ node app119.js

起動に成功すると，ターミナルに Example app listening on port 8080! と表示され，プロセスはフォアグラウンドで待機状態となる．
管理者はブラウザより以下の各URLへアクセスし，全機能が正常に表示されることをもって稼働確認を行う．

- ホーム画面：http://localhost:8080/public/index.html
- 機能1（レジ別日別売上管理）一覧：http://localhost:8080/register
- 機能2（廃棄品管理）一覧：http://localhost:8080/trash
- 機能3（在庫管理ツール）一覧：http://localhost:8080/stock

また，ターミナルから telnet localhost 8080 を用いてHTTPリクエスト（GET /register HTTP/1.1 等）を送信し，200 OK が返却されることでも確認できる．

#### 3.4.2 システムの停止
メンテナンス等でシステムを停止させる場合は，実行中のターミナルにおいて以下のキー操作を行う．

Ctrl + C

### 3.5 運用上の注意
注意点として，本システムは簡易的なデータ管理方式を採用しており，3機能のデータはすべてサーバー内の配列変数（registers，trash，stock）としてメモリ（RAM）上に保持される．そのため，サーバーを再起動または停止すると，運用中に登録・編集・削除された全データは消失し，app119.js 内に記述された初期サンプルデータ（各2件）の状態にリセットされる．重要な業務記録を長期保存する場合は，停止前にバックアップファイルの作成や別途記録を残すなどの運用上の配慮が必要である．

### 3.6 エラー対処
運用・起動時に発生する代表的なエラーとその対処法は以下の通りである．

- モジュール不足エラー（Cannot find module 'express' 等）：依存パッケージが未インストールである．webpro_06 ディレクトリ内で npm install を再実行する．
- ポート競合エラー（Error: listen EADDRINUSE: address already in use :::8080）：TCPポート 8080 が別のプロセス（前回停止し忘れたNode.jsプロセス等）によってすでに使用されている．該当プロセスを停止するか，app119.js 末尾の app.listen(8080, ...) のポート番号を変更する．
- ファイル未検出エラー（Cannot find module '.../app119.js'）：コマンド実行時のカレントディレクトリが誤っている．ls コマンドで app119.js の存在を確認し，cd webpro_06 で移動してから再実行する．


## 4. 利用者向け仕様書

### 4.1 はじめに
本システムは，スーパーマーケットの店員が日々の店舗業務を効率的に記録・管理するためのWebアプリケーションである．ブラウザ上から簡単に操作でき，「レジ別 日別売上管理」「廃棄品管理」「在庫管理ツール」の3つの業務機能を備えている．
本章では，3つの機能のうち代表的なシステムである「レジ別 日別売上管理」（店舗内6台のレジごとに紙幣・硬貨の枚数を入力し，合計金額を自動計算して日別に記録・管理する機能）を例に，画面の見方と操作方法について解説する．

### 4.2 使用方法
普段Webサイトを閲覧する際に使用しているブラウザ（Google Chrome，Microsoft Edge，Safariなど）を起動し，アドレスバーにホーム画面のURL http://localhost:8080/public/index.html を入力してアクセスする（図4）．ホーム画面から「レジ別 日別売上管理」のリンクを選択して一覧画面（http://localhost:8080/register）へ移動する．
またシステムを起動し，管理している端末(サーバー端末)以外の端末上で本システムにアクセスしたい場合には
{http://[使用しているWi-FiネットワークのIPアドレス]:8080/register}
とアクセスすることでスマートフォンといった別端末でもアクセスが可能である．しかし注意点としてシステム管理端末が使用しているネットワークと同じネットワークのIPアドレスを使用しなければならないため，注意が必要である．

1. 一覧の確認：一覧画面（図5）を開くと，これまでに登録されたデータ番号と「記録年月日（レジ番号）」がリスト形式で表示される．ホーム画面へ戻りたい場合は画面下部の「ホームに戻る」をクリックする．表示画像ではダミーデータのデータ番号2:(2026-01-02(レジ2))のデータのみが表示されている．ここから画像内の追加ボタンを押下し，データの追加を行う．

2. 新規データの追加：一覧画面下部の「追加」（または詳細画面の「追加フォームに戻る」）をクリックし，新規登録画面（図6）で年月日・レジ番号（レジ1〜6）・各紙幣と硬貨の枚数を入力して登録ボタンを押す．一覧画面へ自動的に戻り，入力したデータがリストの末尾に追加されていることを確認する．追加後，データ一覧表示画面に進むとデータが新規登録された画面が出力される(図7)

3. 詳細の確認：一覧画面の「記録年月日（レジ番号）」のリンクをクリックすると「格納金額詳細」（図8）が開き，1万円札から1円玉までの各金種の枚数・金額および合計金額を確認できる．一覧画面へ戻りたい場合は「追加履歴に戻る」をクリックする．

4. データの編集・更新：詳細画面（図6）下部に表示されているリンク「詳細の編集」をクリックすると編集画面（図9）が開く．データ番号以外の項目（年月日・レジ番号・各金種の枚数）を修正し，「更新」ボタンを押すと合計金額が自動再計算されて一覧画面へ戻る．再び詳細画面を開いて変更内容が反映されていることを確認する．
5. **データの削除**：詳細画面（図6）の「データ削除」をクリックすると該当データが削除され，一覧画面へ戻る．一覧から該当データが消えていることを確認する．図10ではデータ2を削除した後の画面である．その結果図10には新規登録したデータ3のみが表示されている．

### 4.3 表示例

##### ホーム画面の表示例
![](./img/home.png)

図4：ホーム画面の表示例

##### 一覧画面の表示例
![](./img/old.png)

図5：レジ別日別売上管理 一覧画面

#### 新規登録画面の記入例
![](./img/add.png)

図6：レジ別日別売上管理 新規登録画面

#### 新規データ追加後の表示例
![](./img/after_add.png)

図7：レジ別日別売上管理 データ追加後画面

#### 詳細画面の表示例
![](./img/detail.png)

図8：レジ別日別売上管理 詳細画面

#### 編集画面
![](./img/edit_after.png)

図9：レジ別日別売上管理 編集画面

#### データ削除後画面
![](./img/new.png)
図10：レジ別日別売上管理 データ2削除後画面