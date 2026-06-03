// ===== 文章数据管理 =====

// 文章数据库（可以从 localStorage 读取管理员编辑的版本）
function getArticles() {
    const stored = localStorage.getItem('blog_articles');
    if (stored) {
        return JSON.parse(stored);
    }
    
    // 默认文章数据
    return {
        1: {
            id: 1,
            title: '我的二次元入坑之旅',
            tag: '日常',
            date: '2026年6月3日',
            cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200',
            summary: '从第一部动漫开始，到现在成为一个资深二次元爱好者，这一路走来有很多有趣的故事...',
            content: `
                <p>从第一部动漫开始，到现在成为一个资深二次元爱好者，这一路走来有很多有趣的故事。今天想和大家分享一下我的入坑经历。</p>
                
                <h2>初识二次元</h2>
                <p>记得第一次接触动漫是在小学的时候，那时候电视上在播放《龙珠》。虽然当时还小，看不太懂剧情，但那种热血沸腾的感觉至今难忘。悟空的成长、战斗的激情，在我幼小的心灵里种下了一颗种子。</p>
                
                <h2>正式入坑</h2>
                <p>真正开始系统地看动漫是在初中。那时候同学推荐我看《死亡笔记》，一开始还觉得"动画片有什么好看的"，结果一看就停不下来了。夜神月和L的智力对决、对正义与邪恶的探讨，让我意识到动漫不仅仅是"小孩子看的东西"。</p>
                
                <blockquote>
                    "动漫是一种艺术形式，它能够表达真人影视难以呈现的想象力和情感。" —— 宫崎骏
                </blockquote>
                
                <h2>二次元的影响</h2>
                <p>二次元文化对我的影响是深远的。它不仅丰富了我的精神世界，还让我结识了很多志同道合的朋友。我们一起追番、一起讨论剧情、一起参加漫展，这些都是珍贵的回忆。</p>
                
                <p>同时，二次元也激发了我对绘画和写作的兴趣。虽然画得不好，写得也一般，但这个创作的过程本身就是一种享受。</p>
                
                <h2>推荐作品</h2>
                <p>最后给大家推荐几部我个人非常喜欢的作品：</p>
                <ul>
                    <li>《命运石之门》- 时间系科幻神作</li>
                    <li>《紫罗兰永恒花园》- 唯美治愈系</li>
                    <li>《进击的巨人》- 史诗级热血巨作</li>
                    <li>《鬼灭之刃》- 画面与剧情俱佳</li>
                    <li>《咒术回战》- 新生代热血代表</li>
                </ul>
                
                <h2>结语</h2>
                <p>二次元对我来说不仅仅是一种娱乐方式，更是一种生活态度。它教会我坚持、勇气、友情和爱。如果你还没有入坑，不妨找一部感兴趣的作品试试，也许你也会爱上这个精彩的世界。</p>
                
                <p class="article-end">—— 完 ——</p>
            `,
            prevId: null,
            nextId: 2,
            views: 128
        },
        2: {
            id: 2,
            title: '用CSS实现毛玻璃效果',
            tag: '技术',
            date: '2026年5月28日',
            cover: 'https://images.unsplash.com/photo-1607604276583-2ba05c2d6db8?w=1200',
            summary: '毛玻璃效果是现代UI设计中非常流行的视觉效果，今天来聊聊如何用CSS轻松实现...',
            content: `
                <p>毛玻璃效果（Glassmorphism）是近年来非常流行的UI设计趋势，它能给界面带来一种轻盈、现代的感觉。今天就来详细聊聊如何用CSS实现这种效果。</p>
                
                <h2>什么是毛玻璃效果</h2>
                <p>毛玻璃效果，顾名思义，就是像透过毛玻璃看东西一样，背景变得模糊但又隐约可见。这种效果在很多现代应用和网站中都能看到，比如 macOS 的控制中心、Windows 11 的窗口等。</p>
                
                <h2>核心CSS属性</h2>
                <p>实现毛玻璃效果主要用到两个CSS属性：</p>
                <ul>
                    <li><strong>backdrop-filter</strong> - 对元素背后的区域应用模糊效果</li>
                    <li><strong>background</strong> - 设置半透明背景色</li>
                </ul>
                
                <h2>基础实现</h2>
                <p>最简单的毛玻璃效果只需要几行CSS：</p>
                <blockquote>
                    .glass {<br>
                    &nbsp;&nbsp;background: rgba(255, 255, 255, 0.15);<br>
                    &nbsp;&nbsp;backdrop-filter: blur(20px);<br>
                    &nbsp;&nbsp;border: 1px solid rgba(255, 255, 255, 0.25);<br>
                    }
                </blockquote>
                
                <h2>进阶技巧</h2>
                <p>想要让毛玻璃效果更好看，可以加上一些细节：</p>
                <ul>
                    <li>添加 box-shadow 增加层次感</li>
                    <li>使用渐变背景让效果更丰富</li>
                    <li>配合动画实现动态效果</li>
                    <li>注意浏览器兼容性，加 -webkit- 前缀</li>
                </ul>
                
                <h2>注意事项</h2>
                <p>使用毛玻璃效果时要注意性能问题，特别是在移动端。过多的模糊计算可能会导致页面卡顿。建议在关键元素上使用，而不是大面积铺开。</p>
                
                <p class="article-end">—— 完 ——</p>
            `,
            prevId: 1,
            nextId: 3,
            views: 256
        },
        3: {
            id: 3,
            title: '2026年必看动漫推荐',
            tag: '推荐',
            date: '2026年5月20日',
            cover: 'https://images.unsplash.com/photo-1541562232579-512a21360020?w=1200',
            summary: '今年有不少精彩的动漫作品，这里给大家推荐几部我个人非常喜欢的...',
            content: `
                <p>2026年已经过去快一半了，今年的动漫市场可以说是百花齐放，精彩纷呈。今天就来给大家推荐几部我个人觉得非常值得一看的作品。</p>
                
                <h2>1. 《迷宫饭》第二季</h2>
                <p>第一季就以其独特的"美食+冒险"题材吸引了大量观众，第二季延续了高品质的制作。在迷宫中烹饪魔物的设定既新奇又有趣，每一集都让人看得津津有味。</p>
                
                <h2>2. 《咒术回战》完结篇</h2>
                <p>作为近年来最火的热血番之一，《咒术回战》终于迎来了完结。虎杖悠仁的成长、五条悟的命运，一切尘埃落定。虽然结局有些争议，但整体质量依然在线。</p>
                
                <h2>3. 《鬼灭之刃》无限城篇</h2>
                <p>ufotable 的制作水平依然顶级，战斗场面的作画和特效都达到了新的高度。炭治郎vs�的最终对决，看得人热血沸腾。</p>
                
                <h2>4. 新番黑马</h2>
                <p>除了续作之外，今年也有不少优秀的新番：</p>
                <ul>
                    <li>《奇异冒险》- 异世界冒险题材的新突破</li>
                    <li>《星之梦》- 治愈系科幻，催泪神作</li>
                    <li>《代码觉醒》- 程序员必看的职场番</li>
                </ul>
                
                <h2>总结</h2>
                <p>2026年的动漫市场可以用"神仙打架"来形容，无论你喜欢什么类型的作品，都能找到适合自己的那一部。赶紧加入追番列表吧！</p>
                
                <p class="article-end">—— 完 ——</p>
            `,
            prevId: 2,
            nextId: null,
            views: 384
        }
    };
}

