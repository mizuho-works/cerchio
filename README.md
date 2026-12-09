# Cerchio ホームページ

Cerchio（チェルキオ）のホームページ制作用リポジトリです。

## 公開URL

**https://mizuho-works.github.io/cerchio/** （`docs/index.html`）

デザインは比較した4案の中から **「白×波ライン」** に決定しました。

| ページ | URL | ファイル |
|---|---|---|
| トップページ（白×波ライン） | https://mizuho-works.github.io/cerchio/ | `docs/index.html` |
| PitchNota（アプリ紹介） | https://mizuho-works.github.io/cerchio/pitchnota/ | `docs/pitchnota/` |

- `docs/assets/` … 共通の画像・CSS・JS（`site.css` / `site.js` はスクロール時の表示とページ上部へ戻るボタン）
- `docs/assets/icons/` … アイコン（[Lucide](https://lucide.dev/) v0.460.0、ISCライセンス。`LICENSE.txt` 同梱）
- `docs/navy/` `docs/goal/` `docs/pitch/` `docs/consult/` `docs/dark/` … 比較段階の旧URL。トップページへ自動で移動します
- 不採用の案（ゴールネット・青空のピッチ・ミント×リング）は git の履歴に残っています
- `site-copy.md` … 最初に作った原稿（現在のページの文章とは一部異なります）

## ロゴと配色

ロゴ（`docs/assets/cerchio-logo.png`＝通常版、`docs/assets/cerchio-logo-white.png`＝青い背景用の白抜き版）の色に合わせています。

| 役割 | 色 |
|---|---|
| ブランドブルー（ロゴの青。見出しの強調など） | `#2A4C88` |
| ディープブルー（濃い背景・フッター） | `#1B3465` |
| ブランドグリーン（ロゴの緑。飾り・アクセント） | `#16904B` |
| ボタン・バッジ用の濃いグリーン（白文字が読める濃さ） | `#137A40` |
| 本文の濃紺 | `#12203F` |

- ロゴの色は、元画像（CMYK）のカラープロファイルで変換して取っています。濃い背景の上では明るい緑 `#6FD59A` を使います
- `docs/assets/illustrations/` のイラストも、青と緑に色味を寄せ直してあります

## 状態

- デザイン決定済み。お問い合わせフォームはまだ送信機能がありません。
- 各ページに `noindex` が入っており、検索エンジンには表示されません。本番公開時に外します。
