// Transient deployment notice; never commit generated documentation.
import { readFileSync, writeFileSync } from 'node:fs';
const notices = {
  "": "Mini Panel 1.5.0 has been temporarily withdrawn. The notes below describe the corrected 1.5.0, which is not yet available. The latest stable release is 1.4.1; wait for the corrected release before installing on Alpine.",
  "vi": "Mini Panel 1.5.0 đã tạm thời được gỡ. Nội dung bên dưới mô tả bản 1.5.0 đã sửa lỗi nhưng chưa được phát hành lại. Bản ổn định hiện tại là 1.4.1; hãy chờ bản sửa trước khi cài đặt trên Alpine.",
  "zh": "Mini Panel 1.5.0 已暂时撤回。以下说明适用于尚未重新发布的修正版 1.5.0。当前稳定版为 1.4.1；请等待修正版发布后再在 Alpine 上安装。",
  "ja": "Mini Panel 1.5.0 は一時的に公開を取り下げています。以下は未公開の修正版 1.5.0 の説明です。現在の安定版は 1.4.1 です。Alpine へのインストールは修正版の公開をお待ちください。",
  "ko": "Mini Panel 1.5.0 배포가 일시 중단되었습니다. 아래 내용은 아직 재배포되지 않은 수정 버전 1.5.0에 해당합니다. 현재 안정 버전은 1.4.1이며 Alpine 설치는 수정 버전 출시 후 진행하세요.",
  "de": "Mini Panel 1.5.0 wurde vorübergehend zurückgezogen. Die folgenden Hinweise betreffen die noch nicht veröffentlichte korrigierte Version 1.5.0. Die aktuelle stabile Version ist 1.4.1. Warten Sie mit der Alpine-Installation auf die korrigierte Version.",
  "fr": "Mini Panel 1.5.0 a été temporairement retiré. Les informations ci-dessous concernent la version corrigée 1.5.0, pas encore republiée. La version stable actuelle est 1.4.1 ; attendez le correctif avant toute installation sur Alpine.",
  "es": "Mini Panel 1.5.0 se ha retirado temporalmente. Las notas siguientes describen la versión corregida 1.5.0, aún no publicada. La versión estable actual es 1.4.1; espere la versión corregida antes de instalar en Alpine.",
  "pt-br": "O Mini Panel 1.5.0 foi retirado temporariamente. As notas abaixo referem-se à versão corrigida 1.5.0, ainda não republicada. A versão estável atual é 1.4.1; aguarde a versão corrigida antes de instalar no Alpine.",
  "id": "Mini Panel 1.5.0 ditarik sementara. Catatan berikut menjelaskan 1.5.0 yang telah diperbaiki tetapi belum diterbitkan kembali. Versi stabil saat ini adalah 1.4.1; tunggu rilis perbaikan sebelum memasang di Alpine.",
  "ru": "Mini Panel 1.5.0 временно отозван. Информация ниже относится к исправленной версии 1.5.0, которая ещё не опубликована. Текущая стабильная версия — 1.4.1; дождитесь исправленного выпуска перед установкой на Alpine.",
  "tr": "Mini Panel 1.5.0 geçici olarak geri çekildi. Aşağıdaki notlar henüz yeniden yayımlanmamış düzeltilmiş 1.5.0 sürümünü anlatır. Mevcut kararlı sürüm 1.4.1; Alpine kurulumu için düzeltme sürümünü bekleyin.",
  "th": "Mini Panel 1.5.0 ถูกถอนชั่วคราว ข้อมูลด้านล่างเป็นของรุ่นแก้ไข 1.5.0 ที่ยังไม่ได้เผยแพร่อีกครั้ง รุ่นเสถียรปัจจุบันคือ 1.4.1 กรุณารอรุ่นแก้ไขก่อนติดตั้งบน Alpine",
  "fil": "Pansamantalang inalis ang Mini Panel 1.5.0. Ang mga tala sa ibaba ay para sa naayos na 1.5.0 na hindi pa muling nailalabas. Ang kasalukuyang stable na bersyon ay 1.4.1; hintayin ang naayos na release bago mag-install sa Alpine."
};
for (const [lang, notice] of Object.entries(notices)) {
  const path = 'src/content/docs/' + (lang ? lang + '/' : '') + 'install.md';
  const source = readFileSync(path, 'utf8');
  const next = source.replace(/^(---\r?\n[\s\S]*?\r?\n---\r?\n)/, '$1\n:::caution\n' + notice + '\n:::\n');
  if (next === source) throw new Error('Missing frontmatter: ' + path);
  writeFileSync(path, next);
}
