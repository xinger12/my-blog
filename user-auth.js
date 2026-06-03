// ===== 用户登录注册系统 =====

// 获取所有用户
function getUsers() {
    return JSON.parse(localStorage.getItem('blog_users') || '[]');
}

// 保存用户列表
function saveUsers(users) {
    localStorage.setItem('blog_users', JSON.stringify(users));
}

// 获取当前登录用户
function getCurrentUser() {
    const user = sessionStorage.getItem('current_user') || localStorage.getItem('current_user');
    return user ? JSON.parse(user) : null;
}

// 保存当前用户
function saveCurrentUser(user, remember = false) {
    const data = JSON.stringify(user);
    if (remember) {
        localStorage.setItem('current_user', data);
    } else {
        sessionStorage.setItem('current_user', data);
    }
}

// 退出登录
function userLogout() {
    sessionStorage.removeItem('current_user');
    localStorage.removeItem('current_user');
    location.reload();
}

// ===== 登录/注册页面逻辑 =====

// 显示注册卡片
function showRegister() {
    document.getElementById('loginCard').style.display = 'none';
    document.getElementById('registerCard').style.display = 'block';
}

// 显示登录卡片
function showLogin() {
    document.getElementById('loginCard').style.display = 'block';
    document.getElementById('registerCard').style.display = 'none';
}

// 处理用户登录
function handleUserLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const users = getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // 检查是否被封禁
        if (user.status === 'banned') {
            alert('❌ 该账号已被封禁，请联系管理员！');
            return;
        }
        saveCurrentUser(user);
        alert('✅ 登录成功！');
        // 跳转到来源页面或首页
        const from = new URLSearchParams(window.location.search).get('from') || 'index.html';
        window.location.href = from;
    } else {
        alert('❌ 用户名或密码错误！');
    }
}

// 处理用户注册
function handleUserRegister(event) {
    event.preventDefault();
    
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const avatar = document.querySelector('input[name="avatar"]:checked').value;
    
    // 验证
    if (username.length < 2) {
        alert('❌ 用户名至少2个字符！');
        return;
    }
    
    if (password.length < 6) {
        alert('❌ 密码至少6位！');
        return;
    }
    
    if (password !== confirm) {
        alert('❌ 两次密码不一致！');
        return;
    }
    
    // 检查用户名是否已存在
    const users = getUsers();
    if (users.find(u => u.username === username)) {
        alert('❌ 该用户名已被注册！');
        return;
    }
    
    // 创建用户
    const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        avatar,
        joinDate: new Date().toLocaleDateString('zh-CN'),
        bio: '这个人很懒，什么都没写~',
        role: 'user',  // 默认角色
        status: 'active'  // 默认状态
    };
    
    users.push(newUser);
    saveUsers(users);
    
    // 自动登录
    saveCurrentUser(newUser);
    
    alert('✅ 注册成功！欢迎加入星の小窝~');
    const from = new URLSearchParams(window.location.search).get('from') || 'index.html';
    window.location.href = from;
}

// ===== 全局用户栏渲染 =====

// 在页面顶部添加用户栏
function renderUserBar() {
    const user = getCurrentUser();
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // 创建用户栏
    const userBar = document.createElement('div');
    userBar.className = 'user-bar';
    
    if (user) {
        userBar.innerHTML = `
            <div class="user-avatar">${user.avatar}</div>
            <span class="user-name">${user.username}</span>
            <button class="btn-logout" onclick="userLogout()">退出</button>
        `;
    } else {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        userBar.innerHTML = `
            <a href="login.html?from=${currentPage}" class="btn-login">🌸 登录</a>
        `;
    }
    
    // 插入到导航栏末尾
    navbar.appendChild(userBar);
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', () => {
    renderUserBar();
});
