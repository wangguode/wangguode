# The missing USD 800 deposit / 消失的 800 美元

[English profile](../README.md) · [中文主页](../README.zh-CN.md) · [Run the example](./reconcile.mjs)

A synthetic statement starts at **USD 10,000.00**. The four transactions are `+2500.00`, `−125.50`, `+800.00` and `−800.00` USD. The statement lists a closing balance of **USD 12,374.50**.

If the parser drops the last two lines, the net movement is unchanged. Total credits fall from USD 3,300 to USD 2,500. A closing-balance check alone cannot catch this.

![The two missing rows have equal and opposite amounts](../assets/ledger.png)

Download [reconcile.mjs](./reconcile.mjs) and run `node reconcile.mjs`. No packages, account or bank data are needed. The script uses integer cents. It compares each extracted amount against the source line with the same ID.

| Input | Calculated close | Review lines |
| --- | ---: | --- |
| All rows | 12,374.50 | None |
| Omit debit | 12,500.00 | 2 |
| Debit off by one cent | 12,374.49 | 2 |
| Omit both USD 800 rows | 12,374.50 | 3, 4 |

## Compare with the application

I also ran these four inputs through the [StatementFlow balance function](https://github.com/wangguode/statementflow-ai/blob/1c86a38187db96b9371893aa98efc1b25f732537/src/lib/schema.ts). Both the complete statement and the one missing the pair returned `isBalanced: true`. The difference showed up in `totalCredits`: 3,300 versus 2,500. This checks the calculation after extraction, not the PDF parser.

**Limit:** this is an independent test harness, not a live bank integration or a claim that the app can recover missing rows without a reference. The row check needs a trustworthy source to compare against.

**中文说明**：这是独立的合成数据实验。把最后两笔等额收支同时删掉，期末余额仍为 12,374.50 美元，收入却从 3,300 降到了 2,500 美元。逐行检查依赖一份可信的原始记录；只有期末余额，无法判断究竟漏了哪两笔。
