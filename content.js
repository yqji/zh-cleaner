// content.js

// 删除 data-za-detail-view-path-module="RightSideBar" 的 div 元素
function removeRightSidebar() {
    const rightSidebarDiv = document.querySelector('div[data-za-detail-view-path-module="RightSideBar"]');
    if (rightSidebarDiv) {
        rightSidebarDiv.remove();
    }
}

// 居中显示 class="Topstory-mainColumn" 的 div 元素
function centerTopstoryMainColumn() {
    const topstoryMainColumnDiv = document.querySelector('div.Topstory-mainColumn');
    if (topstoryMainColumnDiv) {
        topstoryMainColumnDiv.style.margin = '0 auto';
        topstoryMainColumnDiv.style.maxWidth = '1200px';
        topstoryMainColumnDiv.style.padding = '0 20px';
    }
}

// 删除 class="Question-main" 下，class 属性值包含 "Question-sideColumn" 的 div 元素
function removeQuestionSideColumn() {
    const questionMainDiv = document.querySelector('div.Question-main');
    if (questionMainDiv) {
        const sideColumnDivs = questionMainDiv.querySelectorAll('div[class*="Question-sideColumn"]');
        sideColumnDivs.forEach((sideColumnDiv) => {
            sideColumnDiv.remove();
        });
    }
}

// 居中显示 class="Question-mainColumn" 的 div 元素
function centerQuestionMainColumn() {
    const questionMainColumnDiv = document.querySelector('div.Question-mainColumn');
    if (questionMainColumnDiv) {
        questionMainColumnDiv.style.margin = '0 auto';
        questionMainColumnDiv.style.maxWidth = '1200px';
        questionMainColumnDiv.style.padding = '0 20px';
    }
}

// 居中显示 class="ListShortcut" 的 div 元素
function centerListShortcut() {
    const listShortcutDiv = document.querySelector('div.ListShortcut');
    if (listShortcutDiv) {
        listShortcutDiv.style.margin = '0 auto';
        listShortcutDiv.style.maxWidth = '1200px';
        listShortcutDiv.style.padding = '0 20px';
    }
}

// 执行所有操作的函数
function applyChanges() {
    removeRightSidebar();
    centerTopstoryMainColumn();
    removeQuestionSideColumn();
    centerQuestionMainColumn();
    centerListShortcut();
}

// 使用 MutationObserver 监听页面变化并执行上述操作
const observer = new MutationObserver(() => {
    applyChanges();
});

// 配置 MutationObserver 来监听 DOM 的变化（子树、属性等）
observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    characterData: true
});

// 初次加载页面时执行一次
applyChanges();

