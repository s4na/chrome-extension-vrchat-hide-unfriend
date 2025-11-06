// VRChatのアンフレンドボタンを非表示にする

function hideUnfriendButtons() {
  // アンフレンドボタンを探すための様々なセレクタ
  const selectors = [
    // ボタンのテキストで検索
    'button:contains("Unfriend")',
    'button:contains("unfriend")',
    'a:contains("Unfriend")',
    'a:contains("unfriend")',
    // aria-labelで検索
    'button[aria-label*="unfriend" i]',
    'a[aria-label*="unfriend" i]',
    // クラス名で検索
    '[class*="unfriend" i]',
    // data属性で検索
    '[data-action*="unfriend" i]',
    '[data-testid*="unfriend" i]'
  ];

  // テキストコンテンツをチェックする要素
  const elements = document.querySelectorAll('button, a, div[role="button"]');

  elements.forEach(element => {
    const text = element.textContent?.toLowerCase() || '';
    const ariaLabel = element.getAttribute('aria-label')?.toLowerCase() || '';
    const className = element.className?.toLowerCase() || '';
    const dataAction = element.getAttribute('data-action')?.toLowerCase() || '';

    // "unfriend"というテキストを含むかチェック
    if (text.includes('unfriend') ||
        ariaLabel.includes('unfriend') ||
        className.includes('unfriend') ||
        dataAction.includes('unfriend')) {

      // 親要素も含めて非表示にする（ラッパーがある場合）
      element.style.display = 'none';

      // 親要素もチェック
      const parent = element.closest('[class*="button"]');
      if (parent) {
        parent.style.display = 'none';
      }

      console.log('VRChat Hide Unfriend: アンフレンドボタンを非表示にしました', element);
    }
  });
}

// ページ読み込み時に実行
hideUnfriendButtons();

// DOM変更を監視（動的に追加されるボタンにも対応）
const observer = new MutationObserver((mutations) => {
  hideUnfriendButtons();
});

// body全体を監視
observer.observe(document.body, {
  childList: true,
  subtree: true
});

console.log('VRChat Hide Unfriend Button: 拡張機能が有効化されました');
