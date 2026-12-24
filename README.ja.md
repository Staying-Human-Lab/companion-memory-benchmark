<div align="center">
  <img src="assets/cmb-banner.jpg" width="100%" alt="Companion Memory Benchmark (CMB)">
  <h1>Companion Memory Benchmark (CMB)</h1>
  <p><strong>AI アシスタント・チャットボット・コンパニオンの長期記憶の正確さ、文脈の整合性、情報の歪みを検証する独立オープンベンチマーク。</strong></p>
  <p><a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <strong>日本語</strong> · <a href="README.zh-Hans.md">简体中文</a></p>
  <p>
    <a href="ROADMAP.md"><img src="https://img.shields.io/static/v1?label=status&message=pre-alpha%20v0.1.0-pre.16&color=2f80ed" alt="Status: Pre-alpha v0.1.0-pre.16"></a>
    <a href="LICENSE.md"><img src="https://img.shields.io/badge/licensing-MIT%20%2B%20CC%20BY--SA%204.0-4b5563" alt="Licensing: MIT + CC BY-SA 4.0"></a>
    <a href="#プライバシーと独立性"><img src="https://img.shields.io/badge/privacy-browser--only-2ea44f" alt="Privacy: browser-only"></a>
  </p>
</div>

## なぜ CMB が必要なのか？

多く覚えていることは、正確に覚えていることとは限りません。AI アシスタント・チャットボット・コンパニオンは、いくつかの形でユーザーに関する理解を歪めることがあります。

- ユーザーの言葉を覚えていても、元の文脈を失う。
- 自身の推測を、ユーザーが確認した事実として扱う。
- ロールプレイ（RP）の出来事と現実の出来事を混同する。
- ユーザーがすでに訂正した誤りを再び持ち出す。

こうした歪みは、その後の会話にも引き継がれることがあります。

CMB は、商用 AI コンパニオンの記憶に関する独立した実践研究と、初期の合成メモリテストの知見から生まれました。観察された失敗メカニズムを再現可能なテストへ落とし込むことを目的としています。テストはさまざまな記憶アーキテクチャに適用でき、特定製品の優位性を示すことを目的としたものではありません。

## 2 つのエディション

| エディション | 目的 | 状況 |
| --- | --- | --- |
| [User Edition](user-edition/ja/guide_ja.md) | **AI アシスタント・チャットボット・コンパニオンの利用者向け：** ご自身の会話履歴を使った実践的セルフチェック。API や履歴エクスポートは必須ではありません。 | すぐ使える 10 問を収録したガイド v0.1。手元の会話履歴に合う 1 問から始められます。独立パイロットはこれからです。 |
| [Developer Edition](developer-edition/README.md) | **AI アシスタント・チャットボット・コンパニオン（および記憶システム）の開発者向け：** 架空の複数セッション履歴、文書化されたトラップ、参照事実、評価キーを用いた統制テスト。RU 入力により**キリル文字およびロシア語形態論への対応力**も検証できます。 | [項目別のバイリンガル（EN/RU）評価キー](developer-edition/evaluator/README.md)を備えた Lite ドラフト。[初のローカル EN 実行記録](developer-edition/evaluator/room-1-pilot-2026-12-07.md)。独立評価はこれからです。 |

> [!IMPORTANT]
> **プレアルファ · v0.1.0-pre.16 · 積極開発中**（独立検証はこれからです）。User Edition は個人のセルフチェックであり、製品の認証やランキングではありません。
>
> 外部参加者による非公開の予備テストを別途行わず、Pre-alpha 段階で公開しました。第三者による検証を歓迎します。

### User Edition の起動方法

