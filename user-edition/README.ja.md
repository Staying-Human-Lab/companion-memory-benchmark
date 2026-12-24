# User Edition

**プレアルファ · v0.1.0-pre.16**

[English](README.md) | [Русский](README.ru.md) | 日本語 | [简体中文](README.zh-Hans.md)

User Edition は、現在利用している AI アシスタント・チャットボット・コンパニオンが以前のやり取りを何を覚えているか、またどれほど正確に思い出せるかを自分で確認できる実践的なセルフチェックです。

API やプログラミング、会話履歴全体のエクスポート、CMB へのプライベートな会話の送信は一切不要です。回答の評価はすべてローカルで行います。異なるユーザー同士の結果は、統制された直接比較可能な製品スコアではありません。

## 利用可能な資料

- [実践ガイド](ja/guide_ja.md) - バージョン 0.1。
- [会話エクスポートを使った記憶チェック](ja/export-check_ja.md) - サービスからチャット履歴アーカイブを取得できた場合のステップバイステップ手順（ブラウザでの手動確認・別の外部 AI での照合、プライバシー配慮、定型プロンプト付き）。
- [任意のローカル記録テンプレート](ja/report-template_ja.md)。
- [Web フォーム（GitHub Pages）](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/#ja) - ブラウザ上で動作し、入力された回答が CMB に送信されることはありません（ガイドを含めて完全にオフラインで利用する場合は、リリースアーカイブをダウンロードして `START.html` を開くか、リポジトリ内の [`index.html`](web/index.html#ja) を開いてください）。
- [架空の回答を用いたレポート例](ja/example-report_ja.md)。
- [評価方法論（詳細版）](../methodology/ja/evaluation-methodology.md) - バージョン 0.2。
- [エラー分類](../methodology/ja/error-taxonomy.md) - 作業用分類 F01-F29（記憶エラー 29 類型）。
- [任意：AI アシスタント経由の MCP 検証](ja/mcp-agent_ja.md) - Model Context Protocol（対応プラットフォームのみ）。

## 開発中の項目

以下の User Edition 資料はまだ公開準備中です：

- カテゴリ別の追加テーマ別質問セット（基本の 10 問および CSR を補完する任意モジュール）。
- 独立した検証に基づく追加の評価済み回答例。

実践ガイドと Web フォームには、すでに基本の 10 問、CSR、および最大 10 件の自由な質問カードが含まれています。手元の会話履歴に合う 1 問から始めてください。追加のテーマ別質問セットは独立したモジュールとして順次追加されます。ロシア語原典のガイドおよび評価方法論、ならびに ChatGPT により翻訳・確認された英語訳は Nesertes によって現在の利用が承認されており（ネイティブ話者からの表現フィードバックを歓迎します）、`ja` および `zh-Hans` 版は `EN + RU` 原典から作成されています。独立したパイロット検証はまだ完了していません。

---

## 独立研究への支援

CMB は Staying Human Lab のもとで開発されています。この取り組みは [支援ページ](https://github.com/Staying-Human-Lab/.github/blob/main/DONATE.ja.md) から支援できます。支援は任意であり、研究手法や結果に影響することはありません。

[プロジェクト概要（README）](../README.ja.md)
