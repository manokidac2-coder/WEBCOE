document.addEventListener('DOMContentLoaded', function () {
    const LOCAL_STORAGE_USERS = 'studentWorkplaceUsers';
    const LOCAL_STORAGE_CURRENT_USER = 'studentWorkplaceCurrentUser';
    const LOCAL_STORAGE_ACCOUNT_EVENTS = 'studentWorkplaceAccountEvents';
    const LOCAL_STORAGE_REMEMBERED_LOGIN = 'studentWorkplaceRememberedLogin';
    const LOCAL_STORAGE_PORTAL_THEME = 'coePortalLoginTheme';
    const LOCAL_STORAGE_GOOGLE_CLIENT_ID = 'coeGoogleClientId';

    const loginForm = document.getElementById('auth-login-form');
    const registerForm = document.getElementById('auth-register-form');
    const authToggleLink = document.getElementById('auth-toggle-link');
    const authMessage = document.getElementById('auth-message');
    const authFormTitle = document.getElementById('auth-form-title');
    const authFormSubtitle = document.getElementById('auth-form-subtitle');
    const authFooterText = document.getElementById('auth-footer-text');
    const loginTab = document.getElementById('auth-tab-login');
    const registerTab = document.getElementById('auth-tab-register');
    const rememberMe = document.getElementById('remember-me');
    const passwordStrength = document.getElementById('password-strength');
    const passwordStrengthText = document.getElementById('password-strength-text');
    const accountSummary = document.getElementById('auth-account-summary');
    const accountLogList = document.getElementById('auth-account-log-list');
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    const socialButtons = document.querySelectorAll('.social-btn');
    const themeButton = document.getElementById('portal-theme-btn');
    const securityTiles = document.querySelectorAll('[data-security]');
    let googleTokenClient = null;
    let googleClientId = (window.COE_GOOGLE_CLIENT_ID || localStorage.getItem(LOCAL_STORAGE_GOOGLE_CLIENT_ID) || '').trim();
    let activeMode = 'login';

    const DEMO_ACCOUNT_USERNAMES = new Set([
        '@matt',
        '@panahon',
        '@faculty.coe',
        '@engr.rssll',
        '@asnawe',
        '@espera',
        '@dianalan'
    ]);

    const ownerAccount = {
        id: 'owner-manoki',
        username: 'Manoki',
        email: 'manoki@au.edu.ph',
        password: 'Manoki.24',
        role: 'ADMIN',
        name: 'Emman',
        discipline: 'EE',
        status: 'ACTIVE',
        createdAt: new Date().toLocaleDateString(),
        createdAtIso: new Date().toISOString(),
        lastLoginAt: '',
        loginCount: 0,
        failedAttempts: 0
    };

    function parseJson(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
        } catch (error) {
            console.error(`Unable to parse ${key}:`, error);
            return fallback;
        }
    }

    function getUsers() {
        const stored = parseJson(LOCAL_STORAGE_USERS, []);
        return Array.isArray(stored) ? stored.map(normalizeUser).filter(Boolean) : [];
    }

    function saveUsers(users) {
        localStorage.setItem(LOCAL_STORAGE_USERS, JSON.stringify(users.map(normalizeUser).filter(Boolean)));
        renderAccountSnapshot();
    }

    function getAccountEvents() {
        const stored = parseJson(LOCAL_STORAGE_ACCOUNT_EVENTS, []);
        return Array.isArray(stored) ? stored : [];
    }

    function saveAccountEvents(events) {
        localStorage.setItem(LOCAL_STORAGE_ACCOUNT_EVENTS, JSON.stringify(events.slice(0, 80)));
        renderAccountSnapshot();
    }

    function addAccountEvent(type, username, detail = '') {
        const events = getAccountEvents();
        events.unshift({
            id: `event-${Date.now()}-${Math.random().toString(16).slice(2)}`,
            type,
            username: username || 'Unknown',
            detail,
            createdAt: new Date().toISOString()
        });
        saveAccountEvents(events);
    }

    function normalizeUser(user) {
        if (!user || typeof user !== 'object') return null;
        const username = String(user.username || '').trim();
        if (!username) return null;

        return {
            id: user.id || `user-${Date.now()}-${Math.random().toString(16).slice(2)}`,
            username,
            email: String(user.email || '').trim(),
            password: String(user.password || ''),
            role: (user.role || user.type || (username.toLowerCase() === 'admin' ? 'ADMIN' : 'STUDENT')).toUpperCase(),
            name: String(user.name || username).trim(),
            discipline: user.discipline || user.course || 'CE',
            year: user.year || '',
            status: (user.status || 'ACTIVE').toUpperCase(),
            createdAt: user.createdAt || new Date().toLocaleDateString(),
            createdAtIso: user.createdAtIso || user.createdAt || new Date().toISOString(),
            lastLoginAt: user.lastLoginAt || '',
            loginCount: Number(user.loginCount || 0),
            failedAttempts: Number(user.failedAttempts || 0),
            profilePicture: user.profilePicture || ''
        };
    }

    function initUsers() {
        const users = getUsers();
        const cleanedUsers = users.filter(user => !DEMO_ACCOUNT_USERNAMES.has(user.username.toLowerCase()));
        const hasOwner = cleanedUsers.some(user => user.username.toLowerCase() === ownerAccount.username.toLowerCase());
        const hasAdmin = cleanedUsers.some(user => user.role === 'ADMIN');
        const mergedUsers = (!hasOwner && !hasAdmin) ? [ownerAccount, ...cleanedUsers] : cleanedUsers;

        if (JSON.stringify(mergedUsers) !== JSON.stringify(users)) {
            saveUsers(mergedUsers);
        } else {
            renderAccountSnapshot();
        }

        return mergedUsers;
    }

    function setMessage(message, type = 'neutral') {
        if (!authMessage) return;
        authMessage.textContent = message;
        authMessage.dataset.type = type;
    }

    function formatUsername(value) {
        const username = String(value || '').trim().replace(/\s+/g, '');
        if (!username) return '';
        if (username.includes('@') && username.includes('.')) return username.toLowerCase();
        return username.startsWith('@') ? username : `@${username}`;
    }

    function findUserByLogin(users, loginValue) {
        const value = String(loginValue || '').trim().toLowerCase();
        return users.find(user => {
            const username = String(user.username || '').toLowerCase();
            const email = String(user.email || '').toLowerCase();
            return username === value || email === value;
        });
    }

    function getPasswordScore(password) {
        let score = 0;
        if (password.length >= 8) score += 1;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
        if (/\d/.test(password)) score += 1;
        if (/[^A-Za-z0-9]/.test(password)) score += 1;
        return score;
    }

    function getPasswordFeedback(password) {
        if (!password) return { score: 0, label: 'Use 8+ characters with letters and numbers.' };
        const score = getPasswordScore(password);
        if (score <= 1) return { score, label: 'Weak password' };
        if (score === 2) return { score, label: 'Good start' };
        if (score === 3) return { score, label: 'Strong password' };
        return { score, label: 'Excellent password' };
    }

    function updatePasswordStrength(password) {
        if (!passwordStrength || !passwordStrengthText) return;
        const feedback = getPasswordFeedback(password);
        passwordStrength.dataset.score = String(feedback.score);
        passwordStrength.style.setProperty('--strength-width', `${Math.max(1, feedback.score) * 25}%`);
        passwordStrengthText.textContent = feedback.label;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function setPortalTheme(theme) {
        const selectedTheme = theme === 'light' ? 'light' : 'dark';
        document.body.classList.toggle('portal-light-mode', selectedTheme === 'light');
        localStorage.setItem(LOCAL_STORAGE_PORTAL_THEME, selectedTheme);

        const icon = themeButton?.querySelector('.material-icons');
        if (icon) icon.textContent = selectedTheme === 'light' ? 'light_mode' : 'dark_mode';
        themeButton?.setAttribute(
            'aria-label',
            selectedTheme === 'light' ? 'Switch to midnight theme' : 'Switch to glow theme'
        );
    }

    function togglePortalTheme() {
        const nextTheme = document.body.classList.contains('portal-light-mode') ? 'dark' : 'light';
        setPortalTheme(nextTheme);
        setMessage(nextTheme === 'light' ? 'Glow theme enabled.' : 'Midnight theme enabled.', 'success');
    }

    function getProviderAccount(provider) {
        const normalizedProvider = provider === 'microsoft' ? 'microsoft' : 'google';
        const providerLabel = normalizedProvider === 'microsoft' ? 'Microsoft' : 'Google';
        const username = `@${normalizedProvider}.coe`;
        const email = `${normalizedProvider}.coe@au.edu.ph`;
        const users = getUsers();
        let matched = users.find(user => user.username.toLowerCase() === username || user.email.toLowerCase() === email);

        if (matched) {
            return matched;
        }

        matched = normalizeUser({
            id: `sso-${normalizedProvider}-${Date.now()}`,
            username,
            email,
            password: `${providerLabel}.Local.2026`,
            role: 'STUDENT',
            name: `${providerLabel} COE User`,
            discipline: 'CE',
            status: 'ACTIVE',
            provider: normalizedProvider,
            createdAt: new Date().toLocaleDateString(),
            createdAtIso: new Date().toISOString(),
            loginCount: 0,
            failedAttempts: 0
        });

        users.push(matched);
        saveUsers(users);
        addAccountEvent('ACCOUNT_CREATED', matched.username, `${providerLabel} local SSO account created`);
        return matched;
    }

    function sanitizeUsernameFromEmail(email) {
        const localPart = String(email || 'google.user').split('@')[0] || 'google.user';
        return `@${localPart.toLowerCase().replace(/[^a-z0-9._-]/g, '') || 'google.user'}`;
    }

    function getUniqueUsername(baseUsername, existingUsers, currentEmail = '') {
        const normalizedBase = formatUsername(baseUsername || sanitizeUsernameFromEmail(currentEmail));
        let candidate = normalizedBase;
        let counter = 2;
        while (existingUsers.some(user => {
            const sameEmail = currentEmail && user.email?.toLowerCase() === currentEmail.toLowerCase();
            return !sameEmail && user.username.toLowerCase() === candidate.toLowerCase();
        })) {
            candidate = `${normalizedBase}${counter}`;
            counter += 1;
        }
        return candidate;
    }

    function upsertGoogleUser(profile) {
        const email = String(profile.email || '').toLowerCase();
        if (!email || !isValidEmail(email)) {
            setMessage('Google did not return a valid email address.', 'error');
            return null;
        }

        const users = getUsers();
        const existingIndex = users.findIndex(user => user.email?.toLowerCase() === email || user.googleSub === profile.sub);
        const baseUser = existingIndex >= 0 ? users[existingIndex] : {};
        const username = baseUser.username || getUniqueUsername(sanitizeUsernameFromEmail(email), users, email);
        const googleUser = normalizeUser({
            ...baseUser,
            id: baseUser.id || `google-${profile.sub || Date.now()}`,
            username,
            email,
            password: baseUser.password || `GOOGLE_SIGN_IN_${profile.sub || Date.now()}`,
            role: baseUser.role || 'STUDENT',
            name: profile.name || profile.given_name || baseUser.name || email,
            discipline: baseUser.discipline || 'CE',
            status: 'ACTIVE',
            provider: 'google',
            googleSub: profile.sub || baseUser.googleSub || '',
            profilePicture: profile.picture || baseUser.profilePicture || '',
            createdAt: baseUser.createdAt || new Date().toLocaleDateString(),
            createdAtIso: baseUser.createdAtIso || new Date().toISOString(),
            loginCount: baseUser.loginCount || 0,
            failedAttempts: 0
        });

        if (existingIndex >= 0) {
            users[existingIndex] = googleUser;
            addAccountEvent('GOOGLE_ACCOUNT_UPDATED', googleUser.username, `Google profile synced for ${email}`);
        } else {
            users.push(googleUser);
            addAccountEvent('ACCOUNT_CREATED', googleUser.username, `Google account created for ${email}`);
        }

        saveUsers(users);
        return googleUser;
    }

    function waitForGoogleIdentity(timeoutMs = 4000) {
        return new Promise(resolve => {
            if (window.google?.accounts?.oauth2) {
                resolve(true);
                return;
            }

            const startedAt = Date.now();
            const timer = setInterval(() => {
                if (window.google?.accounts?.oauth2) {
                    clearInterval(timer);
                    resolve(true);
                    return;
                }
                if (Date.now() - startedAt >= timeoutMs) {
                    clearInterval(timer);
                    resolve(false);
                }
            }, 100);
        });
    }

    function getConfiguredGoogleClientId() {
        googleClientId = (window.COE_GOOGLE_CLIENT_ID || localStorage.getItem(LOCAL_STORAGE_GOOGLE_CLIENT_ID) || googleClientId || '').trim();
        if (googleClientId) return googleClientId;

        const pastedClientId = window.prompt(
            'Paste your Google OAuth Web Client ID to enable Gmail sign-in.\n\nExample: 1234567890-abc.apps.googleusercontent.com'
        );

        if (!pastedClientId) return '';
        googleClientId = pastedClientId.trim();
        localStorage.setItem(LOCAL_STORAGE_GOOGLE_CLIENT_ID, googleClientId);
        window.COE_GOOGLE_CLIENT_ID = googleClientId;
        return googleClientId;
    }

    async function fetchGoogleProfile(accessToken) {
        const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        if (!response.ok) {
            throw new Error('Unable to load Google profile.');
        }

        return response.json();
    }

    async function handleGoogleSignIn(button) {
        const clientId = getConfiguredGoogleClientId();
        if (!clientId) {
            setMessage('Google sign-in needs a Google OAuth Web Client ID first.', 'error');
            return;
        }

        const isReady = await waitForGoogleIdentity();
        if (!isReady) {
            setMessage('Google Identity Services did not load. Check your internet connection or run this through localhost.', 'error');
            return;
        }

        button?.classList.add('is-loading');
        if (button) button.disabled = true;
        setMessage('Opening Google account chooser...', 'neutral');

        googleTokenClient = window.google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'openid email profile',
            prompt: 'select_account',
            callback: async function (response) {
                try {
                    if (response.error) {
                        throw new Error(response.error_description || response.error);
                    }

                    const profile = await fetchGoogleProfile(response.access_token);
                    const googleUser = upsertGoogleUser(profile);
                    if (!googleUser) return;

                    setMessage(`Google account connected: ${profile.email}`, 'success');
                    completeLogin(googleUser, true);
                } catch (error) {
                    console.error('Google sign-in failed:', error);
                    setMessage(error.message || 'Google sign-in failed. Please try again.', 'error');
                } finally {
                    if (button) {
                        button.disabled = false;
                        button.classList.remove('is-loading');
                    }
                }
            }
        });

        googleTokenClient.requestAccessToken({ prompt: 'select_account' });
    }

    function handleProviderSignIn(button) {
        const provider = button?.dataset?.provider === 'microsoft' ? 'microsoft' : 'google';
        if (provider === 'google') {
            handleGoogleSignIn(button);
            return;
        }

        const providerLabel = provider === 'microsoft' ? 'Microsoft' : 'Google';
        const originalText = button?.textContent || providerLabel;

        button?.classList.add('is-loading');
        if (button) button.disabled = true;
        setMessage(`Connecting ${providerLabel} local sign-in...`, 'neutral');

        setTimeout(function () {
            const providerAccount = getProviderAccount(provider);
            if (button) {
                button.disabled = false;
                button.classList.remove('is-loading');
                button.setAttribute('aria-label', originalText.trim());
            }
            completeLogin(providerAccount, true);
        }, 650);
    }

    function resetSavedPassword() {
        const loginValue = window.prompt('Enter your saved username or university email:');
        if (!loginValue) {
            setMessage('Password reset cancelled.', 'neutral');
            return;
        }

        const users = getUsers();
        const matched = findUserByLogin(users, loginValue);
        if (!matched) {
            setMessage('No saved local account found for that username/email.', 'error');
            return;
        }

        const nextPassword = window.prompt(`Enter a new password for ${matched.username}:`);
        if (!nextPassword) {
            setMessage('Password reset cancelled.', 'neutral');
            return;
        }

        if (getPasswordScore(nextPassword) < 2) {
            setMessage('New password is too weak. Use 8+ characters with letters and numbers.', 'error');
            return;
        }

        const confirmPassword = window.prompt('Confirm the new password:');
        if (nextPassword !== confirmPassword) {
            setMessage('Passwords do not match.', 'error');
            return;
        }

        const userIndex = users.findIndex(user => user.username.toLowerCase() === matched.username.toLowerCase());
        users[userIndex] = {
            ...users[userIndex],
            password: nextPassword,
            failedAttempts: 0,
            updatedAt: new Date().toISOString()
        };
        saveUsers(users);
        addAccountEvent('PASSWORD_RESET', matched.username, 'Local password reset completed');
        setMessage('Password reset complete. You can sign in with the new password.', 'success');
    }

    function showSecurityDetail(tile) {
        const detailMap = {
            secure: 'Secure: your session is checked before opening the COE workspace.',
            local: 'Local access: accounts are saved on this browser for offline-friendly use.',
            roles: 'Role-based: admins, faculty, and students see the tools allowed for their role.',
            session: 'Session: remember me keeps your login ready on this device.'
        };
        securityTiles.forEach(item => item.classList.toggle('active', item === tile));
        setMessage(detailMap[tile?.dataset?.security] || 'Security feature ready.', 'neutral');
    }

    function setMode(mode) {
        activeMode = mode === 'register' ? 'register' : 'login';
        const isRegister = activeMode === 'register';
        document.body.classList.toggle('is-register', isRegister);
        document.body.classList.toggle('is-login', !isRegister);

        loginForm?.classList.toggle('hidden', isRegister);
        registerForm?.classList.toggle('hidden', !isRegister);
        if (loginForm) loginForm.hidden = isRegister;
        if (registerForm) registerForm.hidden = !isRegister;

        loginTab?.classList.toggle('active', !isRegister);
        registerTab?.classList.toggle('active', isRegister);
        loginTab?.setAttribute('aria-selected', String(!isRegister));
        registerTab?.setAttribute('aria-selected', String(isRegister));

        if (authFormTitle) authFormTitle.textContent = isRegister ? 'Create Account' : 'Welcome Back';
        if (authFormSubtitle) {
            authFormSubtitle.textContent = isRegister
                ? 'Create your COE portal profile and keep it saved on this device.'
                : 'Sign in to continue to your account';
        }
        if (authFooterText) authFooterText.textContent = isRegister ? 'Already have an account?' : "Don't have an account?";
        if (authToggleLink) authToggleLink.textContent = isRegister ? 'Sign in' : 'Create one';
        setMessage('');
    }

    function setupPasswordToggle(inputId, toggleId) {
        const input = document.getElementById(inputId);
        const toggle = document.getElementById(toggleId);
        if (!input || !toggle) return;

        toggle.addEventListener('click', function () {
            const isPassword = input.getAttribute('type') === 'password';
            input.setAttribute('type', isPassword ? 'text' : 'password');
            const icon = toggle.querySelector('.material-icons');
            if (icon) icon.textContent = isPassword ? 'visibility_off' : 'visibility';
            toggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
    }

    function redirectIfLoggedIn() {
        const currentUser = parseJson(LOCAL_STORAGE_CURRENT_USER, null);
        if (currentUser) {
            window.location.href = 'index.html';
        }
    }

    function completeLogin(user, rememberLogin) {
        const users = getUsers();
        const userIndex = users.findIndex(item => item.username.toLowerCase() === user.username.toLowerCase());
        const updatedUser = {
            ...user,
            failedAttempts: 0,
            loginCount: Number(user.loginCount || 0) + 1,
            lastLoginAt: new Date().toISOString()
        };

        if (userIndex >= 0) users[userIndex] = updatedUser;
        saveUsers(users);

        if (rememberLogin) {
            localStorage.setItem(LOCAL_STORAGE_REMEMBERED_LOGIN, JSON.stringify({
                username: updatedUser.email || updatedUser.username,
                savedAt: new Date().toISOString()
            }));
        } else {
            localStorage.removeItem(LOCAL_STORAGE_REMEMBERED_LOGIN);
        }

        addAccountEvent('LOGIN_SUCCESS', updatedUser.username, 'Signed in to COE Studio');
        localStorage.setItem(LOCAL_STORAGE_CURRENT_USER, JSON.stringify(updatedUser));
        setMessage('Login successful. Opening workspace...', 'success');

        setTimeout(function () {
            window.location.href = 'index.html';
        }, 450);
    }

    function handleLoginSubmit(event) {
        event.preventDefault();
        const loginValue = document.getElementById('login-username-input')?.value.trim();
        const password = document.getElementById('login-password-input')?.value;

        if (!loginValue || !password) {
            setMessage('Enter both username/email and password.', 'error');
            return;
        }

        const users = getUsers();
        const matched = findUserByLogin(users, loginValue);

        if (!matched || matched.password !== password) {
            if (matched) {
                matched.failedAttempts = Number(matched.failedAttempts || 0) + 1;
                saveUsers(users);
            }
            addAccountEvent('LOGIN_FAILED', loginValue, 'Invalid username/email or password');
            setMessage('Invalid username/email or password.', 'error');
            return;
        }

        if (matched.status !== 'ACTIVE') {
            setMessage('This account is currently disabled. Please contact an admin.', 'error');
            return;
        }

        completeLogin(matched, Boolean(rememberMe?.checked));
    }

    function handleRegisterSubmit(event) {
        event.preventDefault();
        const name = document.getElementById('reg-name')?.value.trim();
        const username = formatUsername(document.getElementById('reg-username')?.value);
        const email = document.getElementById('reg-email')?.value.trim().toLowerCase();
        const discipline = document.getElementById('reg-course')?.value || 'CE';
        const password = document.getElementById('reg-password')?.value || '';
        const confirmPassword = document.getElementById('reg-confirm-password')?.value || '';
        const agree = document.getElementById('reg-terms')?.checked;

        if (!name || !username || !email || !password || !confirmPassword) {
            setMessage('Please complete all account fields.', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            setMessage('Use a valid university email address.', 'error');
            return;
        }

        if (getPasswordScore(password) < 2) {
            setMessage('Use a stronger password before creating the account.', 'error');
            return;
        }

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.', 'error');
            return;
        }

        if (!agree) {
            setMessage('Confirm the local account save option to continue.', 'error');
            return;
        }

        const users = getUsers();
        if (users.some(user => user.username.toLowerCase() === username.toLowerCase())) {
            setMessage('That username already exists.', 'error');
            return;
        }

        if (users.some(user => user.email && user.email.toLowerCase() === email.toLowerCase())) {
            setMessage('That email is already registered.', 'error');
            return;
        }

        const newUser = normalizeUser({
            id: `user-${Date.now()}`,
            username,
            email,
            password,
            role: 'STUDENT',
            name,
            discipline,
            status: 'ACTIVE',
            createdAt: new Date().toLocaleDateString(),
            createdAtIso: new Date().toISOString(),
            loginCount: 0,
            failedAttempts: 0
        });

        users.push(newUser);
        saveUsers(users);
        addAccountEvent('ACCOUNT_CREATED', newUser.username, `Created ${newUser.discipline} student account`);
        setMessage('Account created and saved. Signing you in...', 'success');
        registerForm?.reset();
        updatePasswordStrength('');

        setTimeout(function () {
            completeLogin(newUser, true);
        }, 550);
    }

    function formatRelativeTime(value) {
        if (!value) return 'Never';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return 'Recently';
        const diffMs = Date.now() - date.getTime();
        const diffMinutes = Math.max(1, Math.round(diffMs / 60000));
        if (diffMinutes < 60) return `${diffMinutes}m ago`;
        const diffHours = Math.round(diffMinutes / 60);
        if (diffHours < 24) return `${diffHours}h ago`;
        return date.toLocaleDateString();
    }

    function getEventLabel(type) {
        const labels = {
            ACCOUNT_CREATED: 'Account created',
            LOGIN_SUCCESS: 'Login success',
            LOGIN_FAILED: 'Login failed',
            ACCOUNT_DELETED: 'Account deleted',
            ROLE_UPDATED: 'Role updated',
            PASSWORD_RESET: 'Password reset',
            GOOGLE_ACCOUNT_UPDATED: 'Google profile synced'
        };
        return labels[type] || 'Account event';
    }

    function renderAccountSnapshot() {
        const users = getUsers();
        const events = getAccountEvents();
        const activeUsers = users.filter(user => user.status === 'ACTIVE').length;
        const lastEvent = events[0];

        if (accountSummary) {
            accountSummary.innerHTML = `
                <span><strong>${activeUsers}</strong><small>Saved accounts</small></span>
                <span><strong>Local</strong><small>Storage mode</small></span>
                <span><strong>${lastEvent ? formatRelativeTime(lastEvent.createdAt) : 'Ready'}</strong><small>Last activity</small></span>
            `;
        }

        if (!accountLogList) return;
        accountLogList.innerHTML = events.slice(0, 3).map(event => `
            <div class="auth-log-row">
                <span class="material-icons">${event.type === 'LOGIN_SUCCESS' ? 'login' : event.type === 'LOGIN_FAILED' ? 'warning' : 'person_add'}</span>
                <div>
                    <strong>${getEventLabel(event.type)}</strong>
                    <small>Saved locally | ${formatRelativeTime(event.createdAt)}</small>
                </div>
            </div>
        `).join('') || '<p class="empty-account-log">No account activity yet.</p>';
    }

    redirectIfLoggedIn();
    initUsers();
    setMode('login');
    setPortalTheme(localStorage.getItem(LOCAL_STORAGE_PORTAL_THEME) || 'dark');
    setupPasswordToggle('login-password-input', 'login-password-toggle');
    setupPasswordToggle('reg-password', 'reg-password-toggle');
    setupPasswordToggle('reg-confirm-password', 'reg-confirm-password-toggle');
    updatePasswordStrength('');

    const remembered = parseJson(LOCAL_STORAGE_REMEMBERED_LOGIN, null);
    if (remembered?.username) {
        const loginInput = document.getElementById('login-username-input');
        if (loginInput) loginInput.value = remembered.username;
        if (rememberMe) rememberMe.checked = true;
    }

    loginTab?.addEventListener('click', () => setMode('login'));
    registerTab?.addEventListener('click', () => setMode('register'));

    authToggleLink?.addEventListener('click', function (event) {
        event.preventDefault();
        setMode(activeMode === 'login' ? 'register' : 'login');
    });

    document.getElementById('reg-password')?.addEventListener('input', function () {
        updatePasswordStrength(this.value);
    });

    forgotPasswordLink?.addEventListener('click', function (event) {
        event.preventDefault();
        resetSavedPassword();
    });

    socialButtons.forEach(button => {
        button.addEventListener('click', function () {
            handleProviderSignIn(button);
        });
    });

    themeButton?.addEventListener('click', togglePortalTheme);

    securityTiles.forEach(tile => {
        tile.addEventListener('click', () => showSecurityDetail(tile));
        tile.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showSecurityDetail(tile);
            }
        });
    });

    loginForm?.addEventListener('submit', handleLoginSubmit);
    registerForm?.addEventListener('submit', handleRegisterSubmit);
});
