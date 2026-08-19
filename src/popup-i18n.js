const pageStatus = document.querySelector("#pageStatus");
const imageList = document.querySelector("#imageList");

function translateStatus(text) {
  const exact = new Map([
    ["미리보기 모드", "Preview mode"],
    ["내 이미지 전체를 불러오는 중", "Loading all My Images"],
    ["전체 대화를 스크롤하며 스캔 중", "Scanning entire conversation"],
    ["현재 로드된 이미지만 스캔 중", "Scanning loaded images"],
    ["현재 화면 스캔 중", "Scanning current view"],
    ["프롬프트 복원 중", "Restoring prompts"],
    ["활성 탭을 찾을 수 없습니다.", "Could not find an active tab."],
    ["탭 응답을 받지 못했습니다.", "No response received from the tab."],
    ["ChatGPT 탭에서 실행하세요", "Open a ChatGPT tab to use this extension"],
    ["스캔 준비 완료", "Ready to scan"],
    ["작업 중", "Working"]
  ]);

  if (exact.has(text)) return exact.get(text);

  let match = text.match(/^스캔 중 · (\d+)개 발견$/u);
  if (match) return `Scanning · ${match[1]} found`;

  match = text.match(/^(\d+)개 이미지를 찾았습니다$/u);
  if (match) return `Found ${match[1]} images`;

  match = text.match(/^프롬프트 복원 일부 실패: (.+)$/u);
  if (match) return `Some prompts could not be restored: ${match[1]}`;

  return text;
}

function translatePageStatus() {
  if (!pageStatus) return;
  const translated = translateStatus(pageStatus.textContent);
  if (translated !== pageStatus.textContent) pageStatus.textContent = translated;
}

function translateMoreRows() {
  if (!imageList) return;
  for (const row of imageList.querySelectorAll(".more-row")) {
    const match = row.textContent.match(/^(\d+)개는 성능을 위해 목록에서 접었습니다\. 다운로드에는 포함됩니다\.$/u);
    if (match) {
      row.textContent = `${match[1]} items are hidden from the list for performance. They are still included in downloads.`;
    }
  }
}

const observer = new MutationObserver(() => {
  translatePageStatus();
  translateMoreRows();
});

if (pageStatus) observer.observe(pageStatus, { childList: true, characterData: true, subtree: true });
if (imageList) observer.observe(imageList, { childList: true, subtree: true });

translatePageStatus();
translateMoreRows();
