// EduStar Academy Global Application State & Header Management

document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('edustar_user')) || { role: 'guest' };

    // Update navigation items based on auth state
    const navAuth = document.getElementById('nav-auth');
    const mobAuth = document.getElementById('mob-auth');
    const navAdmin = document.getElementById('nav-admin');
    const mobAdmin = document.getElementById('mob-admin');

    if (user.role !== 'guest') {
        if (navAuth) {
            navAuth.innerText = `Hi, ${user.name || 'Student'} (${user.role.toUpperCase()})`;
            navAuth.href = 'admin.html';
            navAuth.className = "bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-bold shadow transition";
        }
        if (mobAuth) {
            mobAuth.innerText = `Account (${user.role.toUpperCase()})`;
            mobAuth.href = 'admin.html';
        }
    }

    if (user.role === 'admin' || user.role === 'owner') {
        if (navAdmin) navAdmin.classList.remove('hidden');
        if (mobAdmin) mobAdmin.classList.remove('hidden');
    }

    // Mobile menu toggle logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
});