// 获取URL参数中的文章ID
function getArticleId() {
    const params = new URLSearchParams(window.location.search);
    return parseInt(params.get('id')) || 1;
}

// 加载文章内容
function loadArticle() {
    const articles = getArticles();
    const id = getArticleId();
    const article = articles[id];
    
    if (!article) {
        document.querySelector('.article-container').innerHTML = `
            <div class="glass" style="padding: 60px; text-align: center; border-radius: 20px; margin-top: 100px;">
                <h2>😶 文章不存在</h2>
                <p style="margin: 20px 0; color: rgba(255,255,255,0.6);">你访问的文章似乎不见了...</p>
                <a href="index.html" class="btn btn-primary">返回首页</a>
            </div>
        `;
        return;
    }
    
    // 更新页面标题
    document.title = article.title + ' - 星の小窝';
    
    // 更新文章头部
    document.getElementById('articleTag').textContent = article.tag;
    document.getElementById('articleDate').textContent = article.date;
    document.getElementById('articleTitle').textContent = article.title;
    document.getElementById('viewCount').textContent = article.views;
    
    // 更新封面图
    const coverEl = document.getElementById('articleCover');
    if (article.cover) {
        coverEl.innerHTML = `<img src="${article.cover}" alt="封面图" onerror="this.parentElement.innerHTML='<div class=cover-placeholder>🌸</div>'">`;
    }
    
    // 更新文章内容
    document.getElementById('articleBody').innerHTML = article.content;
    
    // 更新导航
    const prevEl = document.getElementById('prevArticle');
    const nextEl = document.getElementById('nextArticle');
    
    if (article.prevId && articles[article.prevId]) {
        prevEl.href = `article.html?id=${article.prevId}`;
        prevEl.querySelector('.nav-title').textContent = articles[article.prevId].title;
        prevEl.style.visibility = 'visible';
    } else {
        prevEl.style.visibility = 'hidden';
    }
    
    if (article.nextId && articles[article.nextId]) {
        nextEl.href = `article.html?id=${article.nextId}`;
        nextEl.querySelector('.nav-title').textContent = articles[article.nextId].title;
        nextEl.style.visibility = 'visible';
    } else {
        nextEl.style.visibility = 'hidden';
    }
    
    // 增加阅读量
    article.views++;
    articles[id] = article;
    localStorage.setItem('blog_articles', JSON.stringify(articles));
    document.getElementById('viewCount').textContent = article.views;
}

// 评论功能
function addComment() {
    // 检查是否登录
    const currentUser = getCurrentUser();
    if (!currentUser) {
        alert('请先登录后再评论~');
        window.location.href = `login.html?from=article.html?id=${getArticleId()}`;
        return;
    }
    
    const textInput = document.getElementById('commentText');
    const text = textInput.value.trim();
    
    if (!text) {
        alert('请输入评论内容~');
        return;
    }
    
    const commentsList = document.getElementById('commentsList');
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    
    const name = currentUser.username;
    const avatar = currentUser.avatar;
    
    const commentHTML = `
        <div class="comment-item" style="animation: fadeInUp 0.5s ease;">
            <div class="comment-avatar">${avatar}</div>
            <div class="comment-content">
                <div class="comment-header">
                    <span class="comment-name">${escapeHtml(name)}</span>
                    <time>${dateStr}</time>
                </div>
                <p>${escapeHtml(text)}</p>
            </div>
        </div>
    `;
    
    commentsList.insertAdjacentHTML('afterbegin', commentHTML);
    textInput.value = '';
    
    // 保存评论
    saveComment({ name, text, date: dateStr, emoji: avatar, userId: currentUser.id });
}

// HTML转义
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 保存评论到localStorage
function saveComment(comment) {
    const articleId = getArticleId();
    const key = `comments_${articleId}`;
    const comments = JSON.parse(localStorage.getItem(key) || '[]');
    comments.unshift(comment);
    localStorage.setItem(key, JSON.stringify(comments));
}

// 加载评论
function loadComments() {
    const articleId = getArticleId();
    const key = `comments_${articleId}`;
    const comments = JSON.parse(localStorage.getItem(key) || '[]');
    
    if (comments.length > 0) {
        const commentsList = document.getElementById('commentsList');
        comments.forEach(comment => {
            const commentHTML = `
                <div class="comment-item">
                    <div class="comment-avatar">${comment.emoji}</div>
                    <div class="comment-content">
                        <div class="comment-header">
                            <span class="comment-name">${escapeHtml(comment.name)}</span>
                            <time>${comment.date}</time>
                        </div>
                        <p>${escapeHtml(comment.text)}</p>
                    </div>
                </div>
            `;
            commentsList.insertAdjacentHTML('beforeend', commentHTML);
        });
    }
}

// 初始化评论区状态
function initCommentForm() {
    const currentUser = getCurrentUser();
    const loginTip = document.getElementById('loginTip');
    const loggedInForm = document.getElementById('loggedInForm');
    
    if (currentUser) {
        loginTip.style.display = 'none';
        loggedInForm.style.display = 'flex';
        document.getElementById('commentAvatar').textContent = currentUser.avatar;
        document.getElementById('commentUserName').textContent = currentUser.username;
        
        // 更新登录提示中的链接
        const loginLink = loginTip.querySelector('a');
        if (loginLink) {
            loginLink.href = `login.html?from=article.html?id=${getArticleId()}`;
        }
    } else {
        loginTip.style.display = 'block';
        loggedInForm.style.display = 'none';
        
        // 更新登录链接
        const loginLink = loginTip.querySelector('a');
        if (loginLink) {
            loginLink.href = `login.html?from=article.html?id=${getArticleId()}`;
        }
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    loadArticle();
    loadComments();
    initCommentForm();
});
