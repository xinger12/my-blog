// ===== 后台管理 JavaScript =====

// 默认管理员账号
const DEFAULT_ADMIN = {
    username: 'admin',
    password: 'admin123'
};

// 检查登录状态
function checkLogin() {
    const isLoggedIn = localStorage.getItem('admin_logged_in');
    if (isLoggedIn === 'true') {
        showAdminPanel();
    }
}

// 处理登录
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUser').value;
    const password = document.getElementById('loginPass').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // 获取存储的管理员信息
    const storedAdmin = JSON.parse(localStorage.getItem('admin_account') || 'null');
    const admin = storedAdmin || DEFAULT_ADMIN;
    
    if (username === admin.username && password === admin.password) {
        if (rememberMe) {
            localStorage.setItem('admin_logged_in', 'true');
        } else {
            sessionStorage.setItem('admin_logged_in', 'true');
        }
        showAdminPanel();
    } else {
        alert('❌ 用户名或密码错误！');
    }
}

// 显示管理面板
function showAdminPanel() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('adminPage').style.display = 'flex';
    loadDashboard();
}

// 处理退出
function handleLogout() {
    localStorage.removeItem('admin_logged_in');
    sessionStorage.removeItem('admin_logged_in');
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('adminPage').style.display = 'none';
}

// 切换侧边栏（移动端）
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('active');
}

// 显示对应板块
function showSection(section) {
    // 隐藏所有板块
    document.querySelectorAll('.content-section').forEach(el => {
        el.style.display = 'none';
    });
    
    // 显示目标板块
    document.getElementById(`section-${section}`).style.display = 'block';
    
    // 更新导航高亮
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
    });
    event.target.closest('.nav-item').classList.add('active');
    
    // 更新标题
    const titles = {
        dashboard: '📊 仪表盘',
        articles: '📝 文章管理',
        comments: '💬 评论管理',
        settings: '⚙️ 网站设置'
    };
    document.getElementById('pageTitle').textContent = titles[section];
    
    // 加载对应数据
    switch (section) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'articles':
            loadArticlesTable();
            break;
        case 'comments':
            loadCommentsTable();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// ===== 仪表盘 =====
function loadDashboard() {
    const articles = getArticlesData();
    const articleList = Object.values(articles);
    
    // 统计数据
    document.getElementById('statArticles').textContent = articleList.length;
    
    let totalViews = 0;
    articleList.forEach(a => totalViews += (a.views || 0));
    document.getElementById('statViews').textContent = totalViews;
    
    // 统计评论数
    let totalComments = 0;
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('comments_')) {
            totalComments += JSON.parse(localStorage.getItem(key) || '[]').length;
        }
    }
    document.getElementById('statComments').textContent = totalComments;
    
    // 今日日期
    const now = new Date();
    document.getElementById('statDate').textContent = `${now.getMonth()+1}/${now.getDate()}`;
    
    // 最近文章列表
    const recentList = document.getElementById('recentArticles');
    recentList.innerHTML = '';
    
    articleList.sort((a, b) => b.id - a.id).slice(0, 5).forEach(article => {
        recentList.innerHTML += `
            <div class="recent-item">
                <div class="item-info">
                    <span class="item-tag">${article.tag}</span>
                    <span class="item-title">${article.title}</span>
                </div>
                <span class="item-date">${article.date}</span>
            </div>
        `;
    });
}

// ===== 文章管理 =====
function getArticlesData() {
    const stored = localStorage.getItem('blog_articles');
    if (stored) {
        return JSON.parse(stored);
    }
    
    // 默认数据
    return {
        1: {
            id: 1,
            title: '我的二次元入坑之旅',
            tag: '日常',
            date: '2026年6月3日',
            cover: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200',
            summary: '从第一部动漫开始，到现在成为一个资深二次元爱好者，这一路走来有很多有趣的故事...',
            content: '<p>从第一部动漫开始...</p>',
            views: 128
        },
        2: {
            id: 2,
            title: '用CSS实现毛玻璃效果',
            tag: '技术',
            date: '2026年5月28日',
            cover: 'https://images.unsplash.com/photo-1607604276583-2ba05c2d6db8?w=1200',
            summary: '毛玻璃效果是现代UI设计中非常流行的视觉效果...',
            content: '<p>毛玻璃效果...</p>',
            views: 256
        },
        3: {
            id: 3,
            title: '2026年必看动漫推荐',
            tag: '推荐',
            date: '2026年5月20日',
            cover: 'https://images.unsplash.com/photo-1541562232579-512a21360020?w=1200',
            summary: '今年有不少精彩的动漫作品...',
            content: '<p>今年的动漫...</p>',
            views: 384
        }
    };
}

function loadArticlesTable() {
    const articles = getArticlesData();
    const tbody = document.getElementById('articlesTableBody');
    tbody.innerHTML = '';
    
    Object.values(articles).forEach(article => {
        tbody.innerHTML += `
            <tr>
                <td>${article.id}</td>
                <td>${article.title}</td>
                <td><span class="item-tag" style="background: linear-gradient(135deg, var(--primary), var(--secondary)); padding: 3px 10px; border-radius: 12px; font-size: 0.8rem;">${article.tag}</span></td>
                <td>${article.date}</td>
                <td>${article.views || 0}</td>
                <td>
                    <button class="btn-edit" onclick="editArticle(${article.id})">✏️ 编辑</button>
                    <button class="btn-delete" onclick="deleteArticle(${article.id})">🗑️ 删除</button>
                </td>
            </tr>
        `;
    });
}

// 显示编辑器
function showEditor(articleId = null) {
    const editor = document.getElementById('editorSection');
    editor.style.display = 'block';
    editor.scrollIntoView({ behavior: 'smooth' });
    
    if (articleId) {
        const articles = getArticlesData();
        const article = articles[articleId];
        document.getElementById('editorTitle').textContent = '✏️ 编辑文章';
        document.getElementById('editArticleId').value = articleId;
        document.getElementById('editTitle').value = article.title;
        document.getElementById('editTag').value = article.tag;
        document.getElementById('editCover').value = article.cover || '';
        document.getElementById('editSummary').value = article.summary || '';
        document.getElementById('editContent').value = article.content || '';
    } else {
        document.getElementById('editorTitle').textContent = '✏️ 新建文章';
        document.getElementById('editArticleId').value = '';
        document.getElementById('editTitle').value = '';
        document.getElementById('editTag').value = '日常';
        document.getElementById('editCover').value = '';
        document.getElementById('editSummary').value = '';
        document.getElementById('editContent').value = '';
    }
}

function hideEditor() {
    document.getElementById('editorSection').style.display = 'none';
}

// 编辑文章
function editArticle(id) {
    showEditor(id);
}

// 保存文章
function saveArticle(event) {
    event.preventDefault();
    
    const articles = getArticlesData();
    const editId = document.getElementById('editArticleId').value;
    
    const now = new Date();
    const dateStr = `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日`;
    
    if (editId) {
        // 更新现有文章
        articles[editId] = {
            ...articles[editId],
            title: document.getElementById('editTitle').value,
            tag: document.getElementById('editTag').value,
            cover: document.getElementById('editCover').value,
            summary: document.getElementById('editSummary').value,
            content: document.getElementById('editContent').value
        };
    } else {
        // 新建文章
        const newId = Math.max(...Object.keys(articles).map(Number)) + 1;
        articles[newId] = {
            id: newId,
            title: document.getElementById('editTitle').value,
            tag: document.getElementById('editTag').value,
            date: dateStr,
            cover: document.getElementById('editCover').value,
            summary: document.getElementById('editSummary').value,
            content: document.getElementById('editContent').value,
            views: 0
        };
    }
    
    localStorage.setItem('blog_articles', JSON.stringify(articles));
    hideEditor();
    loadArticlesTable();
    alert('✅ 文章保存成功！');
}

// 删除文章
function deleteArticle(id) {
    if (!confirm('确定要删除这篇文章吗？')) return;
    
    const articles = getArticlesData();
    delete articles[id];
    localStorage.setItem('blog_articles', JSON.stringify(articles));
    loadArticlesTable();
    alert('✅ 文章已删除');
}

// ===== 评论管理 =====
function loadCommentsTable() {
    const tbody = document.getElementById('commentsTableBody');
    tbody.innerHTML = '';
    
    const articles = getArticlesData();
    
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('comments_')) {
            const articleId = key.replace('comments_', '');
            const comments = JSON.parse(localStorage.getItem(key) || '[]');
            const articleTitle = articles[articleId]?.title || '未知文章';
            
            comments.forEach((comment, index) => {
                tbody.innerHTML += `
                    <tr>
                        <td>${articleTitle}</td>
                        <td>${comment.emoji || '🌸'} ${comment.name}</td>
                        <td>${comment.text.substring(0, 50)}${comment.text.length > 50 ? '...' : ''}</td>
                        <td>${comment.date}</td>
                        <td>
                            <button class="btn-delete" onclick="deleteComment('${articleId}', ${index})">🗑️ 删除</button>
                        </td>
                    </tr>
                `;
            });
        }
    }
    
    if (tbody.innerHTML === '') {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 30px; color: rgba(255,255,255,0.4);">暂无评论</td></tr>';
    }
}

// ===== 用户管理 =====
function loadUsersTable() {
    const users = JSON.parse(localStorage.getItem('blog_users') || '[]');
    const tbody = document.getElementById('usersTableBody');
    
    // 更新统计
    document.getElementById('totalUsers').textContent = users.length + 1; // +1 for default admin
    
    // 管理员账号（默认）
    const storedAdmin = JSON.parse(localStorage.getItem('admin_account') || 'null');
    const adminAccount = storedAdmin || { username: 'admin', password: 'admin123' };
    
    tbody.innerHTML = '';
    
    // 管理员行
    tbody.innerHTML += `
        <tr>
            <td>-</td>
            <td>👑</td>
            <td>${adminAccount.username}</td>
            <td>admin@星窝</td>
            <td>系统默认</td>
            <td><span class="role-badge role-admin">管理员</span></td>
            <td><span class="status-badge status-active">正常</span></td>
            <td><em style="color: rgba(255,255,255,0.3); font-size: 0.85rem;">超级管理员</em></td>
        </tr>
    `;
    
    // 注册用户
    users.forEach(user => {
        const role = user.role || 'user';
        const status = user.status || 'active';
        const roleLabels = { admin: '管理员', mod: '版主', vip: 'VIP用户', user: '普通用户' };
        
        tbody.innerHTML += `
            <tr>
                <td>${user.id}</td>
                <td>${user.avatar}</td>
                <td>${user.username}</td>
                <td>${user.email || '-'}</td>
                <td>${user.joinDate}</td>
                <td><span class="role-badge role-${role}">${roleLabels[role]}</span></td>
                <td><span class="status-badge status-${status}">${status === 'active' ? '正常' : '封禁'}</span></td>
                <td>
                    <button class="btn-edit" onclick="editUser(${user.id})">✏️ 编辑</button>
                    <button class="btn-delete" onclick="deleteUser(${user.id})">🗑️ 删除</button>
                </td>
            </tr>
        `;
    });
}

// 编辑用户
function editUser(userId) {
    const users = JSON.parse(localStorage.getItem('blog_users') || '[]');
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    document.getElementById('editUserId').value = userId;
    document.getElementById('modalUsername').value = user.username;
    document.getElementById('modalRole').value = user.role || 'user';
    document.getElementById('modalStatus').value = user.status || 'active';
    document.getElementById('modalBio').value = user.bio || '';
    
    document.getElementById('userModal').style.display = 'flex';
}

// 关闭弹窗
function closeUserModal() {
    document.getElementById('userModal').style.display = 'none';
}

