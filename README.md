# Miya Live Translate — Prototype 1.0

日文語音辨識 → 參考前文的繁體中文情境翻譯。此版本先使用瀏覽器麥克風，不會擷取其他 App 的系統音訊。

## 需要準備
- Node.js 18 或更新版本
- OpenAI API key（放在伺服器環境變數，不要放進前端）
- 支援 Web Speech API 的瀏覽器；需透過 HTTPS 或 localhost 開啟

## 本機啟動
1. 解壓縮專案。
2. 在專案資料夾執行 `npm install`。
3. 將 `.env.example` 複製為 `.env`，填入 `OPENAI_API_KEY`。
4. 執行 `npm start`。
5. 在電腦瀏覽器開啟 `http://localhost:3000`。

## 手機測試
部署到支援 Node.js 的 HTTPS 主機（例如支援 Node runtime 的部署平台），並在手機 Chrome 開啟部署網址。首次使用時允許麥克風權限。

## 目前限制
- `SpeechRecognition` / `webkitSpeechRecognition` 的支援因瀏覽器而異；Android Chrome 的行為、語音服務可用性及連線需求需實機測試。
- 瀏覽器語音辨識通常會把音訊送往瀏覽器供應商的語音服務處理；請避免在未確認隱私需求前輸入敏感內容。
- 此版只收取網頁可取得的麥克風音訊，不能直接擷取手機其他 App 的系統播放音訊。
- 語音辨識回傳片段可能被切分或重複，這是原型版，後續可加入句段合併、去重與串流翻譯。
- 對話紀錄存在目前瀏覽器的 LocalStorage。清除網站資料會一併清除紀錄。
- API 呼叫會產生費用，費用依帳戶與模型定價而定。

## API
`POST /api/translate`
```json
{ "text": "日本語の文", "context": ["前の日本語"] }
```
回傳：
```json
{ "translation": "繁體中文譯文" }
```
