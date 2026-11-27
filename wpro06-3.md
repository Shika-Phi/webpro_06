```mermaid
stateDiagram-v2
entry --> home
home --> zero
home --> deta
zero --> データ削除
deta --> L1正則化
L1正則化 --> 寄与度の高いデータ
L1正則化 --> 寄与度の低いデータ
寄与度の低いデータ --> 削除
寄与度の高いデータ　--> predict関数
predict関数　--> 整数型で補正

entry : データ入力
home : float->int 変換
zero : 0データ
deta : 非ゼロデータ
```