// 保存用户编辑
function saveUserEdit() {
    const userId = parseInt(document.getElementById('editUserId').value);
    const users = JSON.parse(localStorage.getItem('blog_users') || '[]');
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) return;
    
    users[userIndex].role = document.getElementById('modalRole').value;
    users[userIndex].status = document.getElementById('modalStatus').value;
    users[userIndex].bio = document.getElementById('modalBio').value;
    
    localStorage.setItem('blog_users', JSON.stringify(users));
    closeUserModal();
    loadUsersTable();
    alert('✅ 用户信息已更新！');
}

// 删除用户
function deleteUser(userId) {
    if (!confirm('确定要删除该用户吗？此操作不可恢复！')) return;
    
    let users = JSON.parse(localStorage.getItem('blog_users') || '[]');
    users = users.filter(u => u.id !== userId);
    localStorage.setItem('blog_users', JSON.stringify(users));
    
    loadUsersTable();
    alert('✅ 用户已删除！');
}

// 修改 showSection 函数
const originalShowSection = showSection;
showSection = function(section) {
    // 隐藏所有板块
    document.querySelectorAll('.content-section').forEach(el => {
        el.style.display = 'none';
    });
    
    // 显示目标板块
    document.getElementById(`section-${section}`).style.display = 'block';
    
    // 更新导航高亮
    document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.remove('active');
    });
    if (event && event.target) {
        event.target.closest('.nav-item').classList.add('active');
    }
    
    // 更新标题
    const titles = {
        dashboard: '📊 仪表盘',
        articles: '📝 文章管理',
        comments: '💬 评论管理',
        users: '👥 用户管理',
        settings: '⚙️ 网站设置'
    };
    document.getElementById('pageTitle').textContent = titles[section];
    
    // 加载对应数据
    switch (section) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'articles':
            loadArticlesTable();
            break;
        case 'comments':
            loadCommentsTable();
            break;
        case 'users':
            loadUsersTable();
            break;
        case 'settings':
            loadSettings();
            break;
    }
};

// 删除评论
function deleteComment(articleId, index) {
    if (!confirm('确定要删除这条评论吗？')) return;
    
    const key = `comments_${articleId}`;
    const comments = JSON.parse(localStorage.getItem(key) || '[]');
    comments.splice(index, 1);
    localStorage.setItem(key, JSON.stringify(comments));
    loadCommentsTable();
    alert('✅ 评论已删除');
}

// ===== 网站设置 =====
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('site_settings') || '{}');
    
    if (settings.title) document.getElementById('settingTitle').value = settings.title;
    if (settings.subtitle) document.getElementById('settingSubtitle').value = settings.subtitle;
    if (settings.about1) document.getElementById('settingAbout1').value = settings.about1;
    if (settings.about2) document.getElementById('settingAbout2').value = settings.about2;
    if (settings.email) document.getElementById('settingEmail').value = settings.email;
    if (settings.qq) document.getElementById('settingQQ').value = settings.qq;
    if (settings.github) document.getElementById('settingGithub').value = settings.github;
}

function saveSettings() {
    const settings = {
        title: document.getElementById('settingTitle').value,
        subtitle: document.getElementById('settingSubtitle').value,
        about1: document.getElementById('settingAbout1').value,
        about2: document.getElementById('settingAbout2').value,
        email: document.getElementById('settingEmail').value,
        qq: document.getElementById('settingQQ').value,
        github: document.getElementById('settingGithub').value
    };
    
    // 如果修改了密码
    const newPassword = document.getElementById('settingPassword').value;
    if (newPassword) {
        const admin = {
            username: 'admin',
            password: newPassword
        };
        localStorage.setItem('admin_account', JSON.stringify(admin));
    }
    
    localStorage.setItem('site_settings', JSON.stringify(settings));
    alert('✅ 设置保存成功！');
}

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    
    // 创建粒子背景
    const container = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 4 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        container.appendChild(particle);
    }
});
