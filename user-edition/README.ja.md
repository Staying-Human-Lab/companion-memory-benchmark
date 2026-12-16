# User Edition

**プレアルファ · v0.1.0-pre.10**

[English](README.md) | [Русский](README.ru.md) | 日本語 | [简体中文](README.zh-Hans.md)

User Edition は、現在利用している AI アシスタント・チャットボット・コンパニオンが以前のやり取りを何を覚えているか、またどれほど正確に思い出せるかを自分で確認できる実践的なセルフチェックです。

API やプログラミング、会話履歴全体のエクスポート、CMB へのプライベートな会話の送信は一切不要です。回答の評価はすべてローカルで行います。異なるユーザー同士の結果は、統制された直接比較可能な製品スコアではありません。

## 利用可能な資料

- [実践ガイド](ja/guide_ja.md) - バージョン 0.1。
- [任意のローカル記録テンプレート](ja/report-template_ja.md)。
- [Web フォーム（GitHub Pages）](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/#ja) - ブラウザ上で動作し、入力された回答が CMB に送信されることはありません（ガイドを含めて完全にオフラインで利用する場合は、リリースアーカイブをダウンロードして `START.html` を開くか、リポジトリ内の [`index.html`](web/index.html#ja) を開いてください）。
- [架空の回答を用いたレポート例](ja/example-report_ja.md)。
- [評価方法論（詳細版）](../methodology/ja/evaluation-methodology.md) - バージョン 0.2。
- [エラー分類](../methodology/ja/error-taxonomy.md) - 作業用分類 F01-F29（記憶エラー 29 類型）。
- [任意：AI アシスタント経由の MCP 検証](ja/mcp-agent_ja.md) - Model Context Protocol（対応プラットフォームのみ）。

## 開発中の項目

以下の User Edition 資料はまだ公開準備中です：

- 完全版質問集（初期目標：40〜50 問）。
- 短縮版質問集（10〜12 問）。
- カバレッジマトリクスおよび検証済み評価例。
- 独立パイロット検証およびテスト対象システムのアーキテクチャ別検証結果。
- 今後の多言語ローカライズ（`ja` と `zh-Hans` の本ドラフトはネイティブ話者による校正・フィードバックを歓迎します）。
- 任意の 18+ モジュール。