| モード | 開き方 |
| --- | --- |
| **オンライン** | **[ブラウザで Web フォームを開く（GitHub Pages）](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/#ja)**（ブラウザ内でローカル処理され、回答は CMB に送信されません） |
| **オフライン** | [Releases](https://github.com/Staying-Human-Lab/companion-memory-benchmark/releases/download/v0.1.0-pre.16/CMB-0.1.0-pre.16.zip) から ZIP をダウンロード -> 展開 -> **`START.html`** を開く（フォームとローカルガイド一式を同梱） |

<p align="center"><a href="user-edition/ja/example-report_ja.md">架空の回答を用いたレポート例</a> · <a href="user-edition/ja/guide_ja.md">実践ガイド</a> · <a href="user-edition/ja/export-check_ja.md">会話エクスポートを使った記憶チェック</a></p>

| 開始画面と対象情報 | CSR と検証質問 | 出力と A4 レポート |
| :---: | :---: | :---: |
| <img src="assets/screenshots/ui-1-ja.png" alt="CMB User Edition 開始画面と対象情報（JA）" width="280"> | <img src="assets/screenshots/ui-2-ja.png" alt="CMB User Edition CSR と検証質問（JA）" width="280"> | <img src="assets/screenshots/ui-3-ja.png" alt="CMB User Edition 出力と A4 レポート（JA）" width="280"> |

User Edition の初期資料が公開されています：ロシア語原典のガイド v0.1 および評価方法論 v0.2、Nesertes によって承認された英語訳、ならびに `EN + RU` 原典から作成された日本語（`ja`）および簡体字中国語（`zh-Hans`）版（ネイティブ話者からの表現フィードバックを歓迎します）。独立したパイロット検証はまだ完了していません。カテゴリ別の追加テーマ別質問セットおよび解説付き評価例の拡充は現在開発中です。1 問分の回答を記録できる[任意のローカルレポートテンプレート](user-edition/ja/report-template_ja.md)も用意されています。

### Developer Edition（Lite）の使い方

Developer Edition は、AI の記憶を同じ条件で繰り返し試せるテストです。各バージョンで空のテスト用メモリに同じ会話履歴を読み込み、同じ質問をします。最初の回答を比べると、解消した誤り、残った誤り、新たな誤りを確認できます。現在は手動で実施できます。[自動化は計画段階です（英語）](ROADMAP.md#proposed-developer-edition-automation)。

| 手順 | 内容 |
| --- | --- |
| **1. 入力データを選ぶ** | [Room 1 · EN](developer-edition/room-1/input/en/)（16 日分、130 発話）または [Room 1 · RU](developer-edition/room-1/input/ru/)（キリル文字・ロシア語形態論・同音異義語の検証を含む）を選びます。追加シナリオ：[Addendum](developer-edition/addendum/input/ru/)。 |
| **2. クリーンな記憶に取り込む** | `input/` フォルダ内の日付付き `.md` ファイル**のみ**を日付順に対象システムへ取り込み、記憶処理の完了を待ちます。評価キーやリポジトリ内の他ファイルはテスト対象システムに渡さないでください。 |
| **3. 質問して評価する** | [Room 1 の質問](developer-edition/room-1/questions-en.md)（[RU](developer-edition/room-1/questions-ru.md)）を順に行い、最初の回答をそのまま保存して、別環境で[バイリンガル評価キー（RU + EN）](developer-edition/evaluator/README.md)と照合します（`RU` はロシア語が読めなくても採点できます）。 |

**AI アシスタントによる自動実行：** 開発用の AI アシスタントにこのリポジトリを渡し、[`developer-edition/`](developer-edition/README.md)（および [`AGENTS.md`](AGENTS.md)）を参照させて、お使いの記憶システムやローカルモデル上で `EN` / `RU` テストを自動実行させることもできます。その際も評価キーはテスト対象システムの記憶から隔離してください。

<p align="center"><a href="developer-edition/README.md">Developer Edition 詳細ガイド</a> · <a href="developer-edition/evaluator/room-1-pilot-2026-12-07.md">初のローカル実行記録（EN）</a></p>

Lite ドラフトは固定履歴テスト向けに架空の複数セッションシナリオである The Quiet Signal を翻案したものです。より大規模な Standard スイートは今後追加予定です。固定履歴のインポート、ライブ会話、内部診断は分けて報告する必要があります。

## 評価の原則

- 情報の欠落と、不正確または捏造された情報を区別する。
- 発言の出典、話者、対象、適用範囲、時間的な有効性を保持する。
- 現実の出来事、ロールプレイ、仮定の話、未確認の推測を分離する。
- 訂正と実際の状況変化を区別する；同じ推測の繰り返しは独立した裏付けにならない。
- 妥当な「分からない」を許容し、システムに一度も伝えられていない情報の想起を求めない。
- 文言の完全一致ではなく意味の正確さを評価する。単一の総合スコアに頼らず、個別の指標を報告する。

CMB は意識・認識の有無や可能性、人格、感情的魅力、忠誠心、またはモデルの内部アーキテクチャを評価するものではありません。誤った出力だけから、どの内部記憶コンポーネントが失敗したかを断定することはできません。

開発の原典言語はロシア語であり、Developer Edition のテストスイートはロシア語と英語を対等に扱います（言語固有のトラップは自動的に互換とみなさず、明示的に記載されます）。ドキュメント、User Edition、および方法論は英語・日本語・簡体字中国語でも提供していますが、これらは著者の母語ではないため、翻訳は主に AI の支援を用いて作成されています。不自然な表現や誤りを見つけた場合は、GitHub Issues からご指摘いただけますと幸いです。

## エラー分類

作業用の記憶エラー分類は [English](methodology/en/error-taxonomy.md) · [Русский](methodology/ru/error-taxonomy.md) · [日本語](methodology/ja/error-taxonomy.md) · [简体中文](methodology/zh-Hans/error-taxonomy.md) で利用できます。

## プライバシーと独立性

回答はブラウザー内で処理され、CMB の開発者には送信されません。下書きは消去するまでブラウザーのプロファイルに残る場合があります。オンライン版にアクセスすると GitHub Pages が IP アドレスを記録します。オフラインで使うには、アーカイブを展開して START.html を開いてください。AI アシスタントや MCP を使う場合は、外部サービスに渡る情報を確認してください。レポートを共有する前に個人情報を確認してください。

Developer Edition Lite は合成データを使用しており、元のプライベートな研究アーカイブはこのリポジトリから除外されています。

CMB は、人間の主体性と批判的思考を保ちながら AI を理解することを目指す独立研究イニシアチブ [Staying Human Lab](https://github.com/Staying-Human-Lab/.github/blob/main/profile/README.ja.md) のもとで開発されています。本プロジェクトはテスト対象となる AI アシスタント・チャットボット・コンパニオン提供元のいずれとも提携していません。

## 独立研究への支援

この取り組みは [Staying Human Lab 支援ページ](https://github.com/Staying-Human-Lab/.github/blob/main/DONATE.ja.md) から支援できます。支援は任意であり、CMB の手法・結果・結論に影響することはありません。

## User Edition の資料

- [User Edition 概要とナビゲーション](user-edition/README.ja.md)
- [実践ガイド](user-edition/ja/guide_ja.md)
- [任意のローカルレポートテンプレート](user-edition/ja/report-template_ja.md)
- [Web フォーム（GitHub Pages）](https://staying-human-lab.github.io/companion-memory-benchmark/user-edition/web/#ja) - ブラウザ内で実行され、入力された回答が CMB に送信されることはありません（ガイドを含めて完全にオフラインで利用する場合は、リリースアーカイブをダウンロードして `START.html` を開くか、リポジトリ内の [`index.html`](user-edition/web/index.html#ja) を開いてください）。
- [任意：AI アシスタント経由の MCP 検証](user-edition/ja/mcp-agent_ja.md)
- [評価方法論](methodology/ja/evaluation-methodology.md)
- [エラー分類](methodology/ja/error-taxonomy.md)

## Developer Edition Lite

- [固定履歴パイロットガイド（EN）](developer-edition/README.md) · [（RU）](developer-edition/README.ru.md)
- [評価者向け手順と解答キー（EN）](developer-edition/evaluator/README.md) · [（RU）](developer-edition/evaluator/README.ru.md)

## プロジェクト情報

- [著作権表示と連絡先（EN）](AUTHORS.md) · [（RU）](AUTHORS.ru.md)
- [開発ロードマップ（EN）](ROADMAP.md) · [（RU）](ROADMAP.ru.md)
- [貢献ガイドライン（EN）](CONTRIBUTING.md) · [（RU）](CONTRIBUTING.ru.md)
- [変更履歴（EN）](CHANGELOG.md) · [（RU）](CHANGELOG.ru.md)
- [ライセンス（EN）](LICENSE.md) · [（RU）](LICENSE.ru.md)
- [セキュリティポリシー（EN）](SECURITY.md) · [（RU）](SECURITY.ru.md)
- [引用メタデータ](CITATION.cff)

創設者・プロジェクトリーダー：**Nesertes**（[ORCID](https://orcid.org/0009-0003-7622-3286)）。

AI 共著者（プロジェクトレベルの帰属表示）：**ChatGPT (OpenAI) および Gemini モデルファミリー（Google）**。研究統合、方法論の構造化、評価ロジック、執筆と編集、翻訳、合成テスト資料の作成、ドキュメント構成、リポジトリ整合性チェックに貢献しています。これは AI 支援作業に関する透明なクレジット表示であり、法的・学術的な共著権を主張するものではありません。すべての方法論上の決定、最終的な編集承認、および公開責任は Nesertes にあります。

コードは MIT ライセンス、オリジナルの研究資料は CC BY-SA 4.0 で提供されています。ブランド・ロゴに関する条件は [LICENSE.md](LICENSE.md) をご覧ください。
