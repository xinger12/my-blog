// ===== 首页动态加载 =====

// 获取文章数据
function getArticles() {
    const stored = localStorage.getItem('blog_articles');
    if (stored) {
        return JSON.parse(stored);
    }
    
    return {
        1: {
            id: 1,
            title: '我的二次元入坑之旅',
            tag: '日常',
            date: '2026年6月3日',
            cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400',
            summary: '从第一部动漫开始，到现在成为一个资深二次元爱好者，这一路走来有很多有趣的故事...',
            views: 128
        },
        2: {
            id: 2,
            title: '用CSS实现毛玻璃效果',
            tag: '技术',
            date: '2026年5月28日',
            cover: 'https://images.unsplash.com/photo-1607604276583-2ba05c2d6db8?w=400',
            summary: '毛玻璃效果是现代UI设计中非常流行的视觉效果，今天来聊聊如何用CSS轻松实现...',
            views: 256
        },
        3: {
            id: 3,
            title: '2026年必看动漫推荐',
            tag: '推荐',
            date: '2026年5月20日',
            cover: 'https://images.unsplash.com/photo-1541562232579-512a21360020?w=400',
            summary: '今年有不少精彩的动漫作品，这里给大家推荐几部我个人非常喜欢的...',
            views: 384
        }
    };
}

// 获取网站设置
function getSiteSettings() {
    return JSON.parse(localStorage.getItem('site_settings') || '{}');
}

// 渲染文章列表
function renderBlogList() {
    const container = document.getElementById('blogListContainer');
    if (!container) return;
    
    const articles = getArticles();
    const articleList = Object.values(articles).sort((a, b) => b.id - a.id);
    
    let html = '<div class="blog-grid">';
    
    articleList.forEach(article => {
        const fallbackEmoji = article.tag === '技术' ? '💻' : article.tag === '推荐' ? '🎮' : '🌸';
        html += `
            <article class="blog-card glass">
                <div class="blog-image">
                    <img src="${article.cover}" alt="${article.title}" onerror="this.parentElement.innerHTML='<div class=img-placeholder>${fallbackEmoji}</div>'">
                    <span class="blog-tag">${article.tag}</span>
                </div>
                <div class="blog-content">
                    <time>${article.date}</time>
                    <h3>${article.title}</h3>
                    <p>${article.summary}</p>
                    <a href="article.html?id=${article.id}" class="read-more">阅读全文 →</a>
                </div>
            </article>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// 应用网站设置
function applySiteSettings() {
    const settings = getSiteSettings();
    
    if (settings.title) {
        document.querySelector('.nav-brand').textContent = settings.title;
    }
    
    if (settings.subtitle) {
        const typingText = document.querySelector('.typing-text');
        if (typingText) typingText.textContent = settings.subtitle;
    }
    
    // 更新"关于我"卡片
    const aboutCards = document.querySelectorAll('.about-card p');
    if (settings.about1 && aboutCards[0]) aboutCards[0].textContent = settings.about1;
    if (settings.about2 && aboutCards[1]) aboutCards[1].textContent = settings.about2;
    
    // 更新联系方式
    if (settings.email) {
        const emailEl = document.querySelector('.contact-item:nth-child(1) p');
        if (emailEl) emailEl.textContent = settings.email;
    }
    if (settings.qq) {
        const qqEl = document.querySelector('.contact-item:nth-child(2) p');
        if (qqEl) qqEl.textContent = settings.qq;
    }
    if (settings.github) {
        const githubEl = document.querySelector('.contact-item:nth-child(3) p');
        if (githubEl) githubEl.textContent = settings.github;
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderBlogList();
    applySiteSettings();
});
