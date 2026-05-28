document.addEventListener('DOMContentLoaded', function () {
    const addFolderBtn = document.getElementById('add-folder-btn');
    const addFolderModal = document.getElementById('add-folder-modal');
    const closeFolderModalBtn = document.getElementById('close-folder-modal-btn');
    const addFolderForm = document.getElementById('add-folder-form');
    const folderNameInput = document.getElementById('folder-name');
    const foldersList = document.getElementById('folders-list');
    const uploadFileModal = document.getElementById('upload-file-modal');
    const closeUploadModalBtn = document.getElementById('close-upload-modal-btn');
    const uploadFileForm = document.getElementById('upload-file-form');
    const fileUploadInput = document.getElementById('file-upload');
    const cameraUploadInput = document.getElementById('camera-upload');
    const uploadFileName = document.getElementById('upload-file-name');
    const libraryUploadPageForm = document.getElementById('library-upload-page-form');
    const libraryUploadFolderSelect = document.getElementById('library-upload-folder');
    const libraryUploadFolderNameInput = document.getElementById('library-upload-folder-name');
    const libraryUploadCourseSelect = document.getElementById('library-upload-course');
    const libraryUploadYearSelect = document.getElementById('library-upload-year');
    const libraryUploadMaterialCategorySelect = document.getElementById('library-upload-material-category');
    const libraryUploadLessonPageInput = document.getElementById('library-upload-lesson-page');
    const libraryUploadTitleInput = document.getElementById('library-upload-title');
    const libraryUploadDescriptionInput = document.getElementById('library-upload-description');
    const libraryUploadFolderIdInput = document.getElementById('library-upload-folder-id');
    const libraryUploadVersionInput = document.getElementById('library-upload-version');
    const libraryUploadTagsInput = document.getElementById('library-upload-tags');
    const libraryUploadDriveLinkInput = document.getElementById('library-upload-drive-link');
    const libraryUploadFileInput = document.getElementById('library-upload-file');
    const libraryUploadCameraInput = document.getElementById('library-upload-camera');
    const libraryUploadFileName = document.getElementById('library-upload-file-name');
    const libraryLinkPickerModal = document.getElementById('library-link-picker-modal');
    const libraryLinkPickerTitle = document.getElementById('library-link-picker-title');
    const libraryLinkPickerIcon = document.getElementById('library-link-picker-icon');
    const libraryLinkPickerHelp = document.getElementById('library-link-picker-help');
    const libraryLinkPickerUrlInput = document.getElementById('library-link-picker-url');
    const libraryLinkPickerCloseBtn = document.getElementById('library-link-picker-close');
    const libraryLinkPickerCancelBtn = document.getElementById('library-link-picker-cancel');
    const libraryLinkPickerAddBtn = document.getElementById('library-link-picker-add');
    const libraryCreateAttachmentBtn = document.getElementById('library-attach-create');
    const libraryLinkSourceButtons = document.querySelectorAll('[data-link-source]');
    const folderSection = document.getElementById('folder-section');
    const folderDetailSection = document.getElementById('folder-detail-section');
    const folderBackBtn = document.getElementById('folder-back-btn');
    const folderDetailTitle = document.getElementById('folder-detail-title');
    const folderDetailList = document.getElementById('folder-detail-list');
    // const folderSection = document.getElementById('folder-section'); // Removed
    // const folderDetailSection = document.getElementById('folder-detail-section'); // Removed
    // const folderBackBtn = document.getElementById('folder-back-btn'); // Removed
    // const folderDetailTitle = document.getElementById('folder-detail-title'); // Removed
    // const folderDetailList = document.getElementById('folder-detail-list'); // Removed
    const filePreviewModal = document.getElementById('file-preview-modal');
    const closePreviewModalBtn = document.getElementById('close-preview-modal-btn');
    const previewFileName = document.getElementById('preview-file-name');
    const previewFileDetails = document.getElementById('preview-file-details');
    const previewFileContent = document.getElementById('preview-file-content');
    const taskPostModal = document.getElementById('task-post-modal');
    const closeTaskPostModalBtn = document.getElementById('close-task-post-modal-btn');
    const taskPostTitle = document.getElementById('task-post-title');
    const taskPostDetails = document.getElementById('task-post-details');
    const taskPostBody = document.getElementById('task-post-body');
    const editFileModal = document.getElementById('edit-file-modal');
    const closeEditModalBtn = document.getElementById('close-edit-modal-btn');
    const editFileForm = document.getElementById('edit-file-form');
    const editUploadDisciplineSelect = document.getElementById('edit-upload-discipline');
    const editUploadLessonInput = document.getElementById('edit-upload-lesson');
    const editFileUploadInput = document.getElementById('edit-file-upload');
    const editCameraUploadInput = document.getElementById('edit-camera-upload');
    const editFileNameDisplay = document.getElementById('edit-file-name-display');
    const editSelectedFileName = document.getElementById('edit-selected-file-name');
    const uploadedFiles = [];
    const folders = [];
    let editingFileIndex = null;
    let currentFolderIndex = null;
    const disciplineSelect = document.getElementById('discipline-select');
    const uploadDisciplineSelect = document.getElementById('upload-discipline');
    const uploadLessonInput = document.getElementById('upload-lesson');
    const LOCAL_STORAGE_TASKS = 'coeLearningTasks';
    const LOCAL_STORAGE_FILES = 'coeLearningFiles';
    const LOCAL_STORAGE_USERS = 'studentWorkplaceUsers';
    const LOCAL_STORAGE_ACCOUNT_EVENTS = 'studentWorkplaceAccountEvents';
    const taskSummaryCards = document.getElementById('task-summary-cards');
    const taskMetricsContainer = document.getElementById('task-metrics');
    const newProblemForm = document.getElementById('new-problem-form');
    const topicInput = document.getElementById('topic-input');
    const homeTodoForm = document.getElementById('home-todo-form');
    const homeTodoInput = document.getElementById('home-todo-input');
    const homeTodoDateInput = document.getElementById('home-todo-date');
    const homeTodoPrioritySelect = document.getElementById('home-todo-priority');
    const homeTodoList = document.getElementById('home-todo-list');
    const homeCompletedList = document.getElementById('home-completed-list');
    const homeTodoStats = {
        total: document.getElementById('todo-total-count'),
        pending: document.getElementById('todo-pending-count'),
        completed: document.getElementById('todo-completed-count')
    };
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    const globalSearchInput = document.getElementById('global-search');
    const profileTrigger = document.getElementById('nav-profile-trigger');
    const profileMenu = document.getElementById('profile-dropdown-menu');
    // Library element compatibility: support older IDs and the new enhanced IDs
    let librarySearchInput = document.getElementById('library-search') || document.getElementById('library-search-enhanced');
    const libraryFilterType = document.getElementById('library-filter-type');
    const libraryFilterYear = document.getElementById('library-filter-year');
    const libraryFilterSubject = document.getElementById('library-filter-subject');
    const libraryFilterLesson = document.getElementById('library-filter-lesson');
    const libraryFilterTag = document.getElementById('library-filter-tag');
    const libraryFilterSort = document.getElementById('library-filter-sort');
    // const libraryFilterSort = document.getElementById('library-filter-sort'); // Handled by enhanced-library.js
    const libraryDisciplineFilter = document.getElementById('library-discipline-filter') || libraryFilterType;
    const libraryList = document.getElementById('library-list') || document.getElementById('library-cards-container');
    const libraryTotalCount = document.getElementById('library-total-count');
    const libraryDownloadCount = document.getElementById('library-download-count');
    const adminAnalyticsGrid = document.getElementById('admin-analytics-grid');
    const libraryVideoCount = document.getElementById('library-video-count') || document.getElementById('library-image-count');
    const libraryPdfCount = document.getElementById('library-pdf-count') || document.getElementById('library-text-count');
    const libraryCompletedCount = document.getElementById('library-completed-count');
    const quickCreateFolderBtn = document.getElementById('quick-create-folder');
    const quickUploadFileBtn = document.getElementById('quick-upload-file');
    const quickAddProblemBtn = document.getElementById('quick-add-problem');
    const quickOpenLibraryBtn = document.getElementById('quick-open-library');
    const shortcutLibraryBtn = document.getElementById('shortcut-library');
    const shortcutUploadBtn = document.getElementById('shortcut-upload');
    const shortcutQaBtn = document.getElementById('shortcut-qa');
    const shortcutVoiceBtn = document.getElementById('shortcut-voice');
    const shortcutAnnouncementsBtn = document.getElementById('shortcut-announcements');
    const shortcutAnalyticsBtn = document.getElementById('shortcut-analytics');
    const recentActivityList = document.getElementById('recent-activity-list');
    const notificationButtons = document.querySelectorAll('.nav-icon-btn[title="Notifications"]');
    const messagesButtons = document.querySelectorAll('.nav-icon-btn[title="Messages"]');
    const accountListContainer = document.getElementById('account-list');
    const LOCAL_STORAGE_CURRENT_USER = 'studentWorkplaceCurrentUser';
    const currentUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_CURRENT_USER) || 'null');
    const currentUsername = currentUser?.username || '';
    const currentRole = (currentUser?.role || 'STUDENT').toUpperCase();
    const isAdmin = currentRole === 'ADMIN';
    const isFaculty = currentRole === 'FACULTY';
    const topAccountName = document.getElementById('top-account-name');
    const topAccountRole = document.getElementById('top-account-role');
    const topAccountAvatar = document.getElementById('top-account-avatar');
    const sidebarAccountRole = document.getElementById('sidebar-account-role');
    const mobileSidebarBtn = document.getElementById('mobile-sidebar-btn');
    const smartRefreshBtn = document.getElementById('smart-refresh-btn');
    const roleWorkspaceKicker = document.getElementById('role-workspace-kicker');
    const roleWorkspaceTitle = document.getElementById('role-workspace-title');
    const roleWorkspaceDescription = document.getElementById('role-workspace-description');
    const roleActionPrimary = document.getElementById('role-action-primary');
    const roleActionSecondary = document.getElementById('role-action-secondary');
    const roleActionTertiary = document.getElementById('role-action-tertiary');
    const refreshDashboardBtn = document.getElementById('refresh-dashboard-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const adminAccountLogs = document.getElementById('admin-account-logs');
    const adminCreateAccountForm = document.getElementById('admin-create-account-form');
    const adminCreateUsernameInput = document.getElementById('admin-create-username');
    const adminCreateNameInput = document.getElementById('admin-create-name');
    const adminCreatePasswordInput = document.getElementById('admin-create-password');
    const adminCreateCourseSelect = document.getElementById('admin-create-course');
    const adminCreateRoleSelect = document.getElementById('admin-create-role');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const clearStorageBtn = document.getElementById('clear-storage-btn');
    const profileForm = document.getElementById('profile-form');
    const profileNameInput = document.getElementById('profile-name-input');
    const profileCourseSelect = document.getElementById('profile-course-select');
    const profilePictureInput = document.getElementById('profile-picture-input');
    const profilePictureName = document.getElementById('profile-picture-name');
    const settingsProfileAvatar = document.getElementById('settings-profile-avatar');
    const settingsProfileName = document.getElementById('settings-profile-name');
    const settingsProfileMeta = document.getElementById('settings-profile-meta');
    const welcomeUserName = document.getElementById('welcome-user-name');
    const welcomeUserMeta = document.getElementById('welcome-user-meta');
    const settingsProfileCourse = document.getElementById('settings-profile-course');
    const settingsProfileRole = document.getElementById('settings-profile-role');
    const settingsProfileStatus = document.getElementById('settings-profile-status');
    const logoutCurrentBtn = document.getElementById('logout-current-btn');
    const homeTodos = [];
    const activityLog = [];
    const MAX_ACTIVITY_ITEMS = 6;
    let activitySaveTimer = null;
    const LOCAL_STORAGE_HOME_TODOS = 'coeHomeTodos';
    const LOCAL_STORAGE_ACTIVITY = 'coeRecentActivity';
    const lessonSelect = document.getElementById('lesson-select');
    const DEMO_ACCOUNT_USERNAMES = new Set([
        '@matt',
        '@panahon',
        '@faculty.coe',
        '@engr.rssll',
        '@asnawe',
        '@espera',
        '@dianalan'
    ]);
    const classContributors = [];
    const contributorsGrid = document.getElementById('contributors-grid');
    const addLessonBtn = document.getElementById('add-lesson-btn');
    const problemPhotoUploadInput = document.getElementById('problem-photo-upload');
    const problemPhotoCameraUploadInput = document.getElementById('problem-photo-camera-upload');
    const problemPhotoFileName = document.getElementById('problem-photo-file-name');
    const solutionUploadInput = document.getElementById('solution-upload');
    const solutionCameraUploadInput = document.getElementById('solution-camera-upload');
    const selectedFileName = document.getElementById('selected-file-name');
    const tasks = [];
    const LIBRARY_RENDER_DELAY_MS = 120;
    let libraryRenderTimer = null;

    const pageLinks = document.querySelectorAll('.sidebar-nav a[data-page]');
    const pagePanels = document.querySelectorAll('.page-panel');
    const menuButtons = document.querySelectorAll('.top-menu-button');
    const inlinePageButtons = document.querySelectorAll('button[data-page]:not(.top-menu-button)');
    const adminNavLink = document.querySelector('.sidebar-nav a[data-page="admin"]');
    const adminTopButton = document.querySelector('.top-menu-button[data-page="admin"]');
    const LOCAL_STORAGE_FOLDERS = 'coeLearningFolders';

    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    function updateSidebarToggleState() {
        if (!sidebarToggleBtn || !sidebar) return;
        const isCollapsed = sidebar.classList.contains('collapsed');
        const icon = sidebarToggleBtn.querySelector('.material-icons');
        if (icon) icon.textContent = isCollapsed ? 'folder' : 'folder_open';
        sidebarToggleBtn.setAttribute('aria-expanded', String(!isCollapsed));
        sidebarToggleBtn.setAttribute('aria-label', isCollapsed ? 'Open sidebar tabs' : 'Fold sidebar tabs');
        sidebarToggleBtn.setAttribute('title', isCollapsed ? 'Open sidebar tabs' : 'Fold sidebar tabs');
    }

    document.querySelectorAll('.sidebar-nav a[data-page]').forEach(link => {
        if (!link.getAttribute('title')) link.setAttribute('title', link.textContent.trim());
    });

    sidebarToggleBtn?.addEventListener('click', function() {
        sidebar?.classList.toggle('collapsed');
        updateSidebarToggleState();
    });

    updateSidebarToggleState();

    function setMobileSidebar(open) {
        sidebar?.classList.toggle('mobile-open', open);
        document.body.classList.toggle('sidebar-overlay-active', open);
        mobileSidebarBtn?.setAttribute('aria-expanded', String(open));
    }

    mobileSidebarBtn?.addEventListener('click', function (event) {
        event.stopPropagation();
        setMobileSidebar(!sidebar?.classList.contains('mobile-open'));
    });

    document.addEventListener('click', function (event) {
        if (!sidebar?.classList.contains('mobile-open')) return;
        const clickedInsideSidebar = sidebar.contains(event.target);
        const clickedToggle = mobileSidebarBtn?.contains(event.target);
        if (!clickedInsideSidebar && !clickedToggle) setMobileSidebar(false);
    });

    function updateClock() {
        const clockDate = document.getElementById('clock-date');
        const clockTime = document.getElementById('clock-time');
        if (!clockDate || !clockTime) return;
        const now = new Date();
        clockDate.textContent = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        clockTime.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
    setInterval(updateClock, 1000);
    updateClock();

    function refreshAdminDashboard() {
        displayAccountList();
        displayAdminLogs();
        renderAdminAnalytics();
        if (window.studentVoiceManager) window.studentVoiceManager.displayAdminConcerns('pending');
        if (window.qaManager) window.qaManager.displayAdminModeration();
    }

    function applyAvatarImage(element, imageUrl, fallbackText) {
        if (!element) return;
        if (imageUrl) {
            element.style.backgroundImage = `url('${imageUrl}')`;
            element.style.setProperty('--avatar-image', `url('${imageUrl}')`);
            element.style.backgroundSize = 'cover';
            element.style.backgroundPosition = 'center';
            element.textContent = '';
            element.classList.add('has-image');
        } else {
            element.style.backgroundImage = '';
            element.style.removeProperty('--avatar-image');
            element.classList.remove('has-image');
            element.textContent = fallbackText ? fallbackText.charAt(0).toUpperCase() : '';
        }
    }

    function getProfileMetaLabel() {
        const metaParts = [];
        if (currentUser?.discipline) metaParts.push(currentUser.discipline);
        if (currentUser?.year) metaParts.push(currentUser.year);
        if (currentUser?.role) metaParts.push(currentUser.role);
        return metaParts.length ? metaParts.join(' | ') : 'Visitor';
    }

    function getCourseDisplayName(value) {
        if (value === 'CE') return 'Civil Engineering';
        if (value === 'EE') return 'Electrical Engineering';
        return value || 'COE';
    }

    function updateProfileSnapshots() {
        const name = currentUser?.name || currentUser?.username || 'Guest';
        const role = currentUser?.role || 'Student';
        const course = currentUser?.discipline || 'COE';
        applyAvatarImage(topAccountAvatar, currentUser?.profilePicture || '', name);
        applyAvatarImage(settingsProfileAvatar, currentUser?.profilePicture || '', name);
        if (topAccountName) topAccountName.textContent = name;
        if (topAccountRole) topAccountRole.textContent = getProfileMetaLabel();
        if (sidebarAccountRole) sidebarAccountRole.textContent = getProfileMetaLabel();
        if (settingsProfileName) settingsProfileName.textContent = name;
        if (settingsProfileMeta) settingsProfileMeta.textContent = getProfileMetaLabel();
        if (welcomeUserName) welcomeUserName.textContent = name;
        if (welcomeUserMeta) welcomeUserMeta.textContent = `${getCourseDisplayName(course)} | ${role}`;
        if (settingsProfileCourse) settingsProfileCourse.textContent = getCourseDisplayName(course);
        if (settingsProfileRole) settingsProfileRole.textContent = role;
        if (settingsProfileStatus) settingsProfileStatus.textContent = currentUsername ? 'Active' : 'Guest';
    }

    function setTopAccountPanel() {
        if (!topAccountName || !topAccountRole || !topAccountAvatar) return;
        updateProfileSnapshots();
        enhanceDashboardHeroPanels();
    }

    function enhanceDashboardHeroPanels() {
        const displayName = currentUser?.name || currentUser?.username || 'there';
        const heroSelectors = [
            '#home-page',
            '.library-dashboard-hero',
            '.qa-command-hero',
            '.voice-command-hero',
            '.announcement-hero',
            '.calendar-command-hero',
            '.comm-command-hero',
            '.admin-command-hero',
            '.settings-heading',
            '.workspace-empty-hero',
            '.members-header',
            '.task-section-header'
        ].join(',');

        document.querySelectorAll(heroSelectors).forEach(hero => {
            hero.classList.add('coe-dashboard-hero');
            const existingHomeWelcome = hero.querySelector(':scope .hero-welcome');
            if (existingHomeWelcome) {
                existingHomeWelcome.classList.add('dashboard-welcome');
                return;
            }

            const copyTarget = hero.querySelector('.welcome-banner > div, .qa-title-section, .voice-title-section, .comm-hero-copy, .settings-heading > div, .workspace-empty-hero > div, .members-header > div, .task-section-header > div, div') || hero;
            const welcome = copyTarget.querySelector(':scope > .dashboard-welcome') || document.createElement('span');
            welcome.className = 'dashboard-welcome';
            welcome.textContent = `Welcome back, ${displayName}!`;
            if (!welcome.parentElement) copyTarget.prepend(welcome);
        });
    }

    function displayAdminLogs() {
        if (!adminAccountLogs) return;
        const accounts = initStoredUsers();
        if (!accounts.length) {
            adminAccountLogs.innerHTML = '<p class="empty-accounts">No account logs available.</p>';
            return;
        }
        adminAccountLogs.innerHTML = accounts.map(account => `
            <div class="admin-log-item">
                <div>
                    <h4>${escapeHtml(account.username)}</h4>
                    <p>${escapeHtml(account.name || 'No name provided')} | ${escapeHtml(account.role || 'STUDENT')} | Course: ${escapeHtml(account.discipline || 'N/A')}</p>
                </div>
                <div>
                    <p>${escapeHtml(account.email || 'No email')}</p>
                    <p>Created: ${escapeHtml(account.createdAt || 'N/A')}</p>
                </div>
            </div>
        `).join('');
    }

    function hideAdminLinksIfNeeded() {
        if (!isAdmin) {
            if (adminNavLink) adminNavLink.style.display = 'none';
            if (adminTopButton) adminTopButton.style.display = 'none';
            const adminItems = document.querySelectorAll('.admin-only');
            adminItems.forEach(item => item.style.display = 'none');
        }
    }

    function setPageAccess(pageKey) {
        if (pageKey === 'admin' && !isAdmin) {
            alert('Only administrators can access this page.');
            return false;
        }
        return true;
    }

    function setActiveNav(pageKey) {
        pageLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-page') === pageKey);
        });
    }

    function showPage(pageKey) {
        if (pageKey === 'library-upload') {
            const folderId = (typeof currentFolderId !== 'undefined' && currentFolderId !== 'all') ? currentFolderId : undefined;
            if (typeof window.openLibraryUploadModal === 'function') {
                window.openLibraryUploadModal(folderId);
                setActiveNav('library');
                return;
            }
            pageKey = 'library';
        }
        if (!setPageAccess(pageKey)) return;
        pagePanels.forEach(panel => panel.classList.add('hidden'));
        const selectedPanels = document.querySelectorAll(`.page-panel[data-page="${pageKey}"]`);
        if (selectedPanels.length) {
            selectedPanels.forEach(panel => panel.classList.remove('hidden'));
        }
        if (pageKey === 'home') {
            renderHomeUploadProgress();
            renderHomeReviewQueue();
            renderHomeSchedule();
            displayHomeDashboardStats();
        }
        if (pageKey === 'calendar') renderCalendarDashboard();
        if (pageKey === 'admin') refreshAdminDashboard();
        setActiveNav(pageKey);
    }

    function logoutCurrentUser() {
        if (confirm('Logout and return to login page?')) {
            localStorage.removeItem(LOCAL_STORAGE_CURRENT_USER);
            window.location.href = 'login.html';
        }
    }

    profileTrigger?.addEventListener('click', function(e) {
        e.stopPropagation();
        profileMenu?.classList.toggle('active');
    });

    // Global fallback handler (capture phase) to ensure important UI tabs respond
    // This catches clicks early and triggers the appropriate page/tab actions
    document.addEventListener('click', function(e) {
        try {
            const courseTab = e.target.closest && e.target.closest('.course-tab');
            if (courseTab) {
                e.preventDefault();
                e.stopPropagation();
                // Visual active state
                document.querySelectorAll('#library-course-tabs .course-tab').forEach(t => t.classList.remove('active'));
                courseTab.classList.add('active');
                if (typeof switchLibraryCourse === 'function') switchLibraryCourse(courseTab.dataset.course);
                return;
            }

            const qaTab = e.target.closest && e.target.closest('.qa-tab-btn');
            if (qaTab) {
                e.preventDefault();
                e.stopPropagation();
                document.querySelectorAll('.qa-tab-btn').forEach(t => t.classList.remove('active'));
                qaTab.classList.add('active');
                if (typeof switchQATab === 'function') switchQATab(qaTab.dataset.qaTab);
                return;
            }

            const pageLink = e.target.closest && e.target.closest('a[data-page], button[data-page]');
            if (pageLink && pageLink.dataset && pageLink.dataset.page) {
                const pageKey = pageLink.dataset.page;
                e.preventDefault();
                e.stopPropagation();
                if (typeof showPage === 'function') showPage(pageKey);
                return;
            }
        } catch (err) {
            // swallow errors for fallback handler
            console.error('Fallback click handler error', err);
        }
    }, true);

    // Temporary click inspector: outlines the top element under the cursor and logs details
    function installClickInspector() {
        if (window.__clickInspectorInstalled) return;
        window.__clickInspectorInstalled = true;
        const outline = document.createElement('div');
        outline.style.position = 'absolute';
        outline.style.border = '3px dashed rgba(255,0,80,0.95)';
        outline.style.background = 'rgba(255,0,80,0.06)';
        outline.style.pointerEvents = 'none';
        outline.style.zIndex = 99999999;
        outline.style.transition = 'opacity 0.2s ease';
        outline.style.opacity = '0';
        document.body.appendChild(outline);

        function showOutlineFor(el, x, y) {
            if (!el || el === document.documentElement || el === document.body) return;
            const r = el.getBoundingClientRect();
            outline.style.left = (r.left + window.scrollX) + 'px';
            outline.style.top = (r.top + window.scrollY) + 'px';
            outline.style.width = r.width + 'px';
            outline.style.height = r.height + 'px';
            outline.style.opacity = '1';
            setTimeout(() => outline.style.opacity = '0', 2200);
        }

        document.addEventListener('mousedown', function (e) {
            try {
                const topEl = document.elementFromPoint(e.clientX, e.clientY);
                const nearestTab = topEl && topEl.closest ? topEl.closest('.course-tab, .qa-tab-btn, [data-page], .tree-toggle, .tree-leaf') : null;
                const info = {
                    coords: { x: e.clientX, y: e.clientY },
                    topElement: topEl && (topEl.id || topEl.className || topEl.tagName),
                    topEl: topEl,
                    nearestInteractive: nearestTab && (nearestTab.getAttribute('data-page') || nearestTab.className || nearestTab.id),
                    computed: topEl ? window.getComputedStyle(topEl).getPropertyValue('pointer-events') + ', z-index:' + window.getComputedStyle(topEl).getPropertyValue('z-index') : ''
                };
                console.log('Click inspector:', info);
                showOutlineFor(topEl, e.clientX, e.clientY);
            } catch (err) {
                console.error('Click inspector error', err);
            }
        }, true);

        console.info('Click inspector installed — click a non-responsive tab to log the top element and highlight it.');
    }

    if (localStorage.getItem('coeDebugClickInspector') === 'true') {
        installClickInspector();
    }

    profileMenu?.addEventListener('click', function (e) {
        const anchor = e.target.closest('a');
        if (!anchor) return;
        e.preventDefault();
        const action = anchor.dataset.action;
        const pageKey = anchor.dataset.page;

        if (action === 'logout') {
            logoutCurrentUser();
            return;
        }

        if (action === 'change-picture') {
            profilePictureInput?.click();
            return;
        }

        if (action === 'view-profile' || pageKey === 'settings') {
            showPage('settings');
            return;
        }

        if (pageKey) {
            showPage(pageKey);
        }
    });

    // Notifications dropdown
    const LOCAL_STORAGE_NOTIFICATIONS = 'coeNotifications';
    function loadNotifications() {
        return JSON.parse(localStorage.getItem(LOCAL_STORAGE_NOTIFICATIONS) || '[]');
    }

    function saveNotifications(items) {
        localStorage.setItem(LOCAL_STORAGE_NOTIFICATIONS, JSON.stringify(items || []));
    }

    function getUnreadCount() {
        const items = loadNotifications();
        return items.filter(i => !i.read).length;
    }

    function renderNotificationsDropdown(anchor) {
        let dropdown = document.getElementById('notifications-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.id = 'notifications-dropdown';
            dropdown.className = 'notifications-dropdown';
            document.body.appendChild(dropdown);
        }

        const items = loadNotifications();
        if (!items.length) {
            dropdown.innerHTML = '<div class="no-notifs">No notifications</div>';
        } else {
            dropdown.innerHTML = items.map((n, i) => `
                <div class="notif-item ${n.read ? 'read' : 'unread'}" data-index="${i}">
                    <div class="notif-message">${escapeHtml(n.message)}</div>
                    <div class="notif-meta">${new Date(n.time).toLocaleString()}</div>
                </div>
            `).join('');
        }

        // position below anchor
        const rect = anchor.getBoundingClientRect();
        dropdown.style.top = (rect.bottom + window.scrollY + 8) + 'px';
        dropdown.style.left = (rect.left + window.scrollX - 120) + 'px';
        dropdown.style.display = 'block';

        dropdown.querySelectorAll('.notif-item').forEach(el => {
            el.addEventListener('click', function () {
                const idx = Number(this.getAttribute('data-index'));
                const items = loadNotifications();
                if (items[idx]) items[idx].read = true;
                saveNotifications(items);
                renderNotificationBadges();
                // Example action: open announcements page
                showPage('announcements');
                dropdown.style.display = 'none';
            });
        });
    }

    function renderNotificationBadges() {
        const count = getUnreadCount();
        document.querySelectorAll('.notification-badge').forEach(b => {
            b.textContent = count > 0 ? String(count) : '';
            b.style.display = count > 0 ? 'inline-block' : 'none';
        });
        notificationButtons.forEach(button => {
            button.classList.toggle('has-unread', count > 0);
        });
    }

    function addNotification(message, metadata = {}) {
        const items = loadNotifications();
        items.unshift({
            id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            message: String(message || 'New notification'),
            time: new Date().toISOString(),
            read: false,
            ...metadata
        });
        saveNotifications(items.slice(0, 80));
        renderNotificationBadges();
    }

    function notifyUploadEvent(file) {
        if (!file) return;
        const fileLabel = escapeHtml(file.title || file.name || 'New upload');
        const uploader = escapeHtml(file.uploadedBy || file.ownerUsername || 'Uploader');
        const message = `${uploader} uploaded: ${fileLabel}`;
        addNotification(message, { type: 'file', fileId: file.id });
    }

    const LOCAL_STORAGE_ANNOUNCEMENTS = 'coeAnnouncements';
    const LOCAL_STORAGE_ANNOUNCEMENT_STATE = 'coeAnnouncementState';
    const announcementSearchInput = document.getElementById('announcement-search');
    const announcementTagFilter = document.getElementById('announcement-filter-tag');
    const announcementCourseFilter = document.getElementById('announcement-filter-course');
    const announcementDateFilter = document.getElementById('announcement-filter-date');
    const announcementSortSelect = document.getElementById('announcement-sort');
    const announcementCompactToggle = document.getElementById('announcement-compact-toggle');
    const announcementCouncilTabs = document.querySelectorAll('[data-announcement-course-tab]');
    const announcementAdminForm = document.getElementById('announcement-admin-form');
    const announcementTitleInput = document.getElementById('announcement-title');
    const announcementTagInput = document.getElementById('announcement-tag');
    const announcementCourseInput = document.getElementById('announcement-course');
    const announcementEventDateInput = document.getElementById('announcement-event-date');
    const announcementSummaryInput = document.getElementById('announcement-summary');
    const announcementDetailsInput = document.getElementById('announcement-details');
    const announcementRelatedPageInput = document.getElementById('announcement-related-page');
    const announcementPinnedInput = document.getElementById('announcement-pinned');
    const homeAnnouncementsList = document.getElementById('home-announcements-list');
    const homeAnnouncementsPanel = document.getElementById('home-announcements-panel');
    const homeAnnouncementChart = document.getElementById('home-announcement-chart');
    const homeReviewPanel = document.getElementById('home-review-panel');
    const homeReviewQueueList = document.getElementById('home-review-queue-list');
    const homeProgressPanel = document.getElementById('home-progress-panel');
    const homeUploadProgressList = document.getElementById('home-upload-progress-list');
    const homeSchedulePanel = document.getElementById('home-schedule-panel');
    const homeScheduleTimeline = document.getElementById('home-schedule-timeline');
    const homeScheduleBadge = document.getElementById('home-schedule-badge');
    const announcementsList = document.getElementById('announcements-list');
    let announcementsCompact = false;
    let announcementCouncilFilter = 'all';
    const LOCAL_STORAGE_SCHEDULE = 'coeSchedule';

    const seedAnnouncements = [
        {
            id: 'ann-midterm-exams',
            title: 'Midterm Exams',
            tag: 'Exam',
            course: 'CE',
            postedAt: '2026-05-15',
            eventDate: '2026-05-20',
            summary: '1st year CE midterm exams will be held in Lab A.',
            details: 'Bring your calculator, review notes, PPE, and student ID. Related reviewers are available in the CE library folders.',
            relatedPage: 'library',
            pinned: true
        },
        {
            id: 'ann-ee-lab-closed',
            title: 'EE Lab Closed Emergency',
            tag: 'Emergency',
            course: 'EE',
            postedAt: '2026-05-16',
            eventDate: '2026-05-16',
            summary: 'The EE lab is closed today due to safety checks.',
            details: 'Lab activities are paused until clearance is posted. Students with urgent concerns should use the Q&A Hub or message their instructor.',
            relatedPage: 'qa-hub',
            pinned: false
        },
        {
            id: 'ann-scholarship-deadline',
            title: 'Scholarship Deadline',
            tag: 'General',
            course: 'CE/EE',
            postedAt: '2026-05-15',
            eventDate: '2026-05-30',
            summary: 'Apply before May 30 to avoid processing delays.',
            details: 'Prepare your enrollment record, grades, and required forms before submitting. Late applications may move to the next review cycle.',
            relatedPage: 'announcements',
            pinned: false
        },
        {
            id: 'ann-reviewer-request',
            title: 'Reviewer Requests Open',
            tag: 'General',
            course: 'CE/EE',
            postedAt: '2026-05-18',
            eventDate: '2026-05-22',
            summary: 'Students may request missing reference books or reviewers this week.',
            details: 'Use the upload or Q&A shortcuts to suggest materials, missing topics, or cloud links that should be added to ENGIdocs.',
            relatedPage: 'library-upload',
            pinned: false
        }
    ];
    let announcements = loadAnnouncements();

    function loadAnnouncements() {
        try {
            const saved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_ANNOUNCEMENTS) || '[]');
            return Array.isArray(saved) ? saved.map(normalizeAnnouncement) : [];
        } catch (error) {
            return [];
        }
    }

    function saveAnnouncements() {
        localStorage.setItem(LOCAL_STORAGE_ANNOUNCEMENTS, JSON.stringify(announcements));
    }

    function normalizeAnnouncement(item) {
        const courseMap = {
            PICE: 'CE',
            IIEE: 'EE',
            'PICE/IIEE': 'CE/EE'
        };
        return {
            id: item.id || `ann-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title: item.title || 'Untitled Announcement',
            tag: item.tag || 'General',
            course: courseMap[item.course] || item.course || 'CE/EE',
            postedAt: item.postedAt || new Date().toISOString().slice(0, 10),
            eventDate: item.eventDate || new Date().toISOString().slice(0, 10),
            summary: item.summary || '',
            details: item.details || '',
            relatedPage: item.relatedPage || 'announcements',
            pinned: Boolean(item.pinned),
            createdBy: item.createdBy || 'Admin'
        };
    }

    function loadAnnouncementState() {
        try {
            return JSON.parse(localStorage.getItem(LOCAL_STORAGE_ANNOUNCEMENT_STATE) || '{}');
        } catch (error) {
            return {};
        }
    }

    function saveAnnouncementState(state) {
        localStorage.setItem(LOCAL_STORAGE_ANNOUNCEMENT_STATE, JSON.stringify(state || {}));
    }

    function getAnnouncementState(id) {
        return loadAnnouncementState()[id] || {};
    }

    function updateAnnouncementState(id, patch) {
        const state = loadAnnouncementState();
        state[id] = { ...(state[id] || {}), ...patch };
        saveAnnouncementState(state);
        if (patch.read) {
            const notifications = loadNotifications();
            const notification = notifications.find(item => item.id === `announcement-${id}`);
            if (notification) {
                notification.read = true;
                saveNotifications(notifications);
            }
        }
        renderAnnouncements();
    }

    function isAnnouncementPinned(item) {
        const state = getAnnouncementState(item.id);
        return typeof state.pinned === 'boolean' ? state.pinned : item.pinned;
    }

    function isAnnouncementRead(item) {
        return Boolean(getAnnouncementState(item.id).read);
    }

    function formatAnnouncementDate(value) {
        const date = new Date(`${value}T00:00:00`);
        return Number.isNaN(date.getTime())
            ? value
            : date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
    }

    function getAnnouncementIcon(tag) {
        if (tag === 'Emergency') return 'priority_high';
        if (tag === 'Exam') return 'assignment';
        return 'campaign';
    }

    function announcementMatchesCouncil(item, council) {
        if (!council || council === 'all') return true;
        return (item.course || '').includes(council);
    }

    function isNewAnnouncement(item) {
        const posted = new Date(`${item.postedAt}T00:00:00`);
        if (Number.isNaN(posted.getTime())) return false;
        const ageMs = Date.now() - posted.getTime();
        return ageMs >= 0 && ageMs <= 1000 * 60 * 60 * 24 * 7 && !isAnnouncementRead(item);
    }

    function getFilteredAnnouncements() {
        const query = announcementSearchInput?.value.trim().toLowerCase() || '';
        const tag = announcementTagFilter?.value || '';
        const course = announcementCourseFilter?.value || '';
        const dateFilter = announcementDateFilter?.value || '';
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const weekFromNow = new Date(now);
        weekFromNow.setDate(now.getDate() + 7);

        return announcements
            .filter(item => {
                const eventDate = new Date(`${item.eventDate}T00:00:00`);
                const text = `${item.title} ${item.tag} ${item.course} ${item.summary} ${item.details}`.toLowerCase();
                const matchesQuery = !query || text.includes(query);
                const matchesTag = !tag || item.tag === tag;
                const matchesCourse = !course || item.course.includes(course);
                const matchesCouncil = announcementMatchesCouncil(item, announcementCouncilFilter);
                const matchesDate = !dateFilter ||
                    (dateFilter === 'today' && eventDate.toDateString() === now.toDateString()) ||
                    (dateFilter === 'week' && eventDate >= now && eventDate <= weekFromNow) ||
                    (dateFilter === 'past' && eventDate < now);
                return matchesQuery && matchesTag && matchesCourse && matchesCouncil && matchesDate;
            })
            .sort((left, right) => {
                const leftPinned = isAnnouncementPinned(left) ? 1 : 0;
                const rightPinned = isAnnouncementPinned(right) ? 1 : 0;
                if (leftPinned !== rightPinned) return rightPinned - leftPinned;
                const sort = announcementSortSelect?.value || 'recent';
                if (sort === 'urgent') {
                    const priority = { Emergency: 3, Exam: 2, General: 1 };
                    return (priority[right.tag] || 0) - (priority[left.tag] || 0);
                }
                if (sort === 'course') {
                    return left.course.localeCompare(right.course) || left.title.localeCompare(right.title);
                }
                return new Date(right.postedAt) - new Date(left.postedAt);
            });
    }

    function renderAnnouncementCard(item, compact = false) {
        const pinned = isAnnouncementPinned(item);
        const read = isAnnouncementRead(item);
        const expanded = Boolean(getAnnouncementState(item.id).expanded) && !compact;
        const urgent = item.tag === 'Emergency';
        const newBadge = isNewAnnouncement(item) ? '<span class="announcement-new-badge">New</span>' : '';
        const adminActions = isAdmin
            ? `<button class="announcement-action-btn danger" data-announcement-action="delete" title="Delete"><span class="material-icons">delete</span></button>`
            : '';
        return `
            <article class="announcement-card ${pinned ? 'pinned' : ''} ${urgent ? 'urgent' : ''} ${read ? 'read' : 'unread'} ${compact ? 'compact' : ''}" data-announcement-id="${escapeHtml(item.id)}">
                <button class="announcement-expand-area" type="button" data-announcement-action="toggle">
                    <span class="announcement-card-icon material-icons">${getAnnouncementIcon(item.tag)}</span>
                    <span class="announcement-card-body">
                        <span class="announcement-card-header">
                            <h4>${escapeHtml(item.title)}</h4>
                            <span class="announcement-header-badges">
                                ${newBadge}
                                <span class="announcement-tag ${item.tag.toLowerCase()}">${escapeHtml(item.tag)}</span>
                            </span>
                        </span>
                        <span class="announcement-meta-line">${escapeHtml(item.course)} | Posted ${formatAnnouncementDate(item.postedAt)} | Event ${formatAnnouncementDate(item.eventDate)} | By ${escapeHtml(item.createdBy || 'Admin')}</span>
                        <span class="announcement-summary">${escapeHtml(item.summary)}</span>
                        ${expanded ? `<span class="announcement-details">${escapeHtml(item.details)}</span>` : ''}
                    </span>
                </button>
                <div class="announcement-card-footer">
                    <span class="announcement-time">${expanded ? 'Tap to collapse' : 'Tap for details'}</span>
                    <div class="announcement-card-actions">
                        <button class="announcement-action-btn ${read ? 'active' : ''}" data-announcement-action="read" title="Mark as read"><span class="material-icons">${read ? 'done_all' : 'done'}</span></button>
                        <button class="announcement-action-btn ${pinned ? 'active' : ''}" data-announcement-action="pin" title="Pin"><span class="material-icons">${pinned ? 'push_pin' : 'push_pin'}</span></button>
                        <button class="announcement-action-btn" data-announcement-action="share" title="Share"><span class="material-icons">ios_share</span></button>
                        <button class="announcement-action-btn" data-announcement-action="related" data-page="${escapeHtml(item.relatedPage)}" title="Open related page"><span class="material-icons">open_in_new</span></button>
                        ${adminActions}
                    </div>
                </div>
            </article>
        `;
    }

    function handleAnnouncementAction(event) {
        const actionButton = event.target.closest('[data-announcement-action]');
        if (!actionButton) return;
        const card = event.target.closest('[data-announcement-id]');
        const id = card?.dataset.announcementId;
        const item = announcements.find(announcement => announcement.id === id);
        if (!item) return;
        const action = actionButton.dataset.announcementAction;
        event.preventDefault();
        event.stopPropagation();
        const state = getAnnouncementState(id);
        if (action === 'toggle') updateAnnouncementState(id, { expanded: !state.expanded });
        if (action === 'read') updateAnnouncementState(id, { read: true });
        if (action === 'pin') updateAnnouncementState(id, { pinned: !isAnnouncementPinned(item) });
        if (action === 'related') showPage(actionButton.dataset.page || 'library');
        if (action === 'delete' && isAdmin) {
            if (!confirm('Delete this announcement?')) return;
            announcements = announcements.filter(announcement => announcement.id !== id);
            saveAnnouncements();
            saveNotifications(loadNotifications().filter(notification => notification.id !== `announcement-${id}`));
            renderAnnouncements();
        }
        if (action === 'share') {
            const shareText = `${item.title}: ${item.summary}`;
            if (navigator.clipboard) navigator.clipboard.writeText(shareText);
            alert('Announcement summary copied for sharing.');
        }
    }

    function syncAnnouncementNotifications() {
        const notifications = loadNotifications();
        let changed = false;
        announcements
            .filter(item => item.tag === 'Emergency')
            .forEach(item => {
                const notificationId = `announcement-${item.id}`;
                if (!notifications.some(notification => notification.id === notificationId)) {
                    notifications.unshift({
                        id: notificationId,
                        message: `Emergency: ${item.title}`,
                        time: `${item.postedAt}T08:00:00`,
                        read: isAnnouncementRead(item),
                        important: true
                    });
                    changed = true;
                }
            });
        if (changed) saveNotifications(notifications);
        renderNotificationBadges();
    }

    function renderHomeAnnouncementChart(items) {
        if (!homeAnnouncementChart) return;
        if (!items.length) {
            homeAnnouncementChart.innerHTML = '';
            return;
        }

        const counts = [
            { label: 'CE', value: items.filter(item => announcementMatchesCouncil(item, 'CE')).length, className: 'ce' },
            { label: 'EE', value: items.filter(item => announcementMatchesCouncil(item, 'EE')).length, className: 'ee' },
            { label: 'New', value: items.filter(isNewAnnouncement).length, className: 'new' }
        ];
        const max = Math.max(1, ...counts.map(item => item.value));

        homeAnnouncementChart.innerHTML = counts.map(item => `
            <div class="announcement-chart-row">
                <span>${escapeHtml(item.label)}</span>
                <div class="announcement-chart-track">
                    <strong class="${item.className}" style="width:${Math.max(10, (item.value / max) * 100)}%"></strong>
                </div>
                <em>${item.value}</em>
            </div>
        `).join('');
    }

    function renderAnnouncements() {
        const filtered = getFilteredAnnouncements();
        if (homeAnnouncementsList) {
            const homeItems = announcements
                .slice()
                .sort((left, right) => (isAnnouncementPinned(right) ? 1 : 0) - (isAnnouncementPinned(left) ? 1 : 0) || new Date(right.postedAt) - new Date(left.postedAt))
                .slice(0, 3);
            renderHomeAnnouncementChart(homeItems);
            homeAnnouncementsList.innerHTML = homeItems.length
                ? homeItems.map(item => renderAnnouncementCard(item, false)).join('')
                : '<div class="empty-home-section">No announcements yet.</div>';
            if (homeAnnouncementsPanel) {
                homeAnnouncementsPanel.style.display = homeItems.length ? '' : 'none';
            }
        }
        if (announcementsList) {
            announcementsList.classList.toggle('compact-mode', announcementsCompact);
            announcementsList.innerHTML = filtered.length
                ? filtered.map(item => renderAnnouncementCard(item, announcementsCompact)).join('')
                : '<p class="empty-library">No announcements match the current filters.</p>';
        }
        syncAnnouncementNotifications();
        syncDashboardNotifications();
        renderSmartWorkspace();
        renderCommunicationFeed();
    }

    function renderCommunicationFeed() {
        if (typeof window.refreshCommunicationAnnouncements === 'function') {
            window.refreshCommunicationAnnouncements();
        }
    }

    function initRealtimeCommunicationLegacy() {
        const panel = document.getElementById('messages-panel');
        if (!panel || panel.dataset.commReady === 'true') return;
        panel.dataset.commReady = 'true';

        const storageKey = 'coeRealtimeMessages';
        const voicePresenceKey = 'coeRealtimeVoicePresence';
        const channelConfig = {
            general: {
                label: 'General',
                title: 'General COE Lobby',
                meta: 'All-course academic coordination'
            },
            ce: {
                label: 'CE Studio',
                title: 'Civil Engineering Group Chat',
                meta: 'Structures, surveying, hydraulics, and design coordination'
            },
            ee: {
                label: 'EE Lab',
                title: 'Electrical Engineering Group Chat',
                meta: 'Circuits, machines, electronics, and lab troubleshooting'
            }
        };
        const disciplineKey = String(currentUser?.discipline || '').toLowerCase();
        const defaultChannel = disciplineKey === 'ee' ? 'ee' : (disciplineKey === 'ce' ? 'ce' : 'general');
        let activeChannel = channelConfig[defaultChannel] ? defaultChannel : 'general';

        const channelButtons = panel.querySelectorAll('[data-comm-channel]');
        const chatThread = document.getElementById('comm-chat-thread');
        const chatForm = document.getElementById('comm-chat-form');
        const chatInput = document.getElementById('comm-chat-input');
        const channelTitle = document.getElementById('comm-channel-title');
        const channelMeta = document.getElementById('comm-channel-meta');
        const activeChannelBadge = document.getElementById('comm-active-channel-badge');
        const unreadCount = document.getElementById('comm-unread-count');
        const onlineCount = document.getElementById('comm-online-count');
        const liveChatCount = document.getElementById('comm-live-chat-count');
        const groupCount = document.getElementById('comm-group-count');
        const voiceCount = document.getElementById('comm-voice-count');
        const videoCount = document.getElementById('comm-video-count');
        const voiceStatus = document.getElementById('comm-voice-status');
        const videoStatus = document.getElementById('comm-video-status');

        function seedMessages() {
            const now = Date.now();
            return [
                {
                    id: 'seed-general-1',
                    channel: 'general',
                    author: 'Faculty Desk',
                    role: 'Faculty',
                    body: 'Office hours and consultation rooms are monitored today.',
                    time: new Date(now - 1000 * 60 * 38).toISOString()
                },
                {
                    id: 'seed-general-2',
                    channel: 'general',
                    author: 'COE Council',
                    role: 'Admin',
                    body: 'Use the course rooms for quick group coordination before lab sessions.',
                    time: new Date(now - 1000 * 60 * 24).toISOString()
                },
                {
                    id: 'seed-ce-1',
                    channel: 'ce',
                    author: 'Engr. Reyes',
                    role: 'Faculty',
                    body: 'CE groups may post design-review blockers here before joining voice.',
                    time: new Date(now - 1000 * 60 * 18).toISOString()
                },
                {
                    id: 'seed-ce-2',
                    channel: 'ce',
                    author: 'CE 3A',
                    role: 'Student',
                    body: 'Our surveying notes are ready for peer checking.',
                    time: new Date(now - 1000 * 60 * 11).toISOString()
                },
                {
                    id: 'seed-ee-1',
                    channel: 'ee',
                    author: 'Engr. Santos',
                    role: 'Faculty',
                    body: 'EE Circuit Review is open for lab troubleshooting and short voice huddles.',
                    time: new Date(now - 1000 * 60 * 21).toISOString()
                },
                {
                    id: 'seed-ee-2',
                    channel: 'ee',
                    author: 'EE 2B',
                    role: 'Student',
                    body: 'Can someone confirm the transformer equivalent circuit assumptions?',
                    time: new Date(now - 1000 * 60 * 9).toISOString()
                }
            ];
        }

        function loadCommunicationMessages() {
            try {
                const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]');
                return Array.isArray(parsed) && parsed.length ? parsed : seedMessages();
            } catch (error) {
                console.error('Unable to load communication messages:', error);
                return seedMessages();
            }
        }

        let messages = loadCommunicationMessages();

        function saveCommunicationMessages() {
            localStorage.setItem(storageKey, JSON.stringify(messages.slice(-80)));
        }

        function formatCommTime(value) {
            const date = new Date(value);
            return Number.isNaN(date.getTime())
                ? 'Now'
                : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        function getInitials(name) {
            return String(name || 'COE')
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map(part => part.charAt(0).toUpperCase())
                .join('') || 'CO';
        }

        function renderCommunicationStats() {
            const voiceButtons = panel.querySelectorAll('[data-comm-voice]');
            const videoButtons = panel.querySelectorAll('[data-comm-video]');
            const uniqueAuthors = new Set(messages.map(item => item.author).filter(Boolean));
            if (onlineCount) onlineCount.textContent = String(Math.max(18, uniqueAuthors.size + 12));
            if (liveChatCount) liveChatCount.textContent = String(messages.length);
            if (groupCount) groupCount.textContent = String(Object.keys(channelConfig).length);
            if (voiceCount) voiceCount.textContent = String(voiceButtons.length);
            if (videoCount) videoCount.textContent = String(videoButtons.length);
        }

        function renderChat() {
            const config = channelConfig[activeChannel] || channelConfig.general;
            const channelMessages = messages.filter(item => item.channel === activeChannel);
            if (channelTitle) channelTitle.textContent = config.title;
            if (channelMeta) channelMeta.textContent = config.meta;
            if (activeChannelBadge) activeChannelBadge.textContent = config.label;
            if (unreadCount) unreadCount.textContent = String(channelMessages.filter(item => !item.self).length);

            channelButtons.forEach(button => {
                button.classList.toggle('active', button.dataset.commChannel === activeChannel);
            });

            if (chatThread) {
                chatThread.innerHTML = channelMessages.length
                    ? channelMessages.map(item => {
                        const isMine = Boolean(item.self);
                        return `
                            <article class="comm-message ${isMine ? 'is-mine' : ''}">
                                <span class="comm-message-avatar">${escapeHtml(getInitials(item.author))}</span>
                                <div class="comm-message-bubble">
                                    <div class="comm-message-meta">
                                        <strong>${escapeHtml(item.author || 'COE Member')}</strong>
                                        <span>${escapeHtml(item.role || 'Member')}</span>
                                        <time>${escapeHtml(formatCommTime(item.time))}</time>
                                    </div>
                                    <p>${escapeHtml(item.body)}</p>
                                </div>
                            </article>
                        `;
                    }).join('')
                    : '<p class="empty-library">No messages in this course room yet.</p>';
                chatThread.scrollTop = chatThread.scrollHeight;
            }

            renderCommunicationStats();
        }

        channelButtons.forEach(button => {
            button.addEventListener('click', function () {
                const channel = this.dataset.commChannel;
                if (!channelConfig[channel]) return;
                activeChannel = channel;
                renderChat();
            });
        });

        chatForm?.addEventListener('submit', function (event) {
            event.preventDefault();
            const body = chatInput?.value.trim();
            if (!body) return;

            const author = currentUser?.name || currentUser?.username || 'COE Member';
            messages.push({
                id: `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`,
                channel: activeChannel,
                author,
                role: currentRole.charAt(0) + currentRole.slice(1).toLowerCase(),
                body,
                time: new Date().toISOString(),
                self: true
            });
            saveCommunicationMessages();
            if (chatInput) chatInput.value = '';
            addActivity(`Posted in ${channelConfig[activeChannel].label}: "${body.slice(0, 48)}${body.length > 48 ? '...' : ''}"`, { type: 'communication' });
            renderChat();
        });

        panel.querySelectorAll('[data-comm-voice]').forEach(button => {
            button.addEventListener('click', function () {
                const room = this.dataset.commVoice || 'Voice channel';
                panel.querySelectorAll('[data-comm-voice]').forEach(item => {
                    item.classList.remove('active');
                    item.textContent = 'Join';
                });
                this.classList.add('active');
                this.textContent = 'Joined';
                if (voiceStatus) voiceStatus.textContent = 'Joined';
                addActivity(`Joined voice channel: ${room}`, { type: 'communication' });
            });
        });

        panel.querySelectorAll('[data-comm-video]').forEach(button => {
            button.addEventListener('click', function () {
                const room = this.dataset.commVideo || 'Video room';
                panel.querySelectorAll('[data-comm-video]').forEach(item => item.classList.remove('active'));
                this.classList.add('active');
                if (videoStatus) videoStatus.textContent = room;
                addActivity(`Opened video consultation room: ${room}`, { type: 'communication' });
            });
        });

        saveCommunicationMessages();
        renderCommunicationFeed();
        renderChat();
    }

    function initRealtimeCommunication() {
        const panel = document.getElementById('messages-panel');
        if (!panel || panel.dataset.commReady === 'true') return;
        panel.dataset.commReady = 'true';

        const storageKey = 'coeRealtimeMessages';
        const workspace = panel.querySelector('.discord-workspace');
        const serverTitle = document.getElementById('comm-server-title');
        const serverMeta = document.getElementById('comm-server-meta');
        const channelList = document.getElementById('comm-text-channel-list');
        const voiceRoomList = document.getElementById('comm-voice-room-list');
        const videoRoomList = document.getElementById('comm-video-room-list');
        const chatThread = document.getElementById('comm-chat-thread');
        const chatForm = document.getElementById('comm-chat-form');
        const chatInput = document.getElementById('comm-chat-input');
        const messageSearch = document.getElementById('comm-message-search');
        const channelTitle = document.getElementById('comm-channel-title');
        const channelTopic = document.getElementById('comm-channel-topic');
        const channelIcon = document.getElementById('comm-channel-icon');
        const pinnedStrip = document.getElementById('comm-pinned-strip');
        const pinCount = document.getElementById('comm-pin-count');
        const onlineCount = document.getElementById('comm-online-count');
        const studentCount = document.getElementById('comm-student-count');
        const facultyCount = document.getElementById('comm-faculty-count');
        const adminCount = document.getElementById('comm-admin-count');
        const memberList = document.getElementById('comm-member-list');
        const fileInput = document.getElementById('comm-file-upload');
        const imageInput = document.getElementById('comm-image-upload');
        const emojiBtn = document.getElementById('comm-emoji-btn');
        const voiceMessageBtn = document.getElementById('comm-voice-message-btn');
        const typingIndicator = document.getElementById('comm-typing-indicator');
        const typingText = document.getElementById('comm-typing-text');

        const serverConfig = {
            coe: {
                short: 'COE',
                title: 'COE Live',
                meta: 'Real-time chat for CE and EE coordination',
                channels: [
                    { id: 'general', name: 'General', label: 'All COE', icon: 'chat_bubble', topic: 'COE-wide academic coordination and daily check-ins.' },
                    { id: 'ce', name: 'Civil Engineering', label: 'CE Room', icon: 'architecture', topic: 'Civil Engineering class chat, design checks, and course coordination.' },
                    { id: 'ee', name: 'Electrical Engineering', label: 'EE Room', icon: 'electric_bolt', topic: 'Electrical Engineering class chat, circuits, machines, and lab support.' },
                    { id: 'announcements', name: 'Announcements', label: 'Official', icon: 'campaign', topic: 'Official teacher and council announcements.' },
                    { id: 'consultation', name: 'Faculty Help', label: 'Consultation', icon: 'support_agent', topic: 'Ask faculty for quick academic help.' },
                    { id: 'deadlines', name: 'Deadlines', label: 'Schedules', icon: 'event_available', topic: 'Submission reminders, exams, and academic schedules.' },
                    { id: 'resources', name: 'Resources', label: 'Files & Links', icon: 'folder_shared', topic: 'Shared reviewers, links, handouts, and study files.' }
                ],
                voice: [
                    { id: 'study-hall', name: 'General Study Hall' },
                    { id: 'ce-voice', name: 'CE Voice Chat' },
                    { id: 'ee-voice', name: 'EE Voice Chat' },
                    { id: 'faculty-desk', name: 'Faculty Help Desk' }
                ],
                video: [
                    { id: 'coe-consult', name: 'COE Consultation', detail: 'General faculty support', status: 'Open' },
                    { id: 'ce-consult', name: 'CE Consultation', detail: 'Design and project review', status: 'Open' },
                    { id: 'ee-consult', name: 'EE Consultation', detail: 'Circuit and lab support', status: 'Open' }
                ]
            }
        };

        const fakeCommunicationAuthors = new Set([
            'Dean Office',
            'COE Council',
            'Faculty Desk',
            'Library Moderator',
            'Engr. Reyes',
            'Engr. Santos',
            'CE 3A Lead',
            'EE 2B Lead',
            'Alyssa M.',
            'Marco D.',
            'Nina P.',
            'Paolo R.',
            'CE 3A',
            'EE 2B'
        ]);

        const disciplineKey = String(currentUser?.discipline || '').toLowerCase();
        let activeServer = 'coe';
        let activeChannel = disciplineKey === 'ee' ? 'ee' : (disciplineKey === 'ce' ? 'ce' : 'general');
        let joinedVoiceRoom = '';
        let joinedVideoRoom = '';
        const voicePresenceKey = 'coeRealtimeVoicePresence';
        let voicePresence = loadVoicePresence();
        let typingTimer = null;

        function getCurrentServer() {
            return serverConfig[activeServer] || serverConfig.coe;
        }

        function getCurrentChannel() {
            return getCurrentServer().channels.find(channel => channel.id === activeChannel) || getCurrentServer().channels[0];
        }

        function getInitials(name) {
            return String(name || 'COE')
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map(part => part.charAt(0).toUpperCase())
                .join('') || 'CO';
        }

        function normalizeRole(role) {
            const raw = String(role || 'Student').toUpperCase();
            if (raw === 'ADMIN') return 'Admin';
            if (raw === 'FACULTY') return 'Faculty';
            if (raw === 'COUNCIL') return 'Council';
            return raw.charAt(0) + raw.slice(1).toLowerCase();
        }

        function getCurrentRoleLabel() {
            return normalizeRole(currentRole || currentUser?.role || 'Student');
        }

        function isMessageFromCurrent(message) {
            const authorUsername = String(message?.authorUsername || message?.username || '').toLowerCase();
            const authorName = String(message?.author || '').toLowerCase();
            const currentName = String(currentUser?.name || '').toLowerCase();
            return Boolean(currentUsername && authorUsername === currentUsername.toLowerCase()) ||
                Boolean(currentName && authorName === currentName);
        }

        function getAccountServer(account) {
            const discipline = String(account?.discipline || account?.course || '').toUpperCase();
            if (discipline.includes('EE')) return 'ee';
            if (discipline.includes('CE')) return 'ce';
            return 'coe';
        }

        function getAccountStatus(account) {
            if (currentUsername && String(account?.username || '').toLowerCase() === currentUsername.toLowerCase()) return 'online';
            const role = normalizeRole(account?.role || account?.type || 'Student');
            if (role === 'Faculty') return 'busy';
            if (role === 'Admin' || role === 'Council') return 'online';
            return 'idle';
        }

        function getRegisteredCommunicationMembers() {
            const accounts = initStoredUsers();
            const seen = new Set();
            return accounts
                .filter(account => account && account.username)
                .map(account => ({
                    id: String(account.username || account.name || '').toLowerCase(),
                    name: account.name || account.username,
                    username: account.username,
                    role: normalizeRole(account.role || account.type || 'Student'),
                    server: getAccountServer(account),
                    status: getAccountStatus(account),
                    self: currentUsername && String(account.username || '').toLowerCase() === currentUsername.toLowerCase()
                }))
                .filter(member => {
                    if (!member.id || seen.has(member.id)) return false;
                    seen.add(member.id);
                    return true;
                });
        }

        function getCurrentPresenceMember() {
            const members = getRegisteredCommunicationMembers();
            return members.find(member => member.self) || {
                id: currentUsername || currentUser?.username || currentUser?.name || 'current-user',
                name: currentUser?.name || currentUser?.username || 'Current User',
                username: currentUser?.username || currentUsername || '',
                role: getCurrentRoleLabel(),
                server: activeServer,
                status: 'online',
                self: true
            };
        }

        function loadVoicePresence() {
            try {
                const parsed = JSON.parse(localStorage.getItem(voicePresenceKey) || '{}');
                return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
            } catch (error) {
                console.error('Unable to load voice presence:', error);
                return {};
            }
        }

        function saveVoicePresence() {
            localStorage.setItem(voicePresenceKey, JSON.stringify(voicePresence));
        }

        function getVoiceRoomKey(server, roomId) {
            return `${server}:${roomId}`;
        }

        function removeCurrentVoicePresence() {
            const current = getCurrentPresenceMember();
            Object.keys(voicePresence).forEach(roomKey => {
                if (voicePresence[roomKey] && voicePresence[roomKey][current.id]) {
                    delete voicePresence[roomKey][current.id];
                    if (!Object.keys(voicePresence[roomKey]).length) delete voicePresence[roomKey];
                }
            });
        }

        function joinVoiceRoom(roomId) {
            const current = getCurrentPresenceMember();
            removeCurrentVoicePresence();
            const roomKey = getVoiceRoomKey(activeServer, roomId);
            voicePresence[roomKey] = {
                ...(voicePresence[roomKey] || {}),
                [current.id]: {
                    id: current.id,
                    name: current.name,
                    username: current.username,
                    role: current.role,
                    status: 'online',
                    joinedAt: new Date().toISOString()
                }
            };
            joinedVoiceRoom = roomId;
            saveVoicePresence();
        }

        function leaveVoiceRoom() {
            removeCurrentVoicePresence();
            joinedVoiceRoom = '';
            saveVoicePresence();
        }

        function getVoiceParticipants(server, roomId) {
            const registeredIds = new Set(getRegisteredCommunicationMembers().map(member => member.id));
            const room = voicePresence[getVoiceRoomKey(server, roomId)] || {};
            return Object.values(room)
                .filter(member => registeredIds.has(member.id))
                .sort((left, right) => String(left.name).localeCompare(String(right.name)));
        }

        function getJoinedVoiceRoomForServer(server) {
            const current = getCurrentPresenceMember();
            const roomPrefix = `${server}:`;
            const joinedKey = Object.keys(voicePresence).find(roomKey => roomKey.startsWith(roomPrefix) && voicePresence[roomKey]?.[current.id]);
            return joinedKey ? joinedKey.slice(roomPrefix.length) : '';
        }

        function seedMessages() {
            return [];
        }

        function normalizeCommunicationServerChannel(message) {
            const legacyServer = String(message.server || '').toLowerCase();
            const legacyChannel = String(message.channel || 'general').toLowerCase();
            if (legacyServer === 'ce' || legacyChannel === 'ce') return { server: 'coe', channel: 'ce' };
            if (legacyServer === 'ee' || legacyChannel === 'ee') return { server: 'coe', channel: 'ee' };
            if (legacyServer === 'coe' && serverConfig.coe.channels.some(item => item.id === legacyChannel)) {
                return { server: 'coe', channel: legacyChannel };
            }
            return { server: 'coe', channel: serverConfig.coe.channels.some(item => item.id === legacyChannel) ? legacyChannel : 'general' };
        }

        function normalizeMessage(message) {
            const normalizedTarget = normalizeCommunicationServerChannel(message);
            return {
                ...message,
                server: normalizedTarget.server,
                channel: normalizedTarget.channel,
                role: normalizeRole(message.role),
                status: message.status || (message.self ? 'online' : 'idle'),
                self: isMessageFromCurrent(message),
                reactions: Array.isArray(message.reactions) ? message.reactions : []
            };
        }

        function loadCommunicationMessages() {
            try {
                const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]');
                if (!Array.isArray(parsed)) return seedMessages();
                return parsed
                    .map(normalizeMessage)
                    .filter(message => !String(message.id || '').startsWith('seed-'))
                    .filter(message => !fakeCommunicationAuthors.has(message.author || ''));
            } catch (error) {
                console.error('Unable to load communication messages:', error);
                return seedMessages();
            }
        }

        let messages = loadCommunicationMessages();

        function saveCommunicationMessages() {
            localStorage.setItem(storageKey, JSON.stringify(messages.slice(-120)));
        }

        function formatCommTime(value) {
            const date = new Date(value);
            return Number.isNaN(date.getTime())
                ? 'Now'
                : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        function announcementToMessage(item) {
            return {
                id: `announcement-${item.id}`,
                server: 'coe',
                channel: 'announcements',
                author: item.createdBy || 'Faculty Desk',
                authorUsername: '',
                role: item.createdBy === 'Admin' ? 'Admin' : 'Faculty',
                status: 'online',
                body: `${item.title}: ${item.summary || item.details || 'New announcement posted.'}`,
                time: `${item.postedAt || new Date().toISOString().slice(0, 10)}T08:00:00`,
                pinned: Boolean(item.pinned || item.tag === 'Emergency'),
                reactions: [{ icon: getAnnouncementIcon(item.tag || 'General'), count: item.tag === 'Emergency' ? 12 : 4 }],
                announcement: true
            };
        }

        function getAnnouncementMessages() {
            const items = Array.isArray(announcements) ? announcements : [];
            return items.map(announcementToMessage);
        }

        function getAllCommunicationMessages() {
            return [...messages, ...getAnnouncementMessages()];
        }

        function getChannelUnreadCount(serverKey, channelId) {
            return getAllCommunicationMessages()
                .filter(item => item.server === serverKey && item.channel === channelId && !isMessageFromCurrent(item))
                .length;
        }

        function getVisibleMessages() {
            const query = (messageSearch?.value || '').trim().toLowerCase();
            return getAllCommunicationMessages()
                .filter(item => item.server === activeServer && item.channel === activeChannel)
                .filter(item => !query || `${item.author} ${item.role} ${item.body} ${item.attachmentLabel || ''}`.toLowerCase().includes(query))
                .sort((left, right) => new Date(left.time) - new Date(right.time));
        }

        function getPinnedMessages() {
            return getVisibleMessages().filter(item => item.pinned);
        }

        function getMembersForServer() {
            return getRegisteredCommunicationMembers()
                .sort((left, right) => {
                    if (left.self !== right.self) return left.self ? -1 : 1;
                    return left.name.localeCompare(right.name);
                });
        }

        function renderServers() {
            panel.querySelectorAll('[data-comm-server]').forEach(button => {
                const server = button.dataset.commServer;
                const unread = (serverConfig[server]?.channels || []).reduce((sum, channel) => sum + getChannelUnreadCount(server, channel.id), 0);
                button.classList.toggle('active', server === activeServer);
                const badge = button.querySelector('.discord-badge');
                if (badge) {
                    badge.textContent = String(unread);
                    badge.classList.toggle('is-zero', unread === 0);
                }
            });
        }

        function renderChannels() {
            const server = getCurrentServer();
            joinedVoiceRoom = getJoinedVoiceRoomForServer(activeServer);
            if (serverTitle) serverTitle.textContent = server.title;
            if (serverMeta) serverMeta.textContent = server.meta;

            if (channelList) {
                channelList.innerHTML = server.channels.map(channel => {
                    const unread = getChannelUnreadCount(activeServer, channel.id);
                    return `
                        <button type="button" class="discord-channel ${channel.id === activeChannel ? 'active' : ''}" data-comm-channel="${escapeHtml(channel.id)}">
                            <span class="material-icons">${escapeHtml(channel.icon)}</span>
                            <span class="discord-channel-copy">
                                <strong>${escapeHtml(channel.name)}</strong>
                                <small>${escapeHtml(channel.label || channel.topic || '')}</small>
                            </span>
                            ${unread ? `<em>${escapeHtml(String(unread))}</em>` : ''}
                        </button>
                    `;
                }).join('');
            }

            if (voiceRoomList) {
                voiceRoomList.innerHTML = server.voice.map(room => {
                    const participants = getVoiceParticipants(activeServer, room.id);
                    const participantMarkup = participants.length
                        ? `<div class="discord-room-people">${participants.map(member => `<span class="discord-room-person"><em>${escapeHtml(getInitials(member.name))}</em>${escapeHtml(member.name)}</span>`).join('')}</div>`
                        : '<div class="discord-room-empty">No one inside</div>';
                    return `
                        <button type="button" class="discord-room ${joinedVoiceRoom === room.id ? 'active' : ''}" data-comm-voice="${escapeHtml(room.id)}">
                            <span class="material-icons">volume_up</span>
                            <span>
                                <strong>${escapeHtml(room.name)}</strong>
                                <small>${participants.length ? `${participants.length} inside` : 'No one inside'}</small>
                                ${participantMarkup}
                            </span>
                            <i>${joinedVoiceRoom === room.id ? 'Leave' : (participants.length ? 'Live' : 'Join')}</i>
                        </button>
                    `;
                }).join('');
            }

            if (videoRoomList) {
                videoRoomList.innerHTML = server.video.map(room => `
                    <button type="button" class="discord-room discord-video-room ${joinedVideoRoom === room.id ? 'active' : ''}" data-comm-video="${escapeHtml(room.id)}">
                        <span class="material-icons">video_camera_front</span>
                        <span><strong>${escapeHtml(room.name)}</strong><small>${escapeHtml(room.detail)}</small></span>
                        <i>${escapeHtml(room.status)}</i>
                    </button>
                `).join('');
            }
        }

        function renderPinnedMessages() {
            const pinned = getPinnedMessages();
            if (pinCount) pinCount.textContent = String(pinned.length);
            if (!pinnedStrip) return;

            pinnedStrip.innerHTML = pinned.length
                ? pinned.slice(0, 3).map(item => `
                    <button type="button" class="discord-pin-card" data-comm-jump-message="${escapeHtml(item.id)}">
                        <span class="material-icons">push_pin</span>
                        <strong>${escapeHtml(item.author)}</strong>
                        <small>${escapeHtml(item.body)}</small>
                    </button>
                `).join('')
                : `
                    <div class="discord-pin-empty">
                        <span class="material-icons">push_pin</span>
                        <small>No pinned messages in this channel.</small>
                    </div>
                `;
        }

        function renderMessage(item) {
            const isMine = Boolean(item.self);
            const reactions = item.reactions && item.reactions.length
                ? item.reactions.map(reaction => `
                    <button type="button" class="discord-reaction" data-comm-react="${escapeHtml(item.id)}" data-reaction-icon="${escapeHtml(reaction.icon)}">
                        <span class="material-icons">${escapeHtml(reaction.icon)}</span>
                        <em>${escapeHtml(String(reaction.count || 0))}</em>
                    </button>
                `).join('')
                : `
                    <button type="button" class="discord-reaction" data-comm-react="${escapeHtml(item.id)}" data-reaction-icon="thumb_up">
                        <span class="material-icons">add_reaction</span>
                        <em>0</em>
                    </button>
                `;

            return `
                <article class="discord-message ${isMine ? 'is-mine' : ''} ${item.pinned ? 'is-pinned' : ''}" data-message-id="${escapeHtml(item.id)}">
                    <span class="discord-avatar status-${escapeHtml(item.status || 'online')}">${escapeHtml(getInitials(item.author))}</span>
                    <div class="discord-message-content">
                        <div class="discord-message-meta">
                            <strong>${escapeHtml(item.author || 'COE Member')}</strong>
                            <span class="discord-role role-${escapeHtml(String(item.role || 'student').toLowerCase())}">${escapeHtml(item.role || 'Student')}</span>
                            <time>${escapeHtml(formatCommTime(item.time))}</time>
                            <button type="button" class="discord-pin-toggle ${item.pinned ? 'active' : ''}" data-comm-pin="${escapeHtml(item.id)}" title="Pin message">
                                <span class="material-icons">push_pin</span>
                            </button>
                        </div>
                        ${item.replyText ? `<div class="discord-reply"><span class="material-icons">subdirectory_arrow_right</span>${escapeHtml(item.replyText)}</div>` : ''}
                        <p>${escapeHtml(item.body)}</p>
                        ${item.attachmentLabel ? `<div class="discord-attachment"><span class="material-icons">draft</span>${escapeHtml(item.attachmentLabel)}</div>` : ''}
                        <div class="discord-message-tools">
                            <div class="discord-reactions">${reactions}</div>
                            <button type="button" class="discord-reply-btn" data-comm-reply="${escapeHtml(item.id)}"><span class="material-icons">reply</span> Reply</button>
                        </div>
                    </div>
                </article>
            `;
        }

        function renderChat() {
            const channel = getCurrentChannel();
            const visibleMessages = getVisibleMessages();
            if (channelTitle) channelTitle.textContent = channel.name;
            if (channelTopic) channelTopic.textContent = channel.topic;
            if (channelIcon) channelIcon.textContent = channel.icon;
            if (chatInput) chatInput.placeholder = `Message #${channel.name}`;

            if (chatThread) {
                chatThread.innerHTML = visibleMessages.length
                    ? visibleMessages.map(renderMessage).join('')
                    : `
                        <div class="discord-empty-state">
                            <span class="material-icons">forum</span>
                            <strong>No messages found</strong>
                            <p>Try another search or start the conversation in #${escapeHtml(channel.name)}.</p>
                        </div>
                    `;
                chatThread.scrollTop = chatThread.scrollHeight;
            }
            renderPinnedMessages();
        }

        function setTypingIndicator(active) {
            if (!typingIndicator) return;
            typingIndicator.hidden = !active;
            if (typingText) {
                const displayName = currentUser?.name || currentUser?.username || 'You';
                typingText.textContent = active ? `${displayName} is typing...` : '';
            }
        }

        function renderMembers() {
            const members = getMembersForServer();
            const students = members.filter(member => member.role === 'Student').length;
            const faculty = members.filter(member => member.role === 'Faculty').length;
            const admins = members.filter(member => member.role === 'Admin' || member.role === 'Council').length;
            if (onlineCount) onlineCount.textContent = String(members.length);
            if (studentCount) studentCount.textContent = String(students);
            if (facultyCount) facultyCount.textContent = String(faculty);
            if (adminCount) adminCount.textContent = String(admins);
            if (!memberList) return;

            const roleOrder = ['Admin', 'Faculty', 'Council', 'Student'];
            const memberMarkup = roleOrder.map(role => {
                const group = members.filter(member => member.role === role);
                if (!group.length) return '';
                return `
                    <section class="discord-member-group">
                        <h3>${escapeHtml(role)} - ${group.length}</h3>
                        ${group.map(member => `
                            <article class="discord-member">
                                <span class="discord-avatar status-${escapeHtml(member.status || 'online')}">${escapeHtml(getInitials(member.name))}</span>
                                <div>
                                    <strong>${escapeHtml(member.self ? `${member.name} (You)` : member.name)}</strong>
                                    <small>${escapeHtml(role)} | ${escapeHtml(member.server.toUpperCase())} | ${escapeHtml(member.status || 'online')}</small>
                                </div>
                            </article>
                        `).join('')}
                    </section>
                `;
            }).join('');
            memberList.innerHTML = memberMarkup || `
                <div class="discord-member-empty">
                    <span class="material-icons">person_off</span>
                    <strong>No accounts yet</strong>
                    <small>Registered COE accounts will appear here once created.</small>
                </div>
            `;
        }

        function renderAll() {
            renderServers();
            renderChannels();
            renderChat();
            renderMembers();
        }

        function setMobileFocus(focus) {
            panel.querySelectorAll('[data-comm-mobile]').forEach(button => {
                button.classList.toggle('active', button.dataset.commMobile === focus);
            });
            workspace?.classList.remove('mobile-focus-servers', 'mobile-focus-channels', 'mobile-focus-chat', 'mobile-focus-members');
            workspace?.classList.add(`mobile-focus-${focus}`);
        }

        function switchServer(serverKey) {
            if (!serverConfig[serverKey]) return;
            activeServer = 'coe';
            setMobileFocus('chat');
            renderAll();
        }

        function switchChannel(channelKey) {
            if (!getCurrentServer().channels.some(channel => channel.id === channelKey)) return;
            activeChannel = channelKey;
            setMobileFocus('chat');
            renderAll();
        }

        function appendMessage(body, attachmentLabel = '') {
            const trimmed = String(body || '').trim();
            if (!trimmed && !attachmentLabel) return;
            messages.push({
                id: `msg-${Date.now()}-${Math.random().toString(16).slice(2)}`,
                server: activeServer,
                channel: activeChannel,
                author: currentUser?.name || currentUser?.username || 'COE Member',
                authorUsername: currentUsername || currentUser?.username || '',
                role: getCurrentRoleLabel(),
                status: 'online',
                body: trimmed || `Shared ${attachmentLabel}`,
                attachmentLabel,
                time: new Date().toISOString(),
                self: true,
                reactions: [{ icon: 'thumb_up', count: 0 }]
            });
            saveCommunicationMessages();
            addActivity(`Posted in ${getCurrentServer().short} #${getCurrentChannel().name}: "${(trimmed || attachmentLabel).slice(0, 48)}${(trimmed || attachmentLabel).length > 48 ? '...' : ''}"`, { type: 'communication' });
            renderAll();
        }

        panel.addEventListener('click', function (event) {
            const serverButton = event.target.closest('[data-comm-server]');
            if (serverButton) {
                switchServer(serverButton.dataset.commServer);
                return;
            }

            const channelButton = event.target.closest('[data-comm-channel]');
            if (channelButton) {
                switchChannel(channelButton.dataset.commChannel);
                return;
            }

            const voiceButton = event.target.closest('[data-comm-voice]');
            if (voiceButton) {
                const roomId = voiceButton.dataset.commVoice || '';
                const leavingCurrentRoom = joinedVoiceRoom === roomId;
                if (leavingCurrentRoom) {
                    leaveVoiceRoom();
                    addActivity(`Left voice channel: ${voiceButton.textContent.trim()}`, { type: 'communication' });
                } else {
                    joinVoiceRoom(roomId);
                    addActivity(`Joined voice channel: ${voiceButton.textContent.trim()}`, { type: 'communication' });
                }
                renderAll();
                return;
            }

            const videoButton = event.target.closest('[data-comm-video]');
            if (videoButton) {
                joinedVideoRoom = videoButton.dataset.commVideo || '';
                addActivity(`Opened video consultation room: ${videoButton.textContent.trim()}`, { type: 'communication' });
                renderChannels();
                return;
            }

            const pinButton = event.target.closest('[data-comm-pin]');
            if (pinButton) {
                const id = pinButton.dataset.commPin;
                const message = messages.find(item => item.id === id);
                if (message) {
                    message.pinned = !message.pinned;
                    saveCommunicationMessages();
                    renderAll();
                }
                return;
            }

            const reactionButton = event.target.closest('[data-comm-react]');
            if (reactionButton) {
                const id = reactionButton.dataset.commReact;
                const icon = reactionButton.dataset.reactionIcon || 'thumb_up';
                const message = messages.find(item => item.id === id);
                if (message) {
                    const reaction = (message.reactions || []).find(item => item.icon === icon);
                    if (reaction) reaction.count = Number(reaction.count || 0) + 1;
                    else message.reactions = [...(message.reactions || []), { icon, count: 1 }];
                    saveCommunicationMessages();
                    renderAll();
                }
                return;
            }

            const replyButton = event.target.closest('[data-comm-reply]');
            if (replyButton) {
                const id = replyButton.dataset.commReply;
                const message = getVisibleMessages().find(item => item.id === id);
                if (message && chatInput) {
                    chatInput.value = `Replying to ${message.author}: `;
                    chatInput.focus();
                }
                return;
            }

            const jumpButton = event.target.closest('[data-comm-jump-message]');
            if (jumpButton && chatThread) {
                const target = Array.from(chatThread.querySelectorAll('[data-message-id]')).find(item => item.dataset.messageId === jumpButton.dataset.commJumpMessage);
                target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                target?.classList.add('is-highlighted');
                setTimeout(() => target?.classList.remove('is-highlighted'), 1200);
                return;
            }

            if (event.target.closest('#comm-open-pins')) {
                pinnedStrip?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                return;
            }

            if (event.target.closest('#comm-open-members')) {
                setMobileFocus('members');
                return;
            }

            const mobileButton = event.target.closest('[data-comm-mobile]');
            if (mobileButton) {
                const focus = mobileButton.dataset.commMobile || 'chat';
                setMobileFocus(focus);
            }
        });

        chatForm?.addEventListener('submit', function (event) {
            event.preventDefault();
            appendMessage(chatInput?.value || '');
            if (chatInput) chatInput.value = '';
            setTypingIndicator(false);
        });

        messageSearch?.addEventListener('input', renderChat);

        chatInput?.addEventListener('input', function () {
            clearTimeout(typingTimer);
            const hasDraft = Boolean(this.value.trim());
            setTypingIndicator(hasDraft);
            if (hasDraft) {
                typingTimer = setTimeout(() => setTypingIndicator(false), 1600);
            }
        });

        emojiBtn?.addEventListener('click', function () {
            if (!chatInput) return;
            chatInput.value = `${chatInput.value} [reaction]`;
            chatInput.focus();
            chatInput.dispatchEvent(new Event('input'));
        });

        voiceMessageBtn?.addEventListener('click', function () {
            appendMessage('Sent a voice message.', 'Voice message - 0:12');
            setTypingIndicator(false);
        });

        fileInput?.addEventListener('change', function () {
            const file = this.files?.[0];
            if (!file) return;
            appendMessage('', file.name);
            this.value = '';
        });

        imageInput?.addEventListener('change', function () {
            const file = this.files?.[0];
            if (!file) return;
            appendMessage('', file.name);
            this.value = '';
        });

        window.refreshCommunicationAnnouncements = renderAll;
        saveCommunicationMessages();
        renderAll();
    }

    function loadScheduleItems() {
        try {
            return JSON.parse(localStorage.getItem(LOCAL_STORAGE_SCHEDULE) || '[]');
        } catch (error) {
            return [];
        }
    }

    function renderHomeUploadProgress() {
        if (!homeUploadProgressList || !homeProgressPanel) return;
        const uploads = isAdmin
            ? uploadedFiles.slice(-6).reverse()
            : uploadedFiles.filter(file => (file.ownerUsername || '').toLowerCase() === currentUsername.toLowerCase()).slice(-6).reverse();

        if (!uploads.length) {
            homeUploadProgressList.innerHTML = '<div class="empty-home-section">No submissions yet.</div>';
            return;
        }

        homeUploadProgressList.innerHTML = uploads.map(file => {
            const status = file.approved === false ? 'Pending' : (file.approved === 'rejected' ? 'Rejected' : 'Published');
            const statusClass = file.approved === false ? 'status-pending' : (file.approved === 'rejected' ? 'status-rejected' : 'status-published');
            return `
                <article class="course-card upload-card">
                    <div class="course-info">
                        <span class="course-tag ${statusClass}">${escapeHtml(status)}</span>
                        <h4>${escapeHtml(file.title || file.name || 'Uploaded Material')}</h4>
                        <p>${escapeHtml(file.lesson || file.subject || 'No lesson assigned')}</p>
                    </div>
                    <div class="course-meta">
                        <span>${escapeHtml(file.uploadedBy || file.ownerUsername || 'Unknown uploader')}</span>
                        <span>${escapeHtml(formatDate(file.uploadedAt || file.lastModified || new Date().toISOString()))}</span>
                    </div>
                </article>
            `;
        }).join('');
    }

    function getActiveUserCount() {
        return initStoredUsers().filter(user => ['STUDENT', 'FACULTY', 'ADMIN'].includes((user.role || '').toUpperCase())).length;
    }

    function getPendingUploads() {
        return uploadedFiles.filter(file => file.approved === false);
    }

    function getSubmissionCount() {
        return uploadedFiles.length;
    }

    function renderHomeReviewQueue() {
        if (!homeReviewPanel || !homeReviewQueueList) return;
        if (!isAdmin) {
            homeReviewPanel.style.display = 'none';
            return;
        }
        const pending = getPendingUploads().slice(-5).reverse();
        homeReviewPanel.style.display = '';
        if (!pending.length) {
            homeReviewQueueList.innerHTML = '<div class="empty-home-section">No pending upload reviews.</div>';
            return;
        }
        homeReviewQueueList.innerHTML = pending.map(file => `
            <article class="course-card review-card">
                <div class="course-info">
                    <span class="course-tag status-pending">Pending</span>
                    <h4>${escapeHtml(file.title || file.name || 'Uploaded Material')}</h4>
                    <p>${escapeHtml(file.lesson || file.subject || 'No lesson')}</p>
                    <div class="course-meta">
                        <span>${escapeHtml(file.uploadedBy || file.ownerUsername || 'Unknown')}</span>
                        <span>${escapeHtml(formatDate(file.uploadedAt || file.lastModified || new Date().toISOString()))}</span>
                    </div>
                </div>
                <div class="review-actions">
                    <button type="button" class="action-btn review-approve-btn" data-upload-id="${escapeHtml(file.id)}">Approve</button>
                    <button type="button" class="action-btn outline review-reject-btn" data-upload-id="${escapeHtml(file.id)}">Reject</button>
                </div>
            </article>
        `).join('');
        homeReviewQueueList.querySelectorAll('.review-approve-btn').forEach(button => {
            button.addEventListener('click', function () {
                approveUploadById(this.dataset.uploadId);
            });
        });
        homeReviewQueueList.querySelectorAll('.review-reject-btn').forEach(button => {
            button.addEventListener('click', function () {
                rejectUploadById(this.dataset.uploadId);
            });
        });
    }

    function approveUploadById(uploadId) {
        const file = uploadedFiles.find(item => item.id === uploadId);
        if (!file) return;
        file.approved = true;
        file.reviewNotes = file.reviewNotes || '';
        saveFiles();
        addActivity(`Approved upload: ${file.title || file.name}`);
        renderHomeUploadProgress();
        renderHomeReviewQueue();
        displayHomeDashboardStats();
        syncDashboardNotifications();
    }

    function rejectUploadById(uploadId) {
        const file = uploadedFiles.find(item => item.id === uploadId);
        if (!file) return;
        file.approved = 'rejected';
        file.reviewNotes = 'Rejected by admin for review.';
        saveFiles();
        addActivity(`Rejected upload: ${file.title || file.name}`);
        renderHomeUploadProgress();
        renderHomeReviewQueue();
        displayHomeDashboardStats();
        syncDashboardNotifications();
    }

    function renderHomeSchedule() {
        if (!homeSchedulePanel || !homeScheduleTimeline) return;
        const scheduleItems = loadScheduleItems();
        const showSchedule = Array.isArray(scheduleItems) && scheduleItems.length > 0;
        homeSchedulePanel.style.display = showSchedule ? '' : 'none';
        if (!showSchedule) return;
        if (homeScheduleBadge) {
            homeScheduleBadge.textContent = formatDate(new Date().toISOString());
        }
        homeScheduleTimeline.innerHTML = scheduleItems.map(item => `
            <article class="timeline-entry">
                <span class="timeline-time">${escapeHtml(item.time || '')}</span>
                <div class="timeline-content">
                    <strong>${escapeHtml(item.title || 'Scheduled Session')}</strong>
                    <span>${escapeHtml([item.location, item.course].filter(Boolean).join(' • '))}</span>
                </div>
            </article>
        `).join('');
    }

    function renderCalendarDashboard() {
        const heroDay = document.getElementById('calendar-hero-day');
        const heroDate = document.getElementById('calendar-hero-date');
        const totalEl = document.getElementById('calendar-total-events');
        const deadlineEl = document.getElementById('calendar-deadline-count');
        const scheduleEl = document.getElementById('calendar-schedule-count');
        const announcementEl = document.getElementById('calendar-announcement-count');
        const todayList = document.getElementById('calendar-today-list');
        const upcomingList = document.getElementById('calendar-upcoming-list');
        const monthGrid = document.getElementById('calendar-month-grid');
        if (!heroDay || !heroDate || !todayList || !upcomingList || !monthGrid) return;

        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const scheduleItems = loadScheduleItems();

        function parseCalendarDate(value, fallback = new Date()) {
            if (!value) return new Date(fallback);
            const raw = String(value);
            const date = raw.includes('T') ? new Date(raw) : new Date(`${raw}T00:00:00`);
            return Number.isNaN(date.getTime()) ? new Date(fallback) : date;
        }

        function eventDateKey(date) {
            const normalized = new Date(date);
            normalized.setHours(0, 0, 0, 0);
            return normalized.toISOString().slice(0, 10);
        }

        function formatCalendarDate(date) {
            return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
        }

        const deadlineEvents = homeTodos
            .filter(todo => !todo.completed && todo.dueDate)
            .map(todo => ({
                type: 'Deadline',
                icon: 'assignment_late',
                title: todo.text,
                detail: `${todo.priority || 'Normal'} priority`,
                date: parseCalendarDate(todo.dueDate),
                page: 'tasks'
            }));

        const scheduleEvents = scheduleItems.map(item => ({
            type: 'Schedule',
            icon: 'schedule',
            title: item.title || 'Scheduled Session',
            detail: [item.time, item.location, item.course].filter(Boolean).join(' | ') || 'Official schedule',
            date: parseCalendarDate(item.date || item.eventDate || item.start || new Date()),
            page: 'calendar'
        }));

        const announcementEvents = announcements.map(item => ({
            type: item.tag || 'Announcement',
            icon: getAnnouncementIcon(item.tag),
            title: item.title || 'Announcement',
            detail: [item.course, item.summary].filter(Boolean).join(' | '),
            date: parseCalendarDate(item.eventDate || item.postedAt),
            page: item.relatedPage || 'announcements'
        }));

        const events = [...deadlineEvents, ...scheduleEvents, ...announcementEvents]
            .sort((left, right) => left.date - right.date);

        const todayKey = eventDateKey(now);
        const todayEvents = events.filter(item => eventDateKey(item.date) === todayKey);
        const upcomingEvents = events
            .filter(item => item.date >= now)
            .slice(0, 8);

        heroDay.textContent = now.toLocaleDateString([], { weekday: 'long' });
        heroDate.textContent = now.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
        if (totalEl) totalEl.textContent = events.length;
        if (deadlineEl) deadlineEl.textContent = deadlineEvents.length;
        if (scheduleEl) scheduleEl.textContent = scheduleEvents.length;
        if (announcementEl) announcementEl.textContent = announcementEvents.length;

        function renderEvent(event) {
            return `
                <button type="button" class="calendar-event-item" data-page="${escapeHtml(event.page)}">
                    <span class="material-icons">${escapeHtml(event.icon)}</span>
                    <span>
                        <strong>${escapeHtml(event.title)}</strong>
                        <small>${escapeHtml(event.type)} | ${escapeHtml(formatCalendarDate(event.date))}${event.detail ? ` | ${escapeHtml(event.detail)}` : ''}</small>
                    </span>
                </button>
            `;
        }

        todayList.innerHTML = todayEvents.length
            ? todayEvents.map(renderEvent).join('')
            : '<p class="empty-home-section">No items today. Your schedule is clear.</p>';
        upcomingList.innerHTML = upcomingEvents.length
            ? upcomingEvents.map(renderEvent).join('')
            : '<p class="empty-home-section">No upcoming events yet.</p>';

        monthGrid.innerHTML = Array.from({ length: 14 }, (_, index) => {
            const date = new Date(now);
            date.setDate(now.getDate() + index);
            const count = events.filter(item => eventDateKey(item.date) === eventDateKey(date)).length;
            return `
                <div class="calendar-day-cell ${count ? 'has-events' : ''}">
                    <span>${escapeHtml(date.toLocaleDateString([], { weekday: 'short' }))}</span>
                    <strong>${date.getDate()}</strong>
                    <small>${count ? `${count} item${count === 1 ? '' : 's'}` : 'Clear'}</small>
                </div>
            `;
        }).join('');
    }

    function syncDashboardNotifications() {
        const notifications = loadNotifications();
        const scheduleItems = loadScheduleItems();
        const userUploads = uploadedFiles.filter(file => (file.ownerUsername || '').toLowerCase() === currentUsername.toLowerCase());
        const announcementCount = announcements.length;

        function ensureNotification(id, message) {
            const index = notifications.findIndex(item => item.id === id);
            if (index >= 0) {
                notifications[index].message = message;
                notifications[index].time = new Date().toISOString();
            } else {
                notifications.unshift({ id, message, time: new Date().toISOString(), read: false });
            }
        }

        function removeNotification(id) {
            const index = notifications.findIndex(item => item.id === id);
            if (index >= 0) {
                notifications.splice(index, 1);
            }
        }

        if (userUploads.length) {
            ensureNotification('notif-upload', `Track Progress: ${userUploads.length} upload${userUploads.length === 1 ? '' : 's'} available.`);
        } else {
            removeNotification('notif-upload');
        }

        if (Array.isArray(scheduleItems) && scheduleItems.length) {
            ensureNotification('notif-schedule', `Today’s Schedule announced (${scheduleItems.length} item${scheduleItems.length === 1 ? '' : 's'}).`);
        } else {
            removeNotification('notif-schedule');
        }

        if (announcementCount) {
            ensureNotification('notif-announcement', `${announcementCount} announcement${announcementCount === 1 ? '' : 's'} posted.`);
        } else {
            removeNotification('notif-announcement');
        }

        saveNotifications(notifications);
        renderNotificationBadges();
    }

    function displayHomeDashboardStats() {
        function readStoredArray(key) {
            try {
                const value = JSON.parse(localStorage.getItem(key) || '[]');
                return Array.isArray(value) ? value : [];
            } catch (error) {
                return [];
            }
        }

        const pendingTodos = homeTodos.filter(todo => !todo.completed).length;
        const completedTodos = homeTodos.filter(todo => todo.completed).length;
        const focusScore = homeTodos.length ? Math.round((completedTodos / homeTodos.length) * 100) : 0;
        const questionCount = readStoredArray('coeQAHubQuestions').length;
        const concernCount = readStoredArray('coeStudentVoiceConcerns').length;
        const activeDays = new Set(activityLog.map(item => {
            const date = item.time instanceof Date ? item.time : new Date(item.time);
            return Number.isNaN(date.getTime()) ? '' : date.toDateString();
        }).filter(Boolean)).size;
        const ceUploads = uploadedFiles.filter(file => file.discipline === 'CE').length;
        const eeUploads = uploadedFiles.filter(file => file.discipline === 'EE').length;
        const nextTodo = homeTodos.filter(todo => !todo.completed && todo.dueDate).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))[0];

        document.getElementById('home-pending-count')?.replaceChildren(document.createTextNode(String(pendingTodos)));
        document.getElementById('home-completed-count')?.replaceChildren(document.createTextNode(String(completedTodos)));
        document.getElementById('home-active-users-count')?.replaceChildren(document.createTextNode(String(getActiveUserCount())));
        document.getElementById('home-submissions-count')?.replaceChildren(document.createTextNode(String(homeTodos.length + uploadedFiles.length)));
        document.getElementById('home-material-count')?.replaceChildren(document.createTextNode(String(uploadedFiles.length)));
        document.getElementById('home-announcements-count')?.replaceChildren(document.createTextNode(String(announcements.length)));
        document.getElementById('home-active-days-count')?.replaceChildren(document.createTextNode(String(activeDays)));
        const focusEl = document.getElementById('home-focus-score');
        const metricProgressItems = document.querySelectorAll('.overview-metrics-grid .metric-progress');
        if (focusEl) focusEl.textContent = `${focusScore}%`;
        else if (metricProgressItems[0]) metricProgressItems[0].textContent = `Focus score ${focusScore}%`;
        const deadlineEl = document.getElementById('home-deadline-summary');
        const deadlineText = nextTodo ? `Next: ${formatDate(nextTodo.dueDate)}` : 'No upcoming deadlines';
        if (deadlineEl) deadlineEl.textContent = deadlineText;
        else if (metricProgressItems[1]) metricProgressItems[1].textContent = deadlineText;
        const libraryEl = document.getElementById('home-library-summary');
        const libraryText = `${uploadedFiles.length} material${uploadedFiles.length === 1 ? '' : 's'}`;
        if (libraryEl) libraryEl.textContent = libraryText;
        else if (metricProgressItems[2]) metricProgressItems[2].textContent = libraryText;
        const contributionEl = document.getElementById('home-contribution-summary');
        const contributionText = `${folders.length} folder${folders.length === 1 ? '' : 's'} | CE ${ceUploads} | EE ${eeUploads}`;
        if (contributionEl) contributionEl.textContent = contributionText;
        else if (metricProgressItems[3]) metricProgressItems[3].textContent = contributionText;

        document.getElementById('home-system-library-count')?.replaceChildren(document.createTextNode(String(uploadedFiles.length)));
        document.getElementById('home-system-qa-count')?.replaceChildren(document.createTextNode(String(questionCount)));
        document.getElementById('home-system-voice-count')?.replaceChildren(document.createTextNode(String(concernCount)));
        document.getElementById('home-system-task-count')?.replaceChildren(document.createTextNode(String(tasks.length)));
        document.getElementById('feature-library-count')?.replaceChildren(document.createTextNode(String(uploadedFiles.length)));
        document.getElementById('feature-qa-count')?.replaceChildren(document.createTextNode(String(questionCount)));
        document.getElementById('feature-voice-count')?.replaceChildren(document.createTextNode(String(concernCount)));
        document.getElementById('feature-account-count')?.replaceChildren(document.createTextNode(String(getActiveUserCount())));
        document.getElementById('analytics-preview-focus')?.replaceChildren(document.createTextNode(`${focusScore}%`));
        document.getElementById('analytics-preview-library')?.replaceChildren(document.createTextNode(String(uploadedFiles.length)));
        document.getElementById('analytics-preview-output')?.replaceChildren(document.createTextNode(String(tasks.length + uploadedFiles.length + questionCount + concernCount)));
        renderCommandCenter({
            pendingTodos,
            completedTodos,
            focusScore,
            questionCount,
            concernCount,
            nextTodo,
            announcementCount: announcements.length,
            materialCount: uploadedFiles.length
        });
        renderRoleWorkspace();
        renderSmartWorkspace({ focusScore, questionCount, concernCount, ceUploads, eeUploads });
    }

    function renderCommandCenter(stats = {}) {
        const focusScore = Number(stats.focusScore || 0);
        const pendingTodos = Number(stats.pendingTodos || 0);
        const materialCount = Number(stats.materialCount || 0);
        const questionCount = Number(stats.questionCount || 0);
        const announcementCount = Number(stats.announcementCount || 0);
        const nextTodo = stats.nextTodo;
        const titleEl = document.getElementById('command-center-title');
        const descriptionEl = document.getElementById('command-center-description');
        const focusEl = document.getElementById('command-focus-value');
        const progressFill = document.getElementById('command-progress-fill');
        const taskMeta = document.getElementById('command-task-meta');
        const libraryMeta = document.getElementById('command-library-meta');
        const qaMeta = document.getElementById('command-qa-meta');
        const announcementMeta = document.getElementById('command-announcement-meta');

        let title = 'Your COE dashboard is ready for today.';
        let description = 'Start with the most important item, then check materials, Q&A, and announcements.';

        if (pendingTodos > 0) {
            title = `${pendingTodos} task${pendingTodos === 1 ? '' : 's'} need attention.`;
            description = nextTodo
                ? `Closest deadline is ${formatDate(nextTodo.dueDate)}. Clear one priority item first.`
                : 'Open your task board and close the most important academic item first.';
        } else if (materialCount > 0) {
            title = 'Your study resources are organized.';
            description = 'Use the library, Q&A Hub, and announcements to keep learning momentum steady.';
        }

        if (currentRole === 'ADMIN') {
            title = 'Admin dashboard is ready.';
            description = 'Review accounts, announcements, analytics, and student submissions in one place.';
        } else if (currentRole === 'FACULTY') {
            title = 'Faculty workspace is ready.';
            description = 'Guide students through materials, answers, and official course updates.';
        }

        if (titleEl) titleEl.textContent = title;
        if (descriptionEl) descriptionEl.textContent = description;
        if (focusEl) focusEl.textContent = `${focusScore}%`;
        if (progressFill) progressFill.style.width = `${Math.min(100, Math.max(0, focusScore))}%`;
        if (taskMeta) taskMeta.textContent = pendingTodos ? `${pendingTodos} pending task${pendingTodos === 1 ? '' : 's'}` : 'No pending tasks';
        if (libraryMeta) libraryMeta.textContent = `${materialCount} material${materialCount === 1 ? '' : 's'} ready`;
        if (qaMeta) qaMeta.textContent = `${questionCount} question${questionCount === 1 ? '' : 's'} posted`;
        if (announcementMeta) announcementMeta.textContent = `${announcementCount} announcement${announcementCount === 1 ? '' : 's'}`;
    }

    function configureRoleAction(button, icon, label, pageKey) {
        if (!button) return;
        button.dataset.page = pageKey;
        const iconEl = button.querySelector('.material-icons');
        const labelEl = button.querySelector('span:not(.material-icons)');
        if (iconEl) iconEl.textContent = icon;
        if (labelEl) labelEl.textContent = label;
    }

    function renderRoleWorkspace() {
        const roleConfig = {
            ADMIN: {
                kicker: 'Admin View',
                title: 'Run the COE workspace with confidence.',
                description: 'Review activity, moderate student submissions, publish notices, and keep accounts organized.',
                actions: [
                    ['admin_panel_settings', 'Admin Center', 'admin'],
                    ['campaign', 'Publish Notice', 'announcements'],
                    ['leaderboard', 'Analytics', 'analytics']
                ]
            },
            FACULTY: {
                kicker: 'Faculty View',
                title: 'Guide learning materials and student support.',
                description: 'Keep library resources current, answer course questions, and monitor academic activity without extra clutter.',
                actions: [
                    ['auto_stories', 'Review Library', 'library'],
                    ['quiz', 'Answer Questions', 'qa-hub'],
                    ['calendar_month', 'Calendar', 'calendar']
                ]
            },
            STUDENT: {
                kicker: 'Student View',
                title: 'Stay on top of coursework and engineering resources.',
                description: 'Continue learning, ask for help, track tasks, and keep up with official COE announcements.',
                actions: [
                    ['library_books', 'Open Library', 'library'],
                    ['task_alt', 'Today\'s Tasks', 'tasks'],
                    ['record_voice_over', 'Student Voice', 'student-voice']
                ]
            }
        };
        const config = roleConfig[currentRole] || roleConfig.STUDENT;
        if (roleWorkspaceKicker) roleWorkspaceKicker.textContent = config.kicker;
        if (roleWorkspaceTitle) roleWorkspaceTitle.textContent = config.title;
        if (roleWorkspaceDescription) roleWorkspaceDescription.textContent = config.description;
        [roleActionPrimary, roleActionSecondary, roleActionTertiary].forEach((button, index) => {
            const [icon, label, page] = config.actions[index];
            configureRoleAction(button, icon, label, page);
        });
    }

    function renderSmartWorkspace(stats = {}) {
        const completedTodos = homeTodos.filter(todo => todo.completed).length;
        const computedFocusScore = homeTodos.length ? Math.round((completedTodos / homeTodos.length) * 100) : 0;
        const fallbackQuestionCount = (() => {
            try {
                const items = JSON.parse(localStorage.getItem('coeQAHubQuestions') || '[]');
                return Array.isArray(items) ? items.length : 0;
            } catch (error) {
                return 0;
            }
        })();
        const fallbackConcernCount = (() => {
            try {
                const items = JSON.parse(localStorage.getItem('coeStudentVoiceConcerns') || '[]');
                return Array.isArray(items) ? items.length : 0;
            } catch (error) {
                return 0;
            }
        })();
        const fallbackCeUploads = uploadedFiles.filter(file => file.discipline === 'CE').length;
        const fallbackEeUploads = uploadedFiles.filter(file => file.discipline === 'EE').length;
        const focusScore = typeof stats.focusScore === 'number' ? stats.focusScore : computedFocusScore;
        const questionCount = typeof stats.questionCount === 'number' ? stats.questionCount : fallbackQuestionCount;
        const concernCount = typeof stats.concernCount === 'number' ? stats.concernCount : fallbackConcernCount;
        const ceUploads = typeof stats.ceUploads === 'number' ? stats.ceUploads : fallbackCeUploads;
        const eeUploads = typeof stats.eeUploads === 'number' ? stats.eeUploads : fallbackEeUploads;
        const latestAnnouncement = announcements
            .slice()
            .sort((a, b) => new Date(b.postedAt || b.eventDate || 0) - new Date(a.postedAt || a.eventDate || 0))[0];
        const smartLibraryTitle = document.getElementById('smart-library-title');
        const smartLibraryDetail = document.getElementById('smart-library-detail');
        const smartAnnouncementTitle = document.getElementById('smart-announcement-title');
        const smartAnnouncementDetail = document.getElementById('smart-announcement-detail');
        const smartStateTitle = document.getElementById('smart-state-title');
        const smartStateDetail = document.getElementById('smart-state-detail');

        if (smartLibraryTitle) {
            smartLibraryTitle.textContent = uploadedFiles.length
                ? `${uploadedFiles.length} material${uploadedFiles.length === 1 ? '' : 's'} ready`
                : 'Browse COE materials';
        }
        if (smartLibraryDetail) {
            smartLibraryDetail.textContent = uploadedFiles.length
                ? `CE ${ceUploads} | EE ${eeUploads} across ${folders.length} folder${folders.length === 1 ? '' : 's'}.`
                : 'Upload or browse references, handouts, videos, and lessons for CE and EE.';
        }
        if (smartAnnouncementTitle) {
            smartAnnouncementTitle.textContent = latestAnnouncement
                ? latestAnnouncement.title
                : 'No urgent notices';
        }
        if (smartAnnouncementDetail) {
            smartAnnouncementDetail.textContent = latestAnnouncement
                ? `${latestAnnouncement.tag || 'General'} | ${latestAnnouncement.course || 'COE'} | Event ${formatDate(latestAnnouncement.eventDate || latestAnnouncement.postedAt)}`
                : 'Official updates will appear here as soon as they are posted.';
        }
        if (smartStateTitle) {
            smartStateTitle.textContent = 'Saved data loaded';
        }
        if (smartStateDetail) {
            smartStateDetail.textContent = `${focusScore}% focus, ${questionCount} Q&A posts, ${concernCount} student voice item${concernCount === 1 ? '' : 's'}.`;
        }
    }

    [announcementSearchInput, announcementTagFilter, announcementCourseFilter, announcementDateFilter, announcementSortSelect].forEach(control => {
        control?.addEventListener('input', renderAnnouncements);
        control?.addEventListener('change', renderAnnouncements);
    });
    announcementCouncilTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            announcementCouncilFilter = this.dataset.announcementCourseTab || 'all';
            announcementCouncilTabs.forEach(item => {
                item.classList.toggle('active', item === this);
            });
            renderAnnouncements();
        });
    });
    announcementCompactToggle?.addEventListener('click', function () {
        announcementsCompact = !announcementsCompact;
        this.classList.toggle('active', announcementsCompact);
        renderAnnouncements();
    });
    announcementAdminForm?.classList.toggle('hidden', !isAdmin);
    if (announcementEventDateInput) {
        announcementEventDateInput.value = new Date().toISOString().slice(0, 10);
    }
    announcementAdminForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!isAdmin) {
            alert('Only admins can publish announcements.');
            return;
        }
        const announcement = normalizeAnnouncement({
            id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title: announcementTitleInput?.value.trim(),
            tag: announcementTagInput?.value || 'General',
            course: announcementCourseInput?.value || 'CE/EE',
            postedAt: new Date().toISOString().slice(0, 10),
            eventDate: announcementEventDateInput?.value || new Date().toISOString().slice(0, 10),
            summary: announcementSummaryInput?.value.trim(),
            details: announcementDetailsInput?.value.trim(),
            relatedPage: announcementRelatedPageInput?.value || 'announcements',
            pinned: Boolean(announcementPinnedInput?.checked),
            createdBy: currentUser?.name || currentUser?.username || 'Admin'
        });
        announcements.unshift(announcement);
        saveAnnouncements();
        announcementAdminForm.reset();
        if (announcementEventDateInput) {
            announcementEventDateInput.value = new Date().toISOString().slice(0, 10);
        }
        renderAnnouncements();
    });
    homeAnnouncementsList?.addEventListener('click', handleAnnouncementAction);
    announcementsList?.addEventListener('click', handleAnnouncementAction);

    notificationButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            renderNotificationsDropdown(this);
        });
    });

    document.addEventListener('click', function () {
        const dd = document.getElementById('notifications-dropdown');
        if (dd) dd.style.display = 'none';
    });

    messagesButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            showPage('messages');
        });
    });

    // ensure badge initial state
    if (!localStorage.getItem(LOCAL_STORAGE_NOTIFICATIONS)) {
        saveNotifications([]);
    }
    renderNotificationBadges();

    document.addEventListener('click', function() {
        profileMenu?.classList.remove('active');
        document.getElementById('profile-dropdown-menu')?.classList.remove('active'); // Use direct ID for profileMenu
    });

    globalSearchInput?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim().toLowerCase();
            if (!query) return;
            const announcementMatch = announcements.some(item =>
                `${item.title} ${item.tag} ${item.course} ${item.summary} ${item.details}`.toLowerCase().includes(query)
            );
            if (announcementMatch) {
                showPage('announcements');
                if (announcementSearchInput) announcementSearchInput.value = query;
                renderAnnouncements();
                return;
            }
            showPage('library');
            if (librarySearchInput) {
                librarySearchInput.value = query;
                scheduleLibraryRender();
            }
        }
    });

    pageLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            const pageKey = this.getAttribute('data-page');
            if (pageKey) showPage(pageKey);
            setMobileSidebar(false);
        });
    });

    menuButtons.forEach(button => {
        button.addEventListener('click', function () {
            const pageKey = this.getAttribute('data-page');
            if (pageKey) showPage(pageKey);
        });
    });

    inlinePageButtons.forEach(button => {
        button.addEventListener('click', function () {
            const pageKey = this.getAttribute('data-page');
            if (pageKey) showPage(pageKey);
        });
    });

    document.querySelectorAll('.feature-suite-card[data-page]').forEach(card => {
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.addEventListener('click', function () {
            showPage(this.getAttribute('data-page'));
        });
        card.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                showPage(this.getAttribute('data-page'));
            }
        });
    });

    logoutBtn?.addEventListener('click', logoutCurrentUser);
    logoutCurrentBtn?.addEventListener('click', logoutCurrentUser);

    quickCreateFolderBtn?.addEventListener('click', function () {
        addFolderModal.style.display = 'block';
    });

    quickUploadFileBtn?.addEventListener('click', function () {
        if (currentFolderId && currentFolderId !== 'all' && typeof window.openLibraryUploadModal === 'function') {
            window.openLibraryUploadModal(currentFolderId);
            return;
        }
        // The currentFolderId is managed by enhanced-library.js
        // if (currentFolderId && currentFolderId !== 'all' && typeof window.openLibraryUploadModal === 'function') {
        //     window.openLibraryUploadModal(currentFolderId);
        //     return;
        // }
        if (folders.length === 0) {
            addFolderModal.style.display = 'block';
            addActivity('Opened folder creation because no folders exist yet.');
            return;
        }
        if (typeof window.openLibraryUploadModal === 'function') {
            window.openLibraryUploadModal();
            return;
        }
        showPage('library');
    });

    quickAddProblemBtn?.addEventListener('click', function () {
        showPage('tasks');
    });

    quickOpenLibraryBtn?.addEventListener('click', function () {
        showPage('library');
    });

    shortcutLibraryBtn?.addEventListener('click', function () {
        showPage('library');
    });
    shortcutUploadBtn?.addEventListener('click', function () {
        if (currentFolderId && currentFolderId !== 'all' && typeof window.openLibraryUploadModal === 'function') {
            window.openLibraryUploadModal(currentFolderId);
            return;
        }
        // The currentFolderId is managed by enhanced-library.js
        // if (currentFolderId && currentFolderId !== 'all' && typeof window.openLibraryUploadModal === 'function') {
        //     window.openLibraryUploadModal(currentFolderId);
        //     return;
        // }
        if (typeof window.openLibraryUploadModal === 'function') {
            window.openLibraryUploadModal();
            return;
        }
        showPage('library');
    });
    shortcutQaBtn?.addEventListener('click', function () {
        showPage('qa-hub');
    });
    shortcutVoiceBtn?.addEventListener('click', function () {
        showPage('student-voice');
    });
    shortcutAnnouncementsBtn?.addEventListener('click', function () {
        showPage('announcements');
    });
    shortcutAnalyticsBtn?.addEventListener('click', function () {
        showPage('analytics');
    });

    refreshDashboardBtn?.addEventListener('click', refreshDashboard);
    smartRefreshBtn?.addEventListener('click', refreshDashboard);

    // Enhanced library controls listeners
    librarySearchInput = librarySearchInput || document.getElementById('library-search-enhanced');
    librarySearchInput?.addEventListener('input', scheduleLibraryRender);
    libraryFilterType?.addEventListener('change', scheduleLibraryRender);
    libraryFilterYear?.addEventListener('change', scheduleLibraryRender);
    libraryFilterYear?.addEventListener('change', () => { window.enhancedLibrary.populateSubjectFilter(); scheduleLibraryRender(); }); // Call enhancedLibrary's populateSubjectFilter
    libraryFilterSubject?.addEventListener('change', scheduleLibraryRender);
    libraryFilterLesson?.addEventListener('change', scheduleLibraryRender);
    libraryFilterSort?.addEventListener('change', scheduleLibraryRender);
    // libraryFilterSort?.addEventListener('change', scheduleLibraryRender); // Handled by enhanced-library.js
    libraryDisciplineFilter?.addEventListener('change', scheduleLibraryRender);
    recentActivityList?.addEventListener('click', function (event) {
        const button = event.target.closest('.activity-view-btn');
        if (!button) return;

        const activityIndex = parseInt(button.getAttribute('data-activity-index'), 10);
        const activity = activityLog[activityIndex];
        if (activity?.taskId) {
            const taskIndex = findTaskIndexByActivity(activity);
            if (taskIndex >= 0) {
                openTaskPostModal(tasks[taskIndex].id, taskIndex);
                return;
            }
        } else {
            const fileIndex = activity?.fileId
                ? findUploadedFileIndex(activity.fileId)
                : (typeof activity?.fileIndex === 'number' ? activity.fileIndex : -1);
            if (fileIndex >= 0) {
                openFilePreviewModal(fileIndex);
                return;
            }
        }

        alert('This recent activity item is no longer available.');
    });

    themeToggleBtn?.addEventListener('click', toggleTheme);
    clearStorageBtn?.addEventListener('click', function () {
        if (confirm('Clear all saved app data? This will remove folders, uploads, tasks, activity, and registered accounts.')) {
            localStorage.clear();
            location.reload();
        }
    });
    profilePictureInput?.addEventListener('change', function () {
        if (!profilePictureName) return;
        const selectedFile = this.files?.[0];
        profilePictureName.textContent = selectedFile ? selectedFile.name : (currentUser?.profilePicture ? 'Current photo saved' : 'Keep current photo');

        if (selectedFile && settingsProfileAvatar) {
            const reader = new FileReader();
            reader.onload = function () {
                applyAvatarImage(settingsProfileAvatar, reader.result, '');
            };
            reader.readAsDataURL(selectedFile);
        } else {
            if (currentUser?.profilePicture) {
                applyAvatarImage(settingsProfileAvatar, currentUser.profilePicture, '');
            } else {
                applyAvatarImage(settingsProfileAvatar, '', currentUser?.name || currentUser?.username || 'Guest');
            }
        }
    });

    loadSavedTheme();
    setTopAccountPanel();
    populateProfileForm();
    hideAdminLinksIfNeeded();
    displayAdminLogs();
    
    // Removed old folder and library list listeners
    // foldersList?.addEventListener('click', ...);
    // function handleLibraryAction(event) { ... }
    // libraryList?.addEventListener('click', handleLibraryAction);
    // folderDetailList?.addEventListener('click', handleLibraryAction);

    // Legacy wrapper functions and removed duplicate library helpers have been cleaned up.
    // These are now handled by enhanced-library.js

    // Removed old bookmark functions
    // const LOCAL_STORAGE_BOOKMARKS = 'coeLibraryBookmarks';
    // let bookmarks = JSON.parse(localStorage.getItem(LOCAL_STORAGE_BOOKMARKS) || '[]');
    // function saveBookmarks() { ... }
    // function renderBookmarks() { ... }
    // function toggleBookmark(index) { ... }

    // Removed old folder list and detail section
    // const folders = [];
    // foldersList?.addEventListener('click', ...);
    // folderBackBtn.addEventListener('click', ...);
    // function openFolderDetail(folderIndex) { ... }
    // function renameFolder(folderIndex) { ... }

    // Removed old displayFolders
    // function displayFolders() { ... }

    // Removed old displayLibrary
    // function displayLibrary() { ... }

    // Removed old populateLibraryFilterOptions
    // function populateLibraryFilterOptions() { ... }

    // Removed old openFilePreviewModal
    // function openFilePreviewModal(fileIndex) { ... }

    // Removed old openEditFileModal
    // function openEditFileModal(fileIndex) { ... }

    // Removed old deleteUploadedFile
    // function deleteUploadedFile(fileIndex) { ... }

    // Removed old attachLibraryCardListeners
    // function attachLibraryCardListeners() { ... }

    // Removed old downloadLibraryFile
    // function downloadLibraryFile(index) { ... }

    // Removed old toggleFavoriteFile
    // function toggleFavoriteFile(index) { ... }

    // Removed old commentLibraryFile
    // function commentLibraryFile(index) { ... }

    // Removed old renderBookmarks
    // renderBookmarks();

    // Removed old loadSavedState for folders and bookmarks
    // if (savedFolders) { ... }
    // if (savedBookmarks) { ... }

    // Removed old clearLoadedState for folders
    // folders.length = 0;

    // Removed old saveFolders
    // function saveFolders() { ... }

    // Removed old refreshDashboard for folders and bookmarks
    // displayFolders();
    // populateLibraryUploadFolders();
    // displayLibrary();

    // Removed old addFolderForm submit listener
    // addFolderForm.addEventListener('submit', ...);

    // Removed old openFileUploadModal
    // function openFileUploadModal(folderIndex) { ... }

    // Removed duplicate broken openLibraryUploadModal block
    // window.openLibraryUploadModal = openLibraryUploadModal; // This is now the main function

    // Removed old uploadFileForm submit listener
    // uploadFileForm.addEventListener('submit', ...);

    // Removed old addFolderForm submit listener
    // addFolderForm.addEventListener('submit', ...);

    // Removed old profileForm, adminCreateAccountForm, uploadFileForm, libraryUploadPageForm, newProblemForm submit listeners
    // These will be re-added if they need to trigger displayMembers

    // Removed old displayRecentActivity (duplicate)
    // function displayRecentActivity() { ... }

    // Removed old loadSavedState (duplicate)
    // function loadSavedState() { ... }

    // Removed old uploadMaterialToLibrary (duplicate)
    // function uploadMaterialToLibrary({ folderIndex, folderId, course, subject, year, lessonName, file, onComplete }) { ... }

    // Removed old openFolderDetail (duplicate)
    // function openFolderDetail(folderIndex) { ... }

    // Removed old openFilePreviewModal (duplicate)
    // function openFilePreviewModal(fileIndex) { ... }

    // Removed old deleteUploadedFile (duplicate)
    // function deleteUploadedFile(fileIndex) { ... }

    // Removed old openTaskPostModal (duplicate)
    // function openTaskPostModal(taskId, fallbackIndex = null) { ... }

    // Removed old displayTaskSummary (duplicate)
    // function displayTaskSummary() { ... }

    // Removed old displayAdminLogs (duplicate)
    // function displayAdminLogs() { ... }

    // Removed old displayAccountList (duplicate)
    // function displayAccountList() { ... }

    // Removed old displayMembers (duplicate)
    // function displayMembers() { ... }

    // Initial folder, library, task summary, and home displays
    // loadSavedState(); // This is called at the end of DOMContentLoaded
    // displayFolders(); // Removed
    // populateLibraryUploadFolders(); // Called in refreshDashboard
    // displayLibrary(); // Removed, enhancedLibrary.displayMaterialCards is called
    // displayTaskSummary(); // Called in refreshDashboard
    // displayHomeTodos(); // Called in refreshDashboard
    // renderHomeUploadProgress(); // Called in refreshDashboard
    // renderHomeReviewQueue(); // Called in refreshDashboard
    // renderHomeSchedule(); // Called in refreshDashboard
    // syncDashboardNotifications(); // Called in refreshDashboard
    // displayMembers(); // Called in refreshDashboard
    // displayHomeDashboardStats(); // Called in refreshDashboard
    // renderAnnouncements(); // Called in refreshDashboard
    // displayAccountList(); // Called in refreshDashboard
    // showPage('home'); // Called in refreshDashboard

    // The following functions are now handled by enhanced-library.js or are no longer needed
    // const folders = []; // Removed
    // foldersList?.addEventListener('click', ...); // Removed
    // function handleLibraryAction(event) { ... } // Removed
    // libraryList?.addEventListener('click', handleLibraryAction); // Removed
    // folderDetailList?.addEventListener('click', handleLibraryAction); // Removed

    // The following functions are now handled by enhanced-library.js or are no longer needed
    // function displayFolders() { ... } // Removed
    // function displayLibrary() { ... } // Removed
    // function renameFolder(folderIndex) { ... } // Removed
    // function openFolderDetail(folderIndex) { ... } // Removed
    // function openFilePreviewModal(fileIndex) { ... } // Renamed to openFilePreviewModalFromScripts
    // function openEditFileModal(fileIndex) { ... } // Renamed to openEditFileModalFromScripts
    // function deleteUploadedFile(fileIndex) { ... } // Renamed to deleteUploadedFileFromScripts
    // function attachLibraryCardListeners() { ... } // Removed
    // function downloadLibraryFile(index) { ... } // Removed
    // function toggleFavoriteFile(index) { ... } // Removed
    // function commentLibraryFile(index) { ... } // Removed
    // function populateLibraryFilterOptions() { ... } // Removed
    // const LOCAL_STORAGE_BOOKMARKS = 'coeLibraryBookmarks'; // Removed
    // let bookmarks = JSON.parse(localStorage.getItem(LOCAL_STORAGE_BOOKMARKS) || '[]'); // Removed
    // function saveBookmarks() { ... } // Removed
    // function renderBookmarks() { ... } // Removed
    // function toggleBookmark(index) { ... } // Removed
    // renderBookmarks(); // Removed

    // The following are now handled by enhanced-library.js
    // librarySearchInput?.addEventListener('input', scheduleLibraryRender);
    // libraryFilterType?.addEventListener('change', scheduleLibraryRender);
    // libraryFilterYear?.addEventListener('change', scheduleLibraryRender);
    // libraryFilterSubject?.addEventListener('change', scheduleLibraryRender);
    // libraryFilterLesson?.addEventListener('change', scheduleLibraryRender);
    // libraryFilterTag?.addEventListener('change', scheduleLibraryRender);
    // libraryFilterSort?.addEventListener('change', scheduleLibraryRender);
    // libraryDisciplineFilter?.addEventListener('change', scheduleLibraryRender);

    // The following are now handled by enhanced-library.js
    // function populateLibraryUploadFolders() { ... }
    // function resolveLibraryUploadFolderIndex() { ... }
    // function uploadMaterialToLibrary({ folderIndex, course, subject, lessonName, file, onComplete }) { ... }
    // libraryUploadPageForm?.addEventListener('submit', ...);
    // addFolderForm.addEventListener('submit', ...); // This is a duplicate, the first one is kept.

    // The following are now handled by enhanced-library.js
    // function displayRecentActivity() { ... } // Removed duplicate
    // function loadSavedState() { ... } // Removed duplicate
    // function uploadMaterialToLibrary({ folderIndex, folderId, course, subject, year, lessonName, file, onComplete }) { ... } // Removed duplicate
    // function openFolderDetail(folderIndex) { ... } // Removed duplicate
    // function openFilePreviewModal(fileIndex) { ... } // Removed duplicate
    // function deleteUploadedFile(fileIndex) { ... } // Removed duplicate
    // function openTaskPostModal(taskId, fallbackIndex = null) { ... } // Removed duplicate
    // function displayTaskSummary() { ... } // Removed duplicate
    // function displayAdminLogs() { ... } // Removed duplicate
    // function displayAccountList() { ... } // Removed duplicate
    // function displayMembers() { ... } // Removed duplicate

    // Initial rendering is handled once at the end of DOMContentLoaded.
    // Call enhancedLibrary's initial population functions
    if (window.enhancedLibrary) {
        window.enhancedLibrary.populateLibraryFolderTree();
        window.enhancedLibrary.populateYearFilter();
        window.enhancedLibrary.populateTypeFilter();
        window.enhancedLibrary.displayMaterialCards('all'); // Display all materials initially
        window.enhancedLibrary.updateBookmarksList();
        window.enhancedLibrary.updateLibraryStats();
    }






































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































    function handleTodoToggle(event) {
        const input = event.target.closest('.todo-item-label input');
        if (!input) return;

        const index = parseInt(input.getAttribute('data-index'), 10);
        if (Number.isNaN(index) || !homeTodos[index]) return;

        homeTodos[index].completed = input.checked;
        saveHomeTodos();
        displayHomeTodos();
    }

    function handleTodoDelete(event) {
        const button = event.target.closest('.todo-delete-btn');
        if (!button) return;

        const index = parseInt(button.getAttribute('data-index'), 10);
        if (Number.isNaN(index) || !homeTodos[index]) return;

        homeTodos.splice(index, 1);
        saveHomeTodos();
        displayHomeTodos();
    }

    homeTodoList?.addEventListener('change', handleTodoToggle);
    homeCompletedList?.addEventListener('change', handleTodoToggle);
    homeTodoList?.addEventListener('click', handleTodoDelete);
    homeCompletedList?.addEventListener('click', handleTodoDelete);

    taskSummaryCards?.addEventListener('click', function (event) {
        const viewButton = event.target.closest('.task-view-btn');
        if (viewButton) {
            const taskId = viewButton.getAttribute('data-task-id');
            const taskIndex = parseInt(viewButton.getAttribute('data-index'), 10);
            if (taskId) {
                openTaskPostModal(taskId, taskIndex);
            }
            return;
        }

        const deleteButton = event.target.closest('.task-delete-btn');
        if (deleteButton) {
            const index = parseInt(deleteButton.getAttribute('data-index'), 10);
            if (!Number.isNaN(index)) {
                removeTaskAtIndex(index);
            }
        }
    });

    accountListContainer?.addEventListener('click', function (event) {
        const toggleButton = event.target.closest('.account-role-toggle-btn');
        if (toggleButton) {
            const username = toggleButton.getAttribute('data-username');
            const nextRole = toggleButton.getAttribute('data-next-role');
            if (username && nextRole) {
                updateStoredUserRole(username, nextRole);
            }
            return;
        }

        const deleteButton = event.target.closest('.account-delete-btn');
        if (!deleteButton) return;

        const username = deleteButton.getAttribute('data-username');
        if (!username) return;

        const users = getStoredUsers();
        const role = (users.find(user => user.username.toLowerCase() === username.toLowerCase()) || {}).role || 'STUDENT';
        const adminUsers = users.filter(user => (user.role || user.type || 'STUDENT').toUpperCase() === 'ADMIN');
        if (role.toUpperCase() === 'ADMIN' && adminUsers.length <= 1) {
            alert('Cannot remove the last admin account.');
            return;
        }

        if (confirm(`Delete account ${username}?`)) {
            deleteStoredUser(username);
        }
    });

    function renderAdminAnalytics() {
        if (!adminAnalyticsGrid) return;

        const files = JSON.parse(localStorage.getItem(LOCAL_STORAGE_FILES) || '[]');
        const activityItems = JSON.parse(localStorage.getItem(LOCAL_STORAGE_ACTIVITY) || '[]');

        const uploadsByYear = files.reduce((acc, file) => {
            const year = file.year || 'Unassigned';
            acc[year] = (acc[year] || 0) + 1;
            return acc;
        }, {});

        const uploadsByType = files.reduce((acc, file) => {
            const type = file.materialCategory || file.displayType || file.type || 'Other';
            acc[type] = (acc[type] || 0) + 1;
            return acc;
        }, {});

        const uploaders = files.reduce((acc, file) => {
            const uploader = file.uploadedBy || file.ownerUsername || 'Unknown';
            acc[uploader] = (acc[uploader] || 0) + 1;
            return acc;
        }, {});

        const topUploaders = Object.entries(uploaders)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4);

        const recentLessons = Array.from(new Set(files
            .filter(file => file.lesson)
            .sort((a, b) => new Date(b.uploadedAt || b.lastModified) - new Date(a.uploadedAt || a.lastModified))
            .slice(0, 8)
            .map(file => file.lesson)))
            .slice(0, 5);

        const now = new Date();
        const weeklyTrend = Array.from({ length: 4 }, (_, index) => {
            const weekStart = new Date(now);
            weekStart.setDate(now.getDate() - (7 * index));
            const weekEnd = new Date(weekStart);
            weekEnd.setDate(weekStart.getDate() + 6);
            const label = `${weekStart.getMonth() + 1}/${weekStart.getDate()}`;
            const count = files.filter(file => {
                const date = new Date(file.uploadedAt || file.lastModified);
                return date >= weekStart && date <= weekEnd;
            }).length;
            return { label, count };
        }).reverse();

        const monthlyTrend = Array.from({ length: 6 }, (_, index) => {
            const month = new Date(now.getFullYear(), now.getMonth() - index, 1);
            const label = month.toLocaleString('default', { month: 'short' });
            const count = files.filter(file => {
                const date = new Date(file.uploadedAt || file.lastModified);
                return date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
            }).length;
            return { label, count };
        }).reverse();

        const totalUploads = files.length;
        const totalActivity = activityItems.length;

        adminAnalyticsGrid.innerHTML = `
            <div class="analytics-row-top">
                <div class="stat-bubble">
                    <span class="material-icons" style="color:#2563eb">cloud_upload</span>
                    <div>
                        <strong>${totalUploads}</strong>
                        <small>Total Uploads</small>
                    </div>
                </div>
                <div class="stat-bubble">
                    <span class="material-icons" style="color:#9333ea">people</span>
                    <div>
                        <strong>${topUploaders.length}</strong>
                        <small>Active Uploaders</small>
                    </div>
                </div>
                <div class="stat-bubble">
                    <span class="material-icons" style="color:#0ea5e9">schedule</span>
                    <div>
                        <strong>${monthlyTrend.reduce((sum, month) => sum + month.count, 0)}</strong>
                        <small>Last 6 Months</small>
                    </div>
                </div>
                <div class="stat-bubble">
                    <span class="material-icons" style="color:#14b8a6">folder</span>
                    <div>
                        <strong>${Object.keys(uploadsByType).length}</strong>
                        <small>Material Categories</small>
                    </div>
                </div>
            </div>
            <div class="analytics-row-bars">
                <div class="analytics-progress-item">
                    <div class="progress-meta">
                        <span>Uploads by Year</span>
                        <strong>${Object.values(uploadsByYear).reduce((sum, count) => sum + count, 0)}</strong>
                    </div>
                    <div class="analytics-list">
                        ${Object.entries(uploadsByYear).map(([year, count]) => `<div class="analytics-list-item"><span>${escapeHtml(year)}</span><strong>${count}</strong></div>`).join('')}
                    </div>
                </div>
                <div class="analytics-progress-item">
                    <div class="progress-meta">
                        <span>Uploads by Type</span>
                        <strong>${Object.values(uploadsByType).reduce((sum, count) => sum + count, 0)}</strong>
                    </div>
                    <div class="analytics-list">
                        ${Object.entries(uploadsByType).map(([type, count]) => `<div class="analytics-list-item"><span>${escapeHtml(type)}</span><strong>${count}</strong></div>`).join('')}
                    </div>
                </div>
            </div>
            <div class="analytics-row-insights">
                <div class="insight-col">
                    <h4><span class="material-icons">star</span> Most Active Uploaders</h4>
                    <ul class="admin-insight-list">
                        ${topUploaders.length ? topUploaders.map(([u, count]) => `<li><span>${escapeHtml(u)}</span><strong>${count}</strong></li>`).join('') : '<li>No uploader activity</li>'}
                    </ul>
                </div>
                <div class="insight-col">
                    <h4><span class="material-icons">menu_book</span> Recent Lessons</h4>
                    <ul class="admin-insight-list">
                        ${recentLessons.length ? recentLessons.map(lesson => `<li><span>${escapeHtml(lesson)}</span></li>`).join('') : '<li>No recent lessons</li>'}
                    </ul>
                </div>
            </div>
            <div class="analytics-extra">
                <div class="extra-col">
                    <h4>Upload Trends (Weeks)</h4>
                    <div class="trend-list">
                        ${weeklyTrend.map(item => `<div class="trend-step"><span>${escapeHtml(item.label)}</span><strong>${item.count}</strong></div>`).join('')}
                    </div>
                </div>
                <div class="extra-col">
                    <h4>Upload Trends (Months)</h4>
                    <div class="trend-list">
                        ${monthlyTrend.map(item => `<div class="trend-step"><span>${escapeHtml(item.label)}</span><strong>${item.count}</strong></div>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    window.refreshAdminDashboard = refreshAdminDashboard;

    function scheduleLibraryRender() {
        if (libraryRenderTimer) {
            clearTimeout(libraryRenderTimer);
        }

        libraryRenderTimer = setTimeout(function () {
            if (window.enhancedLibrary?.displayMaterialCards) {
                window.enhancedLibrary.displayMaterialCards(window.currentFolderId || 'all');
            } else {
                displayLibrary();
            }
            libraryRenderTimer = null;
        }, LIBRARY_RENDER_DELAY_MS);
    }

    function normalizeFolderName(value) {
        return String(value || '').trim().replace(/\s+/g, ' ');
    }

    function findFolderIndexByName(name, excludedIndex = -1) {
        return folders.findIndex(function (folder, index) {
            return index !== excludedIndex && normalizeFolderName(folder.name).toLowerCase() === name.toLowerCase();
        });
    }

    function getSafeDriveUrl(value) {
        try {
            const parsedUrl = new URL(String(value || ''));
            const hostname = parsedUrl.hostname.toLowerCase();
            const isSafeHost = hostname === 'drive.google.com' || hostname === 'docs.google.com';
            const isSafeProtocol = parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:';
            return isSafeHost && isSafeProtocol ? parsedUrl.toString() : '';
        } catch (error) {
            return '';
        }
    }

    function isSafeImageSource(value) {
        return /^(data:image\/[a-z0-9.+-]+;base64,|https?:\/\/)/i.test(String(value || ''));
    }

    function getLibraryFilters() {
        return {
            query: librarySearchInput ? librarySearchInput.value.trim().toLowerCase() : '',
            type: libraryFilterType ? libraryFilterType.value : '',
            year: libraryFilterYear ? libraryFilterYear.value : '',
            subject: libraryFilterSubject ? libraryFilterSubject.value.trim() : '',
            lesson: libraryFilterLesson ? libraryFilterLesson.value.trim() : '',
            tag: libraryFilterTag ? libraryFilterTag.value : '',
            sort: libraryFilterSort ? libraryFilterSort.value : 'recent',
            discipline: libraryDisciplineFilter ? libraryDisciplineFilter.value : 'All'
        };
    }

    function getLibraryPreviewText(uploaded) {
        if (uploaded.previewType === 'image') {
            return 'Image preview available in Review.';
        }

        if (uploaded.previewType === 'link') {
            return 'Google Drive link available in Review.';
        }

        const rawContent = String(uploaded.content || '').trim();
        if (!rawContent || rawContent === 'Preview not available for this file type.') {
            return 'Preview not available for this file type.';
        }

        return `${rawContent.slice(0, 120)}${rawContent.length > 120 ? '...' : ''}`;
    }

    function getFileIcon(uploaded) {
        const type = String(uploaded.materialCategory || uploaded.displayType || uploaded.type || '').toLowerCase();
        if (type.includes('video')) return 'play_circle';
        if (type.includes('pdf')) return 'picture_as_pdf';
        if (type.includes('image')) return 'image';
        if (type.includes('link')) return 'link';
        if (type.includes('lesson')) return 'menu_book';
        if (type.includes('handout') || type.includes('reference')) return 'description';
        return 'insert_drive_file';
    }

    function canManageUploadedFile(file) {
        const ownerUsername = String(file?.ownerUsername || '').toLowerCase();
        return isAdmin || Boolean(ownerUsername && ownerUsername === currentUsername.toLowerCase());
    }

    function renderLibraryCard(uploaded) {
        const folderName = folders[uploaded.folderIndex] ? folders[uploaded.folderIndex].name : (uploaded.folderName || 'Unknown');
        const previewText = getLibraryPreviewText(uploaded);
        const commentCount = Array.isArray(uploaded.comments) ? uploaded.comments.length : 0;
        const favoriteClass = uploaded.favorite ? 'favorite-active' : '';
        const ownerActions = canManageUploadedFile(uploaded)
            ? `<button class="edit-file-btn" data-index="${uploaded.sourceIndex}">Edit</button><button class="delete-file-btn" data-index="${uploaded.sourceIndex}">Delete</button>`
            : '';

        return `
            <div class="library-card">
                <div class="library-card-icon">
                    <span class="material-icons">${getFileIcon(uploaded)}</span>
                </div>
                <div class="library-card-info">
                    <div class="library-card-top">
                        <h3>${escapeHtml(uploaded.title || uploaded.name || 'Untitled File')}</h3>
                        <span class="library-file-badge">${escapeHtml(uploaded.materialCategory || uploaded.displayType || uploaded.type || 'Material')}</span>
                    </div>
                    <p class="library-card-description">${escapeHtml(uploaded.description || uploaded.summary || 'No description provided.')}</p>
                    <div class="library-card-meta">
                        <span>${escapeHtml(uploaded.uploadedBy || uploaded.ownerUsername || 'Unknown')}</span>
                        <span>${escapeHtml(formatDate(uploaded.uploadedAt || uploaded.lastModified || new Date().toISOString()))}</span>
                        <span>${escapeHtml(uploaded.lesson || 'General')}</span>
                    </div>
                </div>
                <div class="library-card-actions">
                    <button class="view-file-btn" data-index="${uploaded.sourceIndex}">View</button>
                    <button class="download-file-btn" data-index="${uploaded.sourceIndex}">Download</button>
                    <button class="favorite-file-btn ${favoriteClass}" data-index="${uploaded.sourceIndex}">${uploaded.favorite ? '★ Favorited' : '☆ Favorite'}</button>
                    <button class="comment-file-btn" data-index="${uploaded.sourceIndex}">Comment${commentCount ? ' (' + commentCount + ')' : ''}</button>
                    ${ownerActions}
                </div>
            </div>
        `;
    }

    function displayFolders() {
        if (!foldersList) return;

        if (!folders.length) {
            foldersList.innerHTML = '<p class="empty-folder-detail">No folders yet. Create one to organize uploads.</p>';
            return;
        }

        foldersList.innerHTML = folders.map(function (folder, index) {
            return `
                <div class="folder-card">
                    <div class="folder-card-info">
                        <h3>${escapeHtml(folder.name)}</h3>
                    </div>
                    <div class="folder-card-actions">
                        <button class="view-folder-btn" data-index="${index}">Open Folder</button>
                        <button class="upload-file-btn" data-index="${index}">Upload File</button>
                        <button class="rename-folder-btn" data-index="${index}">Rename</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function displayLibrary() {
        if (!libraryList) return;
        if (window.enhancedLibrary?.displayMaterialCards) {
            window.enhancedLibrary.displayMaterialCards(window.currentFolderId || 'all');
            window.enhancedLibrary.updateLibraryStats?.();
            return;
        }

        const filters = getLibraryFilters();
        const { query, type, year, subject, lesson, tag, sort, discipline } = filters;
        populateLibraryFilterOptions();

        const filteredFiles = uploadedFiles
            .map(function (file, index) {
                return { ...file, sourceIndex: index };
            })
            .filter(function (file) {
                const matchesDiscipline = !discipline || discipline === 'All' || file.discipline === discipline;
                const normalizedType = String(file.materialCategory || file.type || file.displayType || '').toLowerCase();
                const matchesType = !type || type === '' || normalizedType.includes(String(type || '').toLowerCase());
                const matchesYear = !year || year === '' || String(file.year || '').toLowerCase().includes(String(year || '').toLowerCase());
                const matchesSubject = !subject || subject === '' || (file.subject || '').toLowerCase().includes(subject.toLowerCase());
                const matchesLesson = !lesson || lesson === '' || (file.lesson || '').toLowerCase().includes(lesson.toLowerCase());
                const matchesTag = !tag || tag === '' || Array.isArray(file.tags) && file.tags.some(t => t.toLowerCase() === tag.toLowerCase());
                const searchable = `${file.title || file.name || ''} ${file.uploadedBy || file.ownerUsername || ''} ${file.discipline || ''} ${file.lesson || ''} ${file.type || ''} ${file.subject || ''} ${Array.isArray(file.tags) ? file.tags.join(' ') : ''}`.toLowerCase();
                const matchesQuery = !query || searchable.includes(query);
                return matchesDiscipline && matchesType && matchesYear && matchesSubject && matchesLesson && matchesTag && matchesQuery;
            })
            .sort(function (left, right) {
                if (sort === 'recent') {
                    return (new Date(right.uploadedAt || right.lastModified) - new Date(left.uploadedAt || left.lastModified));
                }
                if (sort === 'oldest') {
                    return (new Date(left.uploadedAt || left.lastModified) - new Date(right.uploadedAt || right.lastModified));
                }
                if (sort === 'mostviewed') {
                    return (Number(right.views || 0) - Number(left.views || 0));
                }
                if (sort === 'uploader') {
                    return String(right.uploadedBy || right.ownerUsername || '').localeCompare(String(left.uploadedBy || left.ownerUsername || ''));
                }
                if (sort === 'name') {
                    return String(left.title || left.name || '').localeCompare(String(right.title || right.name || ''));
                }
                return `${left.discipline || ''}${left.lesson || ''}${left.title || left.name || ''}`.localeCompare(`${right.discipline || ''}${right.lesson || ''}${right.title || right.name || ''}`);
            });

        if (libraryTotalCount) {
            libraryTotalCount.textContent = String(filteredFiles.length);
        }
        if (libraryVideoCount) {
            libraryVideoCount.textContent = String(filteredFiles.filter(file => (file.type || '').toLowerCase().includes('video')).length);
        }
        if (libraryPdfCount) {
            libraryPdfCount.textContent = String(filteredFiles.filter(file => (file.type || '').toLowerCase().includes('pdf') || (file.type || '').toLowerCase().includes('handout')).length);
        }
        if (libraryDownloadCount) {
            libraryDownloadCount.textContent = String(filteredFiles.reduce((sum, file) => sum + (Number(file.downloads) || 0), 0));
        }
        if (libraryCompletedCount) {
            libraryCompletedCount.textContent = String(filteredFiles.filter(file => file.completed).length);
        }

        if (!filteredFiles.length) {
            libraryList.innerHTML = '<p class="empty-library">No files match your search or filter.</p>';
            return;
        }

        const groupedByCourse = filteredFiles.reduce(function (accumulator, file) {
            const courseKey = file.discipline || 'Unassigned';
            const lessonKey = file.lesson || 'General';

            if (!accumulator[courseKey]) {
                accumulator[courseKey] = {};
            }

            if (!accumulator[courseKey][lessonKey]) {
                accumulator[courseKey][lessonKey] = [];
            }

            accumulator[courseKey][lessonKey].push(file);
            return accumulator;
        }, {});

        libraryList.innerHTML = Object.keys(groupedByCourse).sort().map(function (courseKey) {
            const lessons = groupedByCourse[courseKey];
            const lessonMarkup = Object.keys(lessons).sort().map(function (lessonKey) {
                const cards = lessons[lessonKey].map(renderLibraryCard).join('');
                return `
                    <div class="library-lesson-group">
                        <div class="library-lesson-header">
                            <span class="material-icons">menu_book</span>
                            <h4>${escapeHtml(lessonKey)}</h4>
                        </div>
                        <div class="library-list">${cards}</div>
                    </div>
                `;
            }).join('');

            return `
                <section class="library-course-group">
                    <div class="library-course-header">
                        <div class="library-course-folder">
                            <span class="material-icons">folder</span>
                            <div>
                                <h3>${escapeHtml(courseKey)} Folder</h3>
                                <p>${Object.values(lessons).flat().length} material(s)</p>
                            </div>
                        </div>
                    </div>
                    ${lessonMarkup}
                </section>
            `;
        }).join('');
        attachLibraryCardListeners();
    }

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatFileSize(size) {
        const normalizedSize = Number(size) || 0;
        return `${Math.max(1, Math.round(normalizedSize / 1024))} KB`;
    }

    function renameFolder(folderIndex) {
        const folder = folders[folderIndex];
        if (!folder) return;

        const nextName = prompt('Enter a new folder name', folder.name);
        if (!nextName) return;

        const trimmedName = normalizeFolderName(nextName);
        if (!trimmedName) {
            alert('Folder name cannot be empty.');
            return;
        }

        if (findFolderIndexByName(trimmedName, folderIndex) >= 0) {
            alert('A folder with that name already exists.');
            return;
        }

        folder.name = trimmedName;
        saveFolders();
        displayFolders();
        populateLibraryUploadFolders();
        displayLibrary();
        if (currentFolderIndex === folderIndex && !folderDetailSection.classList.contains('hidden')) {
            openFolderDetail(folderIndex);
        }
        addActivity(`Renamed folder to ${trimmedName}`);
    }

    function scheduleActivitySave() {
        if (activitySaveTimer) {
            clearTimeout(activitySaveTimer);
        }
        activitySaveTimer = setTimeout(function () {
            localStorage.setItem(LOCAL_STORAGE_ACTIVITY, JSON.stringify(activityLog));
            activitySaveTimer = null;
        }, 120);
    }

    function addActivity(message, metadata = {}) {
        activityLog.unshift({ message, time: new Date(), ...metadata });
        if (activityLog.length > MAX_ACTIVITY_ITEMS) {
            activityLog.length = MAX_ACTIVITY_ITEMS;
        }
        scheduleActivitySave();
        displayRecentActivity();
    }
    window.addActivity = addActivity;

    function getAccountEvents() {
        try {
            const events = JSON.parse(localStorage.getItem(LOCAL_STORAGE_ACCOUNT_EVENTS) || '[]');
            return Array.isArray(events) ? events : [];
        } catch (error) {
            console.error('Unable to parse account events:', error);
            return [];
        }
    }

    function saveAccountEvents(events) {
        localStorage.setItem(LOCAL_STORAGE_ACCOUNT_EVENTS, JSON.stringify((events || []).slice(0, 80)));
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
        displayAdminLogs();
    }

    function displayRecentActivity() {
        if (!recentActivityList) return;

        recentActivityList.innerHTML = '';
        if (activityLog.length === 0) {
            recentActivityList.innerHTML = '<p class="empty-activity">No activity yet. Start by adding tasks or uploading material.</p>';
            return;
        }

        const taskIds = new Set(tasks.map(task => task.id));
        recentActivityList.innerHTML = activityLog.map((item, index) => {
            const canViewTask = item.type === 'task'
                ? findTaskIndexByActivity(item) >= 0
                : Boolean(item.taskId && taskIds.has(item.taskId));
            const canViewFile = item.fileId
                ? findUploadedFileIndex(item.fileId) >= 0
                : (typeof item.fileIndex === 'number' && Boolean(uploadedFiles[item.fileIndex]));
            const canView = canViewTask || canViewFile;
            const timeLabel = item.time instanceof Date
                ? item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return `
            <div class="activity-item">
                <div class="activity-main">
                    <span class="activity-message">${item.message}</span>
                    <span class="activity-time">${timeLabel}</span>
                </div>
                ${canView ? `<button class="activity-view-btn" data-activity-index="${index}">View</button>` : ''}
            </div>`;
        }).join('');
    }

    function getStoredUsers() {
        const stored = localStorage.getItem(LOCAL_STORAGE_USERS);
        if (!stored) return [];
        try {
            const parsed = JSON.parse(stored) || [];
            return parsed
                .filter(user => user && user.username)
                .map(user => ({
                    ...user,
                    email: user.email || '',
                    status: (user.status || 'ACTIVE').toUpperCase(),
                    createdAt: user.createdAt || new Date().toLocaleDateString(),
                    createdAtIso: user.createdAtIso || user.createdAt || '',
                    lastLoginAt: user.lastLoginAt || '',
                    loginCount: Number(user.loginCount || 0),
                    failedAttempts: Number(user.failedAttempts || 0),
                    role: (user.role || user.type || (String(user.username).toLowerCase() === 'admin' ? 'ADMIN' : 'STUDENT')).toUpperCase()
                }));
        } catch (error) {
            console.error('Unable to parse stored users:', error);
            return [];
        }
    }

    function saveStoredUsers(users) {
        localStorage.setItem(LOCAL_STORAGE_USERS, JSON.stringify(users));
        if (contributorsGrid) {
            setTimeout(displayMembers, 0);
        }
    }

    function syncCurrentUser(updatedUser) {
        Object.assign(currentUser, updatedUser);
        localStorage.setItem(LOCAL_STORAGE_CURRENT_USER, JSON.stringify(currentUser));
        setTopAccountPanel();
    }

    function populateProfileForm() {
        if (!profileNameInput || !profileCourseSelect) return;
        profileNameInput.value = currentUser?.name || currentUser?.username || '';
        profileCourseSelect.value = currentUser?.discipline || 'CE';
        if (profilePictureName) {
            profilePictureName.textContent = currentUser?.profilePicture ? 'Current photo saved' : 'Keep current photo';
        }
    }

    function initStoredUsers() {
        const users = getStoredUsers();
        const currentUsernameKey = currentUsername.toLowerCase();
        const mergedUsersByName = new Map();

        users.forEach(user => {
            const usernameKey = String(user.username || '').toLowerCase();
            if (!usernameKey) return;
            if (DEMO_ACCOUNT_USERNAMES.has(usernameKey) && usernameKey !== currentUsernameKey) return;
            mergedUsersByName.set(usernameKey, user);
        });

        if (currentUser?.username) {
            const currentKey = currentUser.username.toLowerCase();
            mergedUsersByName.set(currentKey, {
                ...mergedUsersByName.get(currentKey),
                ...currentUser,
                role: currentUser.role || 'STUDENT'
            });
        }

        const mergedUsers = Array.from(mergedUsersByName.values());
        if (JSON.stringify(mergedUsers) !== JSON.stringify(users)) {
            saveStoredUsers(mergedUsers);
        }
        return mergedUsers;
    }

    function deleteStoredUser(username) {
        const users = getStoredUsers();
        const deletedUser = users.find(user => user.username.toLowerCase() === username.toLowerCase());
        const filtered = users.filter(user => user.username.toLowerCase() !== username.toLowerCase());
        saveStoredUsers(filtered);
        addAccountEvent('ACCOUNT_DELETED', username, deletedUser ? `Removed ${deletedUser.role || 'STUDENT'} account` : 'Removed account');
        displayAccountList();
        displayAdminLogs();
        displayMembers();
    }

    function updateStoredUserRole(username, nextRole) {
        const users = getStoredUsers();
        const userIndex = users.findIndex(user => user.username.toLowerCase() === username.toLowerCase());
        if (userIndex === -1) return;

        const currentRole = (users[userIndex].role || 'STUDENT').toUpperCase();
        const adminUsers = users.filter(user => (user.role || 'STUDENT').toUpperCase() === 'ADMIN');
        if (currentRole === 'ADMIN' && nextRole !== 'ADMIN' && adminUsers.length <= 1) {
            alert('Cannot demote the last admin account.');
            return;
        }

        users[userIndex].role = nextRole;
        saveStoredUsers(users);
        addAccountEvent('ROLE_UPDATED', username, `Changed role from ${currentRole} to ${nextRole}`);

        if (currentUsername.toLowerCase() === username.toLowerCase()) {
            syncCurrentUser(users[userIndex]);
        }

        displayAccountList();
        displayAdminLogs();
        displayMembers();
    }

    function updateAdminMetrics(accounts) {
        const totalEl = document.getElementById('admin-total-accounts');
        const adminEl = document.getElementById('admin-count-admin');
        const studentEl = document.getElementById('admin-count-student');
        const facultyEl = document.getElementById('admin-count-faculty');
        if (!totalEl || !adminEl || !studentEl) return;

        const adminCount = accounts.filter(account => (account.role || account.type || 'STUDENT').toUpperCase() === 'ADMIN').length;
        const facultyCount = accounts.filter(account => (account.role || account.type || 'STUDENT').toUpperCase() === 'FACULTY').length;
        const studentCount = accounts.filter(account => (account.role || account.type || 'STUDENT').toUpperCase() === 'STUDENT').length;

        totalEl.textContent = accounts.length;
        adminEl.textContent = adminCount;
        studentEl.textContent = studentCount;
        if (facultyEl) facultyEl.textContent = facultyCount;
    }

    function displayAccountList() {
        if (!accountListContainer) return;
        if (!isAdmin) {
            accountListContainer.innerHTML = '<p class="empty-accounts">Only admins can view registered accounts.</p>';
            return;
        }
        accountListContainer.innerHTML = '';

        const accounts = initStoredUsers();
        if (accounts.length === 0) {
            accountListContainer.innerHTML = '<p class="empty-accounts">No registered accounts found yet.</p>';
            return;
        }

        accountListContainer.innerHTML = accounts.map(function (account) {
            const role = (account.role || account.type || 'STUDENT').toUpperCase();
            const permissions = role === 'ADMIN'
                ? ['Manage Accounts', 'View Reports', 'Upload Materials', 'Create Tasks']
                : ['View Tasks', 'Upload Files', 'Submit Problems'];

            return `
                <div>
                    <h4>${escapeHtml(account.username)}</h4>
                    <p>${escapeHtml(account.name || account.username)}</p>
                    <div class="permission-list">
                        ${permissions.map(permission => `<span class="permission-chip">${escapeHtml(permission)}</span>`).join('')}
                    </div>
                </div>
                <div class="account-meta">
                    <span class="account-role ${role === 'ADMIN' ? 'role-admin' : 'role-student'}">${escapeHtml(role)}</span>
                    <button class="account-role-toggle-btn" data-username="${escapeHtml(account.username)}" data-next-role="${role === 'ADMIN' ? 'STUDENT' : 'ADMIN'}">
                        <span class="material-icons">swap_horiz</span>
                    </button>
                    <button class="account-delete-btn" data-username="${escapeHtml(account.username)}"><span class="material-icons">delete</span></button>
                </div>
            `;
        }).map(function (markup) {
            return `<div class="account-item">${markup}</div>`;
        }).join('');

        updateAdminMetrics(accounts);
    }

    function loadSavedTheme() {
        applyTheme(localStorage.getItem('coeTheme') || 'dark');
    }

    function applyTheme(theme) {
        const selectedTheme = theme === 'light' ? 'light' : 'dark';
        document.body.classList.toggle('dark-theme', selectedTheme === 'dark');
        document.body.classList.toggle('light-theme', selectedTheme === 'light');
        localStorage.setItem('coeTheme', selectedTheme);
        updateThemeLabel();
    }

    function toggleTheme() {
        applyTheme(document.body.classList.contains('dark-theme') ? 'light' : 'dark');
    }

    function updateThemeLabel() {
        if (!themeToggleBtn) return;
        themeToggleBtn.textContent = document.body.classList.contains('dark-theme') ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }

    function renderHomeStats() {
        if (!homeTodoStats.total || !homeTodoStats.pending || !homeTodoStats.completed) return;
        homeTodoStats.total.textContent = homeTodos.length;
        homeTodoStats.pending.textContent = homeTodos.filter(todo => !todo.completed).length;
        homeTodoStats.completed.textContent = homeTodos.filter(todo => todo.completed).length;
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    function priorityLabelClass(priority) {
        return priority === 'High' ? 'priority-high' : priority === 'Low' ? 'priority-low' : 'priority-normal';
    }

    function displayHomeTodos() {
        if (!homeTodoList || !homeCompletedList) {
            renderHomeStats();
            displayHomeDashboardStats();
            return;
        }
        homeTodoList.innerHTML = '';
        homeCompletedList.innerHTML = '';

        renderHomeStats();
        displayHomeDashboardStats();

        const activeTodos = homeTodos
            .map((todo, index) => ({ ...todo, index }))
            .filter(todo => !todo.completed);
        const completedTodos = homeTodos
            .map((todo, index) => ({ ...todo, index }))
            .filter(todo => todo.completed);

        function createTodoCard(todo) {
            return `
                <div class="todo-item-main">
                    <label class="todo-item-label">
                        <input type="checkbox" data-index="${todo.index}" ${todo.completed ? 'checked' : ''}>
                        <span class="todo-item-text ${todo.completed ? 'completed' : ''}">${escapeHtml(todo.text)}</span>
                    </label>
                    <div class="todo-item-meta">
                        <span class="todo-meta-date">Due ${formatDate(todo.dueDate)}</span>
                        <span class="todo-priority ${priorityLabelClass(todo.priority)}">${escapeHtml(todo.priority)}</span>
                    </div>
                </div>
                <button class="todo-delete-btn" data-index="${todo.index}">Delete</button>
            `;
        }

        if (activeTodos.length === 0) {
            homeTodoList.innerHTML = '<p class="empty-tasks">No active tasks yet. Add a task to start your day.</p>';
        } else {
            homeTodoList.innerHTML = activeTodos.map(function (todo) {
                return `<div class="todo-item">${createTodoCard(todo)}</div>`;
            }).join('');
        }

        if (completedTodos.length === 0) {
            homeCompletedList.innerHTML = '<p class="empty-tasks">No completed tasks yet.</p>';
        } else {
            homeCompletedList.innerHTML = completedTodos.map(function (todo) {
                return `<div class="todo-item">${createTodoCard(todo)}</div>`;
            }).join('');
        }
    }

    function buildContributorLeaderboard() {
        return initStoredUsers()
            .map(function (account) {
                const normalizedUsername = String(account.username || '').toLowerCase();
                const problemCount = tasks.filter(task => (task.ownerUsername || '').toLowerCase() === normalizedUsername).length;
                const uploadCount = uploadedFiles.filter(file => (file.ownerUsername || '').toLowerCase() === normalizedUsername).length;
                return {
                    username: account.username,
                    name: account.name || account.username,
                    role: (account.role || account.type || 'STUDENT').toUpperCase(),
                    discipline: account.discipline || 'N/A',
                    problemCount,
                    uploadCount,
                    score: problemCount + uploadCount
                };
            })
            .sort(function (left, right) {
                if (right.score !== left.score) return right.score - left.score;
                if (right.problemCount !== left.problemCount) return right.problemCount - left.problemCount;
                return left.name.localeCompare(right.name);
            })
            .map(function (account, index) {
                const accentPalette = ['#f59e0b', '#2563eb', '#0f766e', '#9333ea', '#dc2626', '#ea580c'];
                const accent = account.role === 'ADMIN' ? '#f59e0b' : accentPalette[index % accentPalette.length];
                return {
                    rank: `#${index + 1}`,
                    username: account.username,
                    name: `${account.name} | ${account.discipline} | ${account.role}`,
                    score: account.score,
                    label: `${account.problemCount} problems | ${account.uploadCount} uploads`,
                    accent
                };
            });
    }

    function displayMembers() {
        if (!contributorsGrid) return;

        classContributors.length = 0;
        buildContributorLeaderboard().forEach(contributor => classContributors.push(contributor));
        contributorsGrid.innerHTML = '';

        if (!classContributors.length) {
            contributorsGrid.innerHTML = '<p class="empty-tasks">No contributors available yet.</p>';
            return;
        }

        contributorsGrid.innerHTML = classContributors.map(function (contributor) {
            return `
                <div class="contributor-top">
                    <span class="contributor-rank">${escapeHtml(contributor.rank)}</span>
                    <div>
                        <h3>${escapeHtml(contributor.username)}</h3>
                        <p>${escapeHtml(contributor.name)}</p>
                    </div>
                </div>
                <div class="contributor-score" style="background:${contributor.accent}1A;color:${contributor.accent}">
                    <span>${escapeHtml(String(contributor.score))}</span>
                    <small>${escapeHtml(contributor.label)}</small>
                </div>
            `;
        }).map(function (markup) {
            return `<div class="contributor-card">${markup}</div>`;
        }).join('');
    }

    if (homeTodoDateInput) {
        homeTodoDateInput.value = new Date().toISOString().split('T')[0];
    }

    homeTodoForm?.addEventListener('submit', function (event) {
        event.preventDefault();

        const text = homeTodoInput?.value.trim();
        const dueDate = homeTodoDateInput?.value;
        const priority = homeTodoPrioritySelect?.value || 'Normal';
        if (!text || !dueDate) return;

        homeTodos.push({ text, dueDate, priority, completed: false });
        saveHomeTodos();
        if (homeTodoInput) homeTodoInput.value = '';
        if (homeTodoDateInput) homeTodoDateInput.value = new Date().toISOString().split('T')[0];
        if (homeTodoPrioritySelect) homeTodoPrioritySelect.value = 'Normal';
        displayHomeTodos();
    });

    profileForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        const nextName = profileNameInput?.value.trim();
        const nextCourse = profileCourseSelect?.value || 'CE';
        if (!nextName) return;

        function commitProfile(profilePicture = currentUser.profilePicture || '') {
            const users = getStoredUsers();
            const userIndex = users.findIndex(user => user.username.toLowerCase() === currentUsername.toLowerCase());
            if (userIndex === -1) return;

            const updatedUser = {
                ...users[userIndex],
                name: nextName,
                discipline: nextCourse,
                profilePicture
            };

            users[userIndex] = updatedUser;
            saveStoredUsers(users);
            syncCurrentUser(updatedUser);
            populateProfileForm();
            profilePictureInput.value = '';
            if (profilePictureName) profilePictureName.textContent = updatedUser.profilePicture ? 'Current photo saved' : 'Keep current photo';
            alert('Profile updated successfully.');
        }

        const selectedImage = profilePictureInput?.files?.[0];
        if (!selectedImage) {
            commitProfile();
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            commitProfile(reader.result);
        };
        reader.onerror = function () {
            alert('Could not read the selected profile picture.');
        };
        reader.readAsDataURL(selectedImage);
    });

    adminCreateAccountForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!isAdmin) {
            alert('Admin access only.');
            return;
        }

        const username = adminCreateUsernameInput?.value.trim();
        const name = adminCreateNameInput?.value.trim();
        const password = adminCreatePasswordInput?.value.trim();
        const course = adminCreateCourseSelect?.value || 'CE';
        const role = adminCreateRoleSelect?.value || 'STUDENT';

        if (!username || !name || !password) {
            alert('Please complete all account fields.');
            return;
        }

        const normalizedUsername = username.startsWith('@') ? username : `@${username}`;
        const users = getStoredUsers();
        if (users.some(user => user.username.toLowerCase() === normalizedUsername.toLowerCase())) {
            alert('That username already exists.');
            return;
        }

        users.push({
            id: `user-${Date.now()}`,
            username: normalizedUsername,
            password,
            role,
            name,
            discipline: course,
            email: '',
            status: 'ACTIVE',
            createdAt: new Date().toLocaleDateString(),
            createdAtIso: new Date().toISOString(),
            lastLoginAt: '',
            loginCount: 0,
            failedAttempts: 0
        });

        saveStoredUsers(users);
        addAccountEvent('ACCOUNT_CREATED', normalizedUsername, `Admin created ${role} account`);
        displayAccountList();
        displayAdminLogs();
        adminCreateAccountForm.reset();
        alert(`Account ${normalizedUsername} created successfully.`);
    });

    folderBackBtn.addEventListener('click', function () {
        folderDetailSection.classList.add('hidden');
        folderSection.classList.remove('hidden');
    });

    function openFolderDetail(folderIndex) {
        const folder = folders[folderIndex];
        if (!folder) return;

        currentFolderIndex = folderIndex;
        folderDetailTitle.textContent = folder.name;
        folderDetailList.innerHTML = '';

        const filesInFolder = uploadedFiles
            .map((file, index) => ({ ...file, index }))
            .filter(file => file.folderIndex === folderIndex);

        if (filesInFolder.length === 0) {
            folderDetailList.innerHTML = '<p class="empty-folder-detail">No files inside this folder yet.</p>';
        } else {
            folderDetailList.innerHTML = filesInFolder.map(function (file) {
                const ownerActions = canManageUploadedFile(file)
                    ? `
                        <button class="edit-file-btn" data-index="${file.index}">Edit</button>
                        <button class="delete-file-btn" data-index="${file.index}">Delete</button>
                    `
                    : '';
                return `
                    <div class="folder-detail-item-info">
                        <h4>${escapeHtml(file.name || 'Untitled File')}</h4>
                        <p>Course: ${file.discipline || 'Unknown'} • ${file.type || 'Unknown'} • ${Math.round(file.size / 1024)} KB</p>
                    </div>
                    <div class="folder-detail-actions">
                        <button class="review-file-btn" data-index="${file.index}">Review</button>
                        ${ownerActions}
                    </div>
                `;
                folderDetailList.appendChild(item);
            });

            folderDetailList.querySelectorAll('.review-file-btn').forEach(button => {
                button.addEventListener('click', function () {
                    const fileIndex = parseInt(this.getAttribute('data-index'), 10);
                    openFilePreviewModal(fileIndex);
                });
            });

            folderDetailList.querySelectorAll('.edit-file-btn').forEach(button => {
                button.addEventListener('click', function () {
                    const fileIndex = parseInt(this.getAttribute('data-index'), 10);
                    openEditFileModal(fileIndex);
                });
            });

            folderDetailList.querySelectorAll('.delete-file-btn').forEach(button => {
                button.addEventListener('click', function () {
                    const fileIndex = parseInt(this.getAttribute('data-index'), 10);
                    deleteUploadedFile(fileIndex);
                    openFolderDetail(folderIndex);
                });
            });
        }

        folderSection.classList.add('hidden');
        folderDetailSection.classList.remove('hidden');
    }

    function openFilePreviewModal(fileIndex) {
        const uploaded = uploadedFiles[fileIndex];
        if (!uploaded) return;

        previewFileName.textContent = uploaded.name;
        previewFileDetails.textContent = `Course: ${uploaded.discipline || 'Unknown'} • Folder: ${folders[uploaded.folderIndex] ? folders[uploaded.folderIndex].name : 'Unknown'} | Type: ${uploaded.type || 'Unknown'} | Uploaded: ${uploaded.lastModified}`;
        if (uploaded.previewType === 'image' && uploaded.content) {
            previewFileContent.innerHTML = `<img src="${uploaded.content}" alt="${uploaded.name}" style="max-width:100%;max-height:420px;display:block;margin:0 auto;border-radius:12px;">`;
        } else if (uploaded.previewType === 'link' && uploaded.externalUrl) {
            previewFileContent.innerHTML = `<a href="${uploaded.externalUrl}" target="_blank" rel="noopener noreferrer">Open Google Drive Link</a>`;
        } else {
            previewFileContent.textContent = uploaded.content || 'No preview available for this file type.';
        }
        filePreviewModal.style.display = 'block';
    }

    function openEditFileModal(fileIndex) {
        const uploaded = uploadedFiles[fileIndex];
        if (!uploaded) return;
        if (!canManageUploadedFile(uploaded)) {
            alert('Only the uploader or an admin can edit this material.');
            return;
        }

        editingFileIndex = fileIndex;
        editUploadDisciplineSelect.value = uploaded.discipline || 'CE';
        editUploadLessonInput.value = uploaded.lesson || 'General';
        editFileNameDisplay.textContent = `Current file: ${uploaded.name}`;
        editFileUploadInput.value = '';
        editCameraUploadInput.value = '';
        if (editSelectedFileName) editSelectedFileName.textContent = 'No file selected';
        editFileModal.style.display = 'block';
    }

    function deleteUploadedFile(fileIndex) {
        if (!uploadedFiles[fileIndex]) return;
        if (!canManageUploadedFile(uploadedFiles[fileIndex])) {
            alert('Only the uploader or an admin can delete this material.');
            return;
        }
        if (!confirm('Are you sure you want to delete this uploaded file?')) return;

        uploadedFiles.splice(fileIndex, 1);
        saveFiles();
        displayLibrary();
        if (currentFolderIndex !== null && !folderDetailSection.classList.contains('hidden')) {
            openFolderDetail(currentFolderIndex);
        }
    }

    window.openFilePreviewModalFromScripts = function (fileIndex) {
        openFilePreviewModal(fileIndex);
    };

    window.openEditFileModalFromScripts = function (fileIndex) {
        openEditFileModal(fileIndex);
    };

    window.deleteUploadedFileFromScripts = function (fileIndex) {
        deleteUploadedFile(fileIndex);
        if (window.enhancedLibrary) {
            window.enhancedLibrary.displayMaterialCards(window.currentFolderId);
            window.enhancedLibrary.updateLibraryStats();
            window.enhancedLibrary.updateBookmarksList();
        }
        displayMembers();
    };

    // --- Library helpers: attach listeners, bookmarks, actions ---
    function attachLibraryCardListeners() {
        if (!libraryList) return;
        libraryList.querySelectorAll('.view-file-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                openMaterialDetail(idx);
            });
        });
        libraryList.querySelectorAll('.download-file-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                downloadLibraryFile(idx);
            });
        });
        libraryList.querySelectorAll('.favorite-file-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                toggleFavoriteFile(idx);
            });
        });
        libraryList.querySelectorAll('.comment-file-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                commentLibraryFile(idx);
            });
        });
        libraryList.querySelectorAll('.edit-file-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                openEditFileModal(idx);
            });
        });
        libraryList.querySelectorAll('.delete-file-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                deleteUploadedFile(idx);
            });
        });
    }

    function downloadLibraryFile(index) {
        const uploaded = uploadedFiles[index];
        if (!uploaded) return;
        if (uploaded.externalUrl) {
            window.open(uploaded.externalUrl, '_blank');
        } else if (typeof uploaded.content === 'string' && uploaded.content.startsWith('data:')) {
            const link = document.createElement('a');
            link.href = uploaded.content;
            link.download = uploaded.name || uploaded.title || 'download';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else if (uploaded.content) {
            const blob = new Blob([uploaded.content], { type: uploaded.fileType || 'text/plain' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = uploaded.name || uploaded.title || 'download.txt';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } else {
            alert('Download unavailable for this material.');
            return;
        }
        uploaded.downloads = Number(uploaded.downloads || 0) + 1;
        saveFiles();
        displayLibrary();
    }

    function toggleFavoriteFile(index) {
        const uploaded = uploadedFiles[index];
        if (!uploaded) return;
        uploaded.favorite = !uploaded.favorite;
        saveFiles();
        displayLibrary();
    }

    function commentLibraryFile(index) {
        const uploaded = uploadedFiles[index];
        if (!uploaded) return;
        const commentText = prompt('Add a comment for this material:', '');
        if (!commentText) return;
        uploaded.comments = Array.isArray(uploaded.comments) ? uploaded.comments : [];
        uploaded.comments.push({
            text: commentText.trim(),
            author: currentUser.name || currentUsername || 'Guest',
            time: new Date().toISOString()
        });
        saveFiles();
        displayLibrary();
        addActivity(`Commented on ${uploaded.title || uploaded.name}`, { type: 'file', fileId: uploaded.id });
    }

    function populateLibraryFilterOptions() {
        if (!libraryFilterSubject || !libraryFilterLesson || !libraryFilterTag) return;

        const subjects = Array.from(new Set(uploadedFiles.map(f => (f.subject || '').trim()).filter(Boolean))).sort();
        const lessons = Array.from(new Set(uploadedFiles.map(f => (f.lesson || '').trim()).filter(Boolean))).sort();
        const tags = Array.from(new Set(uploadedFiles.flatMap(f => Array.isArray(f.tags) ? f.tags : []).map(tag => String(tag || '').trim()).filter(Boolean))).sort();

        const preserveValue = (select, value) => {
            const previous = value || select.value;
            select.innerHTML = `<option value="">${select === libraryFilterSubject ? 'All Subjects' : select === libraryFilterLesson ? 'All Lessons' : 'All Tags'}</option>` + (select === libraryFilterSubject ? subjects : select === libraryFilterLesson ? lessons : tags).map(option => `<option value="${escapeHtml(option)}">${escapeHtml(option)}</option>`).join('');
            if (previous && Array.from(select.options).some(opt => opt.value === previous)) {
                select.value = previous;
            }
        };

        preserveValue(libraryFilterSubject, libraryFilterSubject.value);
        preserveValue(libraryFilterLesson, libraryFilterLesson.value);
        preserveValue(libraryFilterTag, libraryFilterTag.value);
    }

    const LOCAL_STORAGE_BOOKMARKS = 'coeLibraryBookmarks';
    let bookmarks = JSON.parse(localStorage.getItem(LOCAL_STORAGE_BOOKMARKS) || '[]');

    function saveBookmarks() {
        localStorage.setItem(LOCAL_STORAGE_BOOKMARKS, JSON.stringify(bookmarks));
        renderBookmarks();
    }

    function renderBookmarks() {
        const container = document.getElementById('bookmarks-list');
        if (!container) return;
        if (!bookmarks.length) {
            container.innerHTML = '<p class="empty-state">No bookmarks yet</p>';
            return;
        }
        container.innerHTML = bookmarks.map(b => {
            return `<div class="bookmark-item"><button class="bookmark-open" data-index="${b.index}">${escapeHtml(b.title)}</button></div>`;
        }).join('');
        container.querySelectorAll('.bookmark-open').forEach(btn => {
            btn.addEventListener('click', function () {
                const idx = parseInt(this.getAttribute('data-index'), 10);
                openMaterialDetail(idx);
            });
        });
    }

    function toggleBookmark(index) {
        if (typeof index !== 'number') {
            const idxInput = document.getElementById('detail-material-index');
            index = idxInput ? Number(idxInput.value || -1) : -1;
        }
        if (typeof index !== 'number' || index < 0) return;
        const existing = bookmarks.find(b => b.index === index);
        if (existing) {
            bookmarks = bookmarks.filter(b => b.index !== index);
        } else {
            const file = uploadedFiles[index];
            if (!file) return;
            bookmarks.push({ index, title: file.name || 'Untitled' });
        }
        saveBookmarks();
        alert('Bookmark updated.');
    }

    function toggleMaterialComplete(index) {
        if (typeof index !== 'number') {
            const idxInput = document.getElementById('detail-material-index');
            index = idxInput ? Number(idxInput.value || -1) : -1;
        }
        const file = uploadedFiles[index];
        if (!file) return;
        file.completed = !file.completed;
        saveFiles();
        displayLibrary();
    }

    function downloadMaterial() {
        const idx = Number(document.getElementById('detail-material-index')?.value || -1);
        const file = uploadedFiles[idx];
        if (!file) return alert('File not found');
        if (file.previewType === 'link' && file.externalUrl) {
            window.open(file.externalUrl, '_blank');
            return;
        }
        if (!file.content) return alert('No downloadable content available.');
        const a = document.createElement('a');
        a.href = file.content;
        a.download = file.name || 'download';
        document.body.appendChild(a);
        a.click();
        a.remove();
    }

    function generatePreviewNotes() {
        const idx = Number(document.getElementById('detail-material-index')?.value || -1);
        const file = uploadedFiles[idx];
        const result = document.getElementById('preview-notes-result');
        if (!file || !result) return;
        result.textContent = 'Reading preview...';
        setTimeout(() => {
            result.textContent = 'Preview notes: ' + (String(file.content || '').slice(0, 180) || 'No readable preview available.');
        }, 600);
    }

    function openMaterialDetail(index) {
        const uploaded = uploadedFiles[index];
        const modal = document.getElementById('material-detail-modal');
        if (!uploaded || !modal) return;
        document.getElementById('detail-material-title').textContent = uploaded.name || 'Untitled';
        document.getElementById('detail-material-metadata').textContent = `${uploaded.discipline || 'N/A'} • ${uploaded.subject || ''} • ${uploaded.lesson || ''}`;
        document.getElementById('detail-type').textContent = uploaded.type || 'Unknown';
        document.getElementById('detail-lesson').textContent = uploaded.lesson || '';
        document.getElementById('detail-subject').textContent = uploaded.subject || '';
        document.getElementById('detail-date').textContent = uploaded.uploadedAt || uploaded.lastModified || '';
        document.getElementById('detail-uploader').textContent = uploaded.uploadedBy || uploaded.ownerUsername || '';
        document.getElementById('detail-views').textContent = uploaded.views || 0;
        document.getElementById('detail-preview').innerHTML = uploaded.previewType === 'image' ? `<img src="${uploaded.content}" style="max-width:100%;border-radius:8px;">` : (uploaded.previewType === 'link' ? `<a href="${uploaded.externalUrl}" target="_blank">Open link</a>` : `<pre style="white-space:pre-wrap">${escapeHtml(String(uploaded.content || 'No preview'))}</pre>`);
        // store index for actions
        let idxInput = document.getElementById('detail-material-index');
        if (!idxInput) {
            idxInput = document.createElement('input');
            idxInput.type = 'hidden';
            idxInput.id = 'detail-material-index';
            modal.querySelector('.material-detail-content').appendChild(idxInput);
        }
        idxInput.value = String(index);
        modal.style.display = 'block';
    }


    // Render bookmarks on load
    renderBookmarks();

    function loadSavedState() {
        const savedTasks = localStorage.getItem(LOCAL_STORAGE_TASKS);
        const savedFiles = localStorage.getItem(LOCAL_STORAGE_FILES);
        const savedActivity = localStorage.getItem(LOCAL_STORAGE_ACTIVITY);
        const savedFolders = localStorage.getItem(LOCAL_STORAGE_FOLDERS);
        const savedHomeTodos = localStorage.getItem(LOCAL_STORAGE_HOME_TODOS);

        if (savedTasks) {
            try {
                let shouldPersistTasks = false;
                JSON.parse(savedTasks).forEach(savedTask => {
                    const beforeNormalize = JSON.stringify(savedTask);
                    tasks.push(normalizeTaskRecord(savedTask));
                    if (beforeNormalize !== JSON.stringify(savedTask)) {
                        shouldPersistTasks = true;
                    }
                });
                if (shouldPersistTasks) {
                    saveTasks();
                }
            } catch (error) {
                console.error('Unable to load saved tasks:', error);
            }
        }

        if (savedFiles) {
            try {
                let shouldPersistFiles = false;
                JSON.parse(savedFiles).forEach(savedFile => {
                    const beforeNormalize = JSON.stringify(savedFile);
                    uploadedFiles.push(normalizeUploadedFileRecord(savedFile));
                    if (beforeNormalize !== JSON.stringify(savedFile)) {
                        shouldPersistFiles = true;
                    }
                });
                if (shouldPersistFiles) {
                    saveFiles();
                }
            } catch (error) {
                console.error('Unable to load saved files:', error);
            }
        }

        if (savedFolders) {
            try {
                JSON.parse(savedFolders).forEach(savedFolder => folders.push(savedFolder));
            } catch (error) {
                console.error('Unable to load saved folders:', error);
            }
        }

        if (savedHomeTodos) {
            try {
                JSON.parse(savedHomeTodos).forEach(savedTodo => homeTodos.push(savedTodo));
            } catch (error) {
                console.error('Unable to load saved home to-dos:', error);
            }
        }

        if (savedActivity) {
            try {
                JSON.parse(savedActivity).forEach(savedItem => {
                    activityLog.push({
                        ...savedItem,
                        time: savedItem.time ? new Date(savedItem.time) : new Date()
                    });
                });
            } catch (error) {
                console.error('Unable to load saved activity:', error);
            }
        }
    }

    function clearLoadedState() {
        tasks.length = 0;
        uploadedFiles.length = 0;
        folders.length = 0;
        homeTodos.length = 0;
        activityLog.length = 0;
        currentFolderIndex = null;
    }

    function saveTasks() {
        localStorage.setItem(LOCAL_STORAGE_TASKS, JSON.stringify(tasks));
    }

    function saveFiles() {
        localStorage.setItem(LOCAL_STORAGE_FILES, JSON.stringify(uploadedFiles));
    }

    function saveFolders() {
        localStorage.setItem(LOCAL_STORAGE_FOLDERS, JSON.stringify(folders));
    }

    function saveHomeTodos() {
        localStorage.setItem(LOCAL_STORAGE_HOME_TODOS, JSON.stringify(homeTodos));
    }

    function refreshDashboard() {
        clearLoadedState();
        loadSavedState();
        displayFolders();
        populateLibraryUploadFolders();
        displayLibrary();
        displayTaskSummary();
        displayHomeTodos();
        renderHomeUploadProgress();
        renderHomeReviewQueue();
        renderHomeSchedule();
        syncDashboardNotifications();
        displayMembers();
        displayHomeDashboardStats();
        renderAnnouncements();
        displayAccountList();
        displayRecentActivity();

        if (refreshDashboardBtn) {
            refreshDashboardBtn.textContent = 'Refreshed';
            refreshDashboardBtn.disabled = true;
            setTimeout(function () {
                refreshDashboardBtn.textContent = 'Refresh Tasks';
                refreshDashboardBtn.disabled = false;
            }, 900);
        }
    }

    function getSelectedFile(...inputs) {
        for (const input of inputs) {
            const file = input?.files?.[0];
            if (file) return file;
        }
        return null;
    }

    function isGoogleDriveLink(value) {
        return /^https?:\/\/(drive\.google\.com|docs\.google\.com)\//i.test(value || '');
    }

    function isSafeExternalLink(value) {
        try {
            const parsedUrl = new URL(String(value || ''));
            return parsedUrl.protocol === 'https:' || parsedUrl.protocol === 'http:';
        } catch (error) {
            return false;
        }
    }

    function readFileForPreview(file, onComplete) {
        if (!file) {
            onComplete({ content: '', previewType: 'text', fileType: '' });
            return;
        }

        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');

        if (!isText && !isImage) {
            onComplete({
                content: 'Preview not available for this file type.',
                previewType: 'text',
                fileType: file.type || fileExtension
            });
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            onComplete({
                content: reader.result,
                previewType: isImage ? 'image' : 'text',
                fileType: file.type || fileExtension
            });
        };
        reader.onerror = function () {
            onComplete({
                content: 'Unable to load preview content.',
                previewType: 'text',
                fileType: file.type || fileExtension
            });
        };

        if (isImage) {
            reader.readAsDataURL(file);
        } else {
            reader.readAsText(file);
        }
    }

    function ensureTaskId(task) {
        if (!task.id) {
            task.id = `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        }
        return task.id;
    }

    function normalizeTaskRecord(task) {
        ensureTaskId(task);
        if (!task.ownerUsername) {
            task.ownerUsername = currentUsername;
        }
        if (!task.attachmentName) {
            task.attachmentName = task.fileName || 'No attachment';
        }
        if (!task.attachmentPreviewType) {
            task.attachmentPreviewType = 'text';
        }
        if (!task.attachmentFileType) {
            task.attachmentFileType = '';
        }
        return task;
    }

    function findTaskIndexByActivity(activity) {
        if (!activity) return -1;

        if (activity.taskId) {
            const directIndex = tasks.findIndex(task => task.id === activity.taskId);
            if (directIndex >= 0) return directIndex;
        }

        if (activity.taskTitle) {
            return tasks.findIndex(task =>
                (task.title || '').toLowerCase() === String(activity.taskTitle).toLowerCase() &&
                (!activity.taskOwnerUsername || task.ownerUsername === activity.taskOwnerUsername)
            );
        }

        return -1;
    }

    function ensureUploadedFileId(file) {
        if (!file.id) {
            file.id = `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        }
        return file.id;
    }

    function normalizeSlugPart(value) {
        return String(value || '')
            .trim()
            .replace(/&/g, 'and')
            .replace(/[^a-z0-9]+/gi, '')
            .slice(0, 28);
    }

    function getMaterialTypeFromCategory(category, fallbackType = '') {
        const normalizedCategory = String(category || '').toLowerCase();
        const normalizedType = String(fallbackType || '').toLowerCase();
        if (normalizedCategory.includes('video') || normalizedType.includes('video')) return 'Video';
        if (normalizedCategory.includes('gdrive') || normalizedCategory.includes('link')) return 'Google Drive Link';
        if (normalizedType.includes('pdf')) return 'PDF';
        if (normalizedType.includes('image')) return 'Image';
        if (normalizedCategory.includes('reference')) return 'Reference Book';
        if (normalizedCategory.includes('handout') || normalizedCategory.includes('reviewer')) return 'PDF';
        if (normalizedCategory.includes('lesson')) return 'Lesson';
        return 'Document';
    }

    function parseTags(value) {
        return String(value || '')
            .split(',')
            .map(tag => tag.trim())
            .filter(Boolean);
    }

    function getUploadMetadata(fileName = '', fallbackType = '') {
        const course = libraryUploadCourseSelect?.value || 'CE';
        const year = libraryUploadYearSelect?.value || '';
        const title = libraryUploadTitleInput?.value.trim() || fileName || 'Untitled Material';
        const subject = document.getElementById('library-upload-subject')?.value.trim() || title;
        const category = getUploadCategory(libraryUploadMaterialCategorySelect?.value, fallbackType, fileName);
        const lesson = libraryUploadLessonPageInput?.value.trim() || 'General';
        const description = libraryUploadDescriptionInput?.value.trim() || '';
        const version = libraryUploadVersionInput?.value.trim() || new Date().toISOString().slice(0, 10);
        const extension = fileName && fileName.includes('.') ? fileName.split('.').pop() : '';
        const standardizedBaseName = [
            course,
            year.replace(/\s+/g, ''),
            normalizeSlugPart(subject) || normalizeSlugPart(lesson) || 'General',
            normalizeSlugPart(category) || 'Material',
            normalizeSlugPart(version)
        ].filter(Boolean).join('_');

        return {
            course,
            year,
            subject,
            lesson,
            title,
            description,
            materialCategory: category,
            version,
            tags: parseTags(libraryUploadTagsInput?.value),
            standardizedName: extension ? `${standardizedBaseName}.${extension}` : standardizedBaseName,
            displayType: getMaterialTypeFromCategory(category, fallbackType)
        };
    }

    function getUploadCategory(selectedCategory = '', fallbackType = '', fileName = '') {
        const normalizedType = String(fallbackType || '').toLowerCase();
        const extension = String(fileName || '').split('.').pop().toLowerCase();
        if (normalizedType === 'link') return selectedCategory || 'GDrive Links';
        if (normalizedType.includes('video')) return 'Video Lectures';
        if (normalizedType.includes('pdf') || extension === 'pdf') return 'Handouts';
        if (selectedCategory) return selectedCategory;
        return 'Handouts';
    }

    function parseLibraryFolderId(folderId) {
        const parts = String(folderId || '').split('-');
        const course = parts[0] || 'CE';
        const year = parts[1] ? `${parts[1]} Year` : '';
        const materialCategories = ['Reference Books', 'Handouts', 'Video Lectures', 'Lessons', 'GDrive Links'];
        const lessonMarkerIndex = parts.indexOf('__lesson__');
        const hasLesson = lessonMarkerIndex > -1;
        const isCategory = !hasLesson && materialCategories.includes(parts.at(-1));
        const category = isCategory ? parts.at(-1) : '';
        const subjectEnd = hasLesson ? lessonMarkerIndex : (isCategory ? -1 : undefined);
        const subject = parts.length > 2 ? parts.slice(2, subjectEnd).join('-') : '';
        const lesson = hasLesson ? parts.slice(lessonMarkerIndex + 1).join('-') : '';
        return { course, year, subject, category, lesson };
    }

    function formatLibraryFolderLabel(folderId) {
        const info = parseLibraryFolderId(folderId);
        return [info.course, info.year, info.subject, info.category].filter(Boolean).join(' > ');
    }

    function normalizeUploadedFileRecord(file) {
        ensureUploadedFileId(file);
        if (!file.title) file.title = file.name || 'Untitled Material';
        if (!file.materialCategory) file.materialCategory = file.type === 'Google Drive Link' ? 'GDrive Links' : 'Lessons';
        if (!Array.isArray(file.tags)) file.tags = parseTags(file.tags);
        if (!file.version) file.version = '';
        if (!file.year) file.year = '';
        if (!file.accessLevel || file.accessLevel === 'View only') file.accessLevel = 'Shared with all users';
        if (!file.downloads) file.downloads = 0;
        return file;
    }

    function findUploadedFileIndex(fileId) {
        if (!fileId) return -1;
        return uploadedFiles.findIndex(file => file.id === fileId);
    }

    function getTaskAttachmentLabel(task) {
        if (!task.attachmentName || task.attachmentName === 'No file selected' || task.attachmentName === 'No attachment') {
            return 'No attachment';
        }

        if (task.attachmentPreviewType === 'image') {
            return `Image attachment: ${task.attachmentName}`;
        }

        return task.attachmentFileType
            ? `${task.attachmentName} (${task.attachmentFileType})`
            : task.attachmentName;
    }

    function openTaskPostModal(taskId, fallbackIndex = null) {
        let task = tasks.find(item => item.id === taskId);
        if (!task && fallbackIndex !== null && !Number.isNaN(fallbackIndex)) {
            task = tasks[fallbackIndex];
        }
        if (!task) return;
        normalizeTaskRecord(task);

        taskPostTitle.textContent = task.title || 'Problem Post';
        taskPostDetails.textContent = `${task.discipline || 'N/A'} | ${task.topic || 'No topic'} | ${task.lesson || 'No lesson'} | Attachment: ${getTaskAttachmentLabel(task)}`;
        taskPostBody.innerHTML = `
            <div class="task-post-section">
                <strong>Problem Statement</strong>
                <p>${task.notes || 'No working notes.'}</p>
            </div>
            <div class="task-post-section">
                <strong>Problem Photo</strong>
                ${task.problemPhotoContent
                    ? `<img src="${task.problemPhotoContent}" alt="${task.title || 'Problem photo'}" class="task-post-image">`
                    : '<p>No problem photo attached.</p>'}
            </div>
            <div class="task-post-section">
                <strong>Final Answer</strong>
                <p>${task.answer || 'No final answer.'}</p>
            </div>
            <div class="task-post-section">
                <strong>Attachment</strong>
                ${task.attachmentPreviewType === 'image' && task.attachmentContent
                    ? `<img src="${task.attachmentContent}" alt="${task.fileName || 'Attachment'}" class="task-post-image">`
                    : `<p>${getTaskAttachmentLabel(task)}</p><p>${task.attachmentContent || 'No attachment preview available.'}</p>`}
            </div>
        `;
        taskPostModal.style.display = 'block';
    }

    function displayTaskSummary() {
        if (!taskMetricsContainer || !taskSummaryCards) return;

        taskMetricsContainer.innerHTML = '';
        taskSummaryCards.innerHTML = '';

        const visibleItems = tasks
            .map((task, index) => ({ task: normalizeTaskRecord(task), index }))
            .filter(item => isAdmin || item.task.ownerUsername === currentUsername);

        const totalProblems = visibleItems.length;
        const ceProblems = visibleItems.filter(item => item.task.discipline === 'CE').length;
        const eeProblems = visibleItems.filter(item => item.task.discipline === 'EE').length;
        const attachedFiles = visibleItems.filter(item => item.task.attachmentName && item.task.attachmentName !== 'No file selected' && item.task.attachmentName !== 'No attachment').length;

        taskMetricsContainer.innerHTML = `
            <div class="metric-card">
                <h3>${totalProblems}</h3>
                <p>Total Problems</p>
            </div>
            <div class="metric-card">
                <h3>${ceProblems}</h3>
                <p>CE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${eeProblems}</h3>
                <p>EE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${attachedFiles}</h3>
                <p>Attachments</p>
            </div>
        `;

        if (visibleItems.length === 0) {
            taskSummaryCards.innerHTML = '<p class="empty-tasks">No problem entries yet. Use the New Problem Entry form below to add your first item.</p>';
            return;
        }

        visibleItems.forEach(({ task, index }) => {
            const taskCard = document.createElement('div');
            taskCard.classList.add('task-card');
            taskCard.innerHTML = `
                <div class="task-card-top">
                    <div>
                        <h3>${task.title}</h3>
                        <p><strong>${task.discipline || 'N/A'}</strong> • ${task.topic} • ${task.lesson}</p>
                    </div>
                </div>
                <div class="task-card-notes">
                    <strong>Problem Statement</strong>
                    <p>${task.notes || 'No working notes.'}</p>
                </div>
                <p class="task-card-meta">Answer: ${task.answer || 'No final answer'} • Attachment: ${getTaskAttachmentLabel(task)}</p>
            `;
            taskCard.innerHTML += `
                <div class="task-card-actions">
                    <button class="task-view-btn" data-task-id="${task.id}" data-index="${index}">View Post</button>
                    <button class="task-delete-btn" data-index="${index}">Delete</button>
                </div>
            `;
            taskSummaryCards.appendChild(taskCard);
        });

        document.querySelectorAll('.task-view-btn').forEach(button => {
            button.addEventListener('click', function () {
                const taskId = this.getAttribute('data-task-id');
                const taskIndex = parseInt(this.getAttribute('data-index'), 10);
                if (taskId) {
                    openTaskPostModal(taskId, taskIndex);
                }
            });
        });

        document.querySelectorAll('.task-delete-btn').forEach(button => {
            button.addEventListener('click', function () {
                const index = parseInt(this.getAttribute('data-index'), 10);
                tasks.splice(index, 1);
                saveTasks();
                displayTaskSummary();
            });
        });
    }

    addLessonBtn.addEventListener('click', function () {
        const newLesson = prompt('Enter a lesson name');
        if (newLesson) {
            const option = document.createElement('option');
            option.value = newLesson;
            option.textContent = newLesson;
            lessonSelect.appendChild(option);
            lessonSelect.value = newLesson;
        }
    });

    function updateSelectedSolutionFileName() {
        const selectedFile = getSelectedFile(solutionUploadInput, solutionCameraUploadInput);
        selectedFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
    }

    function updateProblemPhotoFileName() {
        const selectedFile = getSelectedFile(problemPhotoUploadInput, problemPhotoCameraUploadInput);
        if (problemPhotoFileName) {
            problemPhotoFileName.textContent = selectedFile ? selectedFile.name : 'No photo selected';
        }
    }

    function updateUploadFileName() {
        const selectedFile = getSelectedFile(fileUploadInput, cameraUploadInput);
        if (uploadFileName) {
            uploadFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
        }
    }

    function updateEditUploadFileName() {
        const selectedFile = getSelectedFile(editFileUploadInput, editCameraUploadInput);
        if (editSelectedFileName) {
            editSelectedFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
        }
    }

    function updateLibraryUploadPageFileName() {
        const selectedFile = getSelectedFile(libraryUploadFileInput, libraryUploadCameraInput);
        if (libraryUploadFileName) {
            libraryUploadFileName.textContent = selectedFile ? selectedFile.name : 'No file selected';
        }
        if (selectedFile && libraryUploadDriveLinkInput) {
            libraryUploadDriveLinkInput.value = '';
        }
        if (selectedFile && libraryUploadMaterialCategorySelect) {
            libraryUploadMaterialCategorySelect.value = getUploadCategory('', selectedFile.type, selectedFile.name);
        }
        if (selectedFile) closeLibraryLinkPicker();
    }

    function prepareComposerMetadata(source = '') {
        const title = libraryUploadTitleInput?.value.trim() || '';
        const subjectInput = document.getElementById('library-upload-subject');
        if (subjectInput && (!subjectInput.value.trim() || subjectInput.value.trim() === 'General')) {
            subjectInput.value = title || 'General';
        }
        if (libraryUploadLessonPageInput && !libraryUploadLessonPageInput.value.trim()) libraryUploadLessonPageInput.value = 'General';
        if (libraryUploadVersionInput && !libraryUploadVersionInput.value.trim()) libraryUploadVersionInput.value = new Date().toISOString().slice(0, 10);
        if (!libraryUploadMaterialCategorySelect) return;
        if (source === 'youtube') libraryUploadMaterialCategorySelect.value = 'Video Lectures';
        if (source === 'drive' || source === 'link' || source === 'notebook' || source === 'gem') libraryUploadMaterialCategorySelect.value = 'GDrive Links';
        if (source === 'create') libraryUploadMaterialCategorySelect.value = 'Lessons';
    }

    function getLinkSourceConfig(source = 'drive') {
        const configs = {
            drive: {
                title: 'Insert files using Google Drive',
                icon: 'add_to_drive',
                help: 'or drag files to upload to <strong>My Drive</strong> and select',
                placeholder: 'https://drive.google.com/...'
            },
            youtube: {
                title: 'Insert YouTube video',
                icon: 'smart_display',
                help: 'paste a YouTube video link to attach',
                placeholder: 'https://www.youtube.com/watch?v=...'
            },
            link: {
                title: 'Insert link',
                icon: 'link',
                help: 'paste a classroom resource link to attach',
                placeholder: 'https://example.com/material'
            },
            notebook: {
                title: 'Insert notebook source',
                icon: 'article',
                help: 'paste a notebook or study source link to attach',
                placeholder: 'https://...'
            },
            gem: {
                title: 'Insert study resource',
                icon: 'link',
                help: 'paste a study resource link to attach',
                placeholder: 'https://...'
            }
        };
        return configs[source] || configs.drive;
    }

    function openLibraryLinkPicker(source = 'drive') {
        if (!libraryLinkPickerModal) return;
        const config = getLinkSourceConfig(source);
        libraryLinkPickerModal.dataset.source = source;
        if (libraryLinkPickerTitle) libraryLinkPickerTitle.textContent = config.title;
        if (libraryLinkPickerIcon) libraryLinkPickerIcon.textContent = config.icon;
        if (libraryLinkPickerHelp) libraryLinkPickerHelp.innerHTML = config.help;
        if (libraryLinkPickerUrlInput) {
            libraryLinkPickerUrlInput.value = libraryUploadDriveLinkInput?.value || '';
            libraryLinkPickerUrlInput.placeholder = config.placeholder;
        }
        libraryLinkPickerModal.classList.remove('hidden');
        libraryLinkPickerModal.setAttribute('aria-hidden', 'false');
        setTimeout(() => libraryLinkPickerUrlInput?.focus(), 50);
    }

    function closeLibraryLinkPicker() {
        if (!libraryLinkPickerModal) return;
        libraryLinkPickerModal.classList.add('hidden');
        libraryLinkPickerModal.setAttribute('aria-hidden', 'true');
    }

    function attachLibraryLinkFromPicker() {
        const source = libraryLinkPickerModal?.dataset.source || 'drive';
        const value = libraryLinkPickerUrlInput?.value.trim() || '';
        if (!value) {
            alert('Please paste a link before attaching.');
            return;
        }
        if (source === 'drive' && !isGoogleDriveLink(value)) {
            alert('Please enter a valid Google Drive link.');
            return;
        }
        if (!isSafeExternalLink(value)) {
            alert('Please enter a valid http or https link.');
            return;
        }
        if (libraryUploadDriveLinkInput) libraryUploadDriveLinkInput.value = value;
        if (libraryUploadFileInput) libraryUploadFileInput.value = '';
        if (libraryUploadCameraInput) libraryUploadCameraInput.value = '';
        prepareComposerMetadata(source);
        if (libraryUploadFileName) {
            const label = source === 'youtube' ? 'YouTube link attached' :
                source === 'drive' ? 'Google Drive link attached' :
                source === 'notebook' ? 'Notebook link attached' :
                source === 'gem' ? 'Study link attached' : 'Link attached';
            libraryUploadFileName.textContent = label;
        }
        closeLibraryLinkPicker();
    }

    function populateLibraryUploadFolders() {
        if (!libraryUploadFolderSelect) return;
        libraryUploadFolderSelect.innerHTML = '';
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'No collection folder';
        libraryUploadFolderSelect.appendChild(defaultOption);
        if (!folders.length) {
            return;
        }

        folders.forEach((folder, index) => {
            const option = document.createElement('option');
            option.value = String(index);
            option.textContent = folder.name;
            libraryUploadFolderSelect.appendChild(option);
        });
    }

    function resolveLibraryUploadFolderIndex() {
        const typedFolderName = normalizeFolderName(libraryUploadFolderNameInput?.value);
        if (typedFolderName) {
            const existingIndex = findFolderIndexByName(typedFolderName);
            if (existingIndex >= 0) {
                return existingIndex;
            }

            folders.push({ name: typedFolderName });
            saveFolders();
            displayFolders();
            populateLibraryUploadFolders();
            const newIndex = folders.length - 1;
            if (libraryUploadFolderSelect) {
                libraryUploadFolderSelect.value = String(newIndex);
            }
            addActivity(`Created folder: ${typedFolderName}`);
            return newIndex;
        }

        const selectedIndex = parseInt(libraryUploadFolderSelect?.value || '', 10);
        return Number.isNaN(selectedIndex) ? -1 : selectedIndex;
    }

    function uploadMaterialToLibrary({ folderIndex, course, subject, lessonName, file, onComplete }) {
        const uploadMetadata = getUploadMetadata(file.name, file.type);
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');
        const isPdf = file.type === 'application/pdf' || fileExtension === 'pdf';
        const isVideo = file.type.startsWith('video/');

        function addUploadedFile(content) {
            const uploadedFile = normalizeUploadedFileRecord({
                folderIndex,
                folderId,
                folderName: folderId ? formatLibraryFolderLabel(folderId) : (folders[folderIndex]?.name || 'Unknown'),
                discipline: uploadMetadata.course || course,
                year: uploadMetadata.year,
                subject: uploadMetadata.subject || subject || '',
                lesson: uploadMetadata.lesson || lessonName,
                materialCategory: uploadMetadata.materialCategory,
                version: uploadMetadata.version,
                tags: uploadMetadata.tags,
                name: uploadMetadata.standardizedName || file.name,
                originalName: file.name,
                title: uploadMetadata.standardizedName || file.name,
                type: uploadMetadata.displayType || file.type || fileExtension,
                fileType: file.type || fileExtension,
                size: file.size,
                lastModified: new Date(file.lastModified).toLocaleString(),
                uploadedAt: new Date().toISOString(),
                uploadedBy: currentUser.name || currentUser.username || 'Admin',
                content: content || 'Preview not available for this file type.',
                previewType: isImage ? 'image' : (isPdf ? 'pdf' : (isVideo ? 'video' : 'text')),
                ownerUsername: currentUsername,
                accessLevel: 'Shared with all users'
            });
            uploadedFiles.push(uploadedFile);
            const uploadedFileIndex = uploadedFiles.length - 1;

            saveFiles();
            addActivity(`Uploaded file: ${file.name} to ${folderId ? formatLibraryFolderLabel(folderId) : folders[folderIndex].name}`, { type: 'file', fileIndex: uploadedFileIndex, fileId: uploadedFile.id });
            displayLibrary();
            if (typeof onComplete === 'function') onComplete();
        }

        if (isText || isImage || isPdf || isVideo) {
            const reader = new FileReader();
            reader.onload = function () {
                addUploadedFile(reader.result);
            };
            reader.onerror = function () {
                addUploadedFile('Unable to load preview content.');
            };
            if (isImage) {
                reader.readAsDataURL(file);
            } else if (isPdf || isVideo) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
            return;
        }

        addUploadedFile('Preview not available for this file type.');
    }

    solutionUploadInput.addEventListener('change', updateSelectedSolutionFileName);
    solutionCameraUploadInput.addEventListener('change', updateSelectedSolutionFileName);
    problemPhotoUploadInput?.addEventListener('change', updateProblemPhotoFileName);
    problemPhotoCameraUploadInput?.addEventListener('change', updateProblemPhotoFileName);
    fileUploadInput.addEventListener('change', updateUploadFileName);
    cameraUploadInput.addEventListener('change', updateUploadFileName);
    editFileUploadInput.addEventListener('change', updateEditUploadFileName);
    editCameraUploadInput.addEventListener('change', updateEditUploadFileName);
    libraryUploadFileInput?.addEventListener('change', updateLibraryUploadPageFileName);
    libraryUploadCameraInput?.addEventListener('change', updateLibraryUploadPageFileName);
    libraryLinkSourceButtons.forEach(button => {
        button.addEventListener('click', function () {
            openLibraryLinkPicker(this.dataset.linkSource || 'drive');
        });
    });
    libraryCreateAttachmentBtn?.addEventListener('click', function () {
        prepareComposerMetadata('create');
        if (libraryUploadDriveLinkInput) libraryUploadDriveLinkInput.value = '';
        if (libraryUploadFileInput) libraryUploadFileInput.value = '';
        if (libraryUploadCameraInput) libraryUploadCameraInput.value = '';
        if (libraryUploadFileName) libraryUploadFileName.textContent = 'Class material draft';
        libraryUploadDescriptionInput?.focus();
    });
    libraryLinkPickerCloseBtn?.addEventListener('click', closeLibraryLinkPicker);
    libraryLinkPickerCancelBtn?.addEventListener('click', closeLibraryLinkPicker);
    libraryLinkPickerAddBtn?.addEventListener('click', attachLibraryLinkFromPicker);
    libraryLinkPickerModal?.addEventListener('click', function (event) {
        if (event.target === libraryLinkPickerModal) closeLibraryLinkPicker();
    });
    libraryLinkPickerUrlInput?.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            attachLibraryLinkFromPicker();
        }
    });

    newProblemForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const selectedSolutionFile = getSelectedFile(solutionUploadInput, solutionCameraUploadInput);
        const selectedProblemPhoto = getSelectedFile(problemPhotoUploadInput, problemPhotoCameraUploadInput);
        if (!selectedSolutionFile) {
            alert('Please choose a file or take a photo for the solution before submitting.');
            return;
        }

        readFileForPreview(selectedSolutionFile, function (attachment) {
            if (selectedProblemPhoto) {
                readFileForPreview(selectedProblemPhoto, finishTaskSave);
            } else {
                finishTaskSave({ content: '', previewType: 'text', fileType: '' });
            }

            function finishTaskSave(problemPhoto) {
                const task = {
                    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                    discipline: disciplineSelect.value,
                    topic: topicInput.value.trim(),
                    lesson: lessonSelect.value,
                    title: document.getElementById('problem-title').value.trim(),
                    notes: document.getElementById('problem-notes').value.trim(),
                    answer: document.getElementById('final-answer').value.trim(),
                    fileName: selectedSolutionFile.name,
                    attachmentName: selectedSolutionFile.name,
                    problemPhotoContent: problemPhoto.content,
                    problemPhotoPreviewType: problemPhoto.previewType,
                    attachmentContent: attachment.content,
                    attachmentPreviewType: attachment.previewType,
                    attachmentFileType: attachment.fileType,
                    ownerUsername: currentUsername
                };

                tasks.push(normalizeTaskRecord(task));
                saveTasks();
                addActivity(`Saved problem: ${task.title || 'Untitled Problem'}`, {
                    type: 'task',
                    taskId: task.id,
                    taskTitle: task.title || 'Untitled Problem',
                    taskOwnerUsername: task.ownerUsername
                });
                displayTaskSummary();

                newProblemForm.reset();
                problemPhotoCameraUploadInput.value = '';
                solutionCameraUploadInput.value = '';
                topicInput.value = '';
                selectedFileName.textContent = 'No file selected';
                if (problemPhotoFileName) problemPhotoFileName.textContent = 'No photo selected';
                alert('Problem saved successfully and added to your task summary.');
            }
        });
    });

    // Open Add Folder Modal
    addFolderBtn.addEventListener('click', function () {
        addFolderModal.style.display = 'block';
    });

    // Close Add Folder Modal
    closeFolderModalBtn.addEventListener('click', function () {
        addFolderModal.style.display = 'none';
    });

    // Close File Upload Modal
    closeUploadModalBtn.addEventListener('click', function () {
        uploadFileModal.style.display = 'none';
    });

    // Close File Preview Modal
    closePreviewModalBtn.addEventListener('click', function () {
        filePreviewModal.style.display = 'none';
    });

    closeTaskPostModalBtn?.addEventListener('click', function () {
        taskPostModal.style.display = 'none';
    });

    // Close modal if user clicks outside of it
    window.addEventListener('click', function (event) {
        if (event.target === addFolderModal) {
            addFolderModal.style.display = 'none';
        } else if (event.target === uploadFileModal) {
            uploadFileModal.style.display = 'none';
        } else if (event.target === filePreviewModal) {
            filePreviewModal.style.display = 'none';
        } else if (event.target === taskPostModal) {
            taskPostModal.style.display = 'none';
        } else if (event.target === editFileModal) {
            editFileModal.style.display = 'none';
        }
    });

    closeEditModalBtn.addEventListener('click', function () {
        editFileModal.style.display = 'none';
    });

    editFileForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (editingFileIndex === null || !uploadedFiles[editingFileIndex]) return;

        const fileRecord = uploadedFiles[editingFileIndex];
        fileRecord.discipline = editUploadDisciplineSelect.value;
        fileRecord.lesson = editUploadLessonInput.value.trim() || 'General';

        function finalizeEdit() {
            saveFiles();
            displayLibrary();
            if (currentFolderIndex !== null && !folderSection.classList.contains('hidden')) {
                openFolderDetail(currentFolderIndex);
            } else if (currentFolderIndex !== null && !folderDetailSection.classList.contains('hidden')) {
                openFolderDetail(currentFolderIndex);
            }
            editFileModal.style.display = 'none';
        }

        const selectedReplacementFile = getSelectedFile(editFileUploadInput, editCameraUploadInput);
        if (!selectedReplacementFile) {
            finalizeEdit();
            return;
        }

        const file = selectedReplacementFile;
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');

        fileRecord.name = file.name;
        fileRecord.type = file.type || fileExtension;
        fileRecord.size = file.size;
        fileRecord.lastModified = new Date(file.lastModified).toLocaleString();

        if (isText || isImage) {
            const reader = new FileReader();
            reader.onload = function () {
                fileRecord.content = reader.result;
                fileRecord.previewType = isImage ? 'image' : 'text';
                finalizeEdit();
            };
            reader.onerror = function () {
                fileRecord.content = 'Unable to load preview content.';
                fileRecord.previewType = 'text';
                finalizeEdit();
            };
            if (isImage) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
            return;
        }

        fileRecord.content = 'Preview not available for this file type.';
        fileRecord.previewType = 'text';
        finalizeEdit();
    });

    // Create new folder
    addFolderForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const newFolder = {
            name: folderNameInput.value
        };

        folders.push(newFolder);
        saveFolders();
        addActivity(`Created folder: ${newFolder.name}`);
        displayFolders();
        populateLibraryUploadFolders();
        addFolderModal.style.display = 'none';
        addFolderForm.reset();
    });

    // Open File Upload Modal
    function openFileUploadModal(folderIndex) {
        uploadFileModal.style.display = 'block';
        uploadFileForm.setAttribute('data-folder-index', folderIndex);
        uploadFileForm.removeAttribute('data-folder-id');
    }

    function openLibraryUploadModal(folderId, initialFiles) {
        // Open the library upload page so users can tag files with metadata.
        if (uploadFileModal) uploadFileModal.style.display = 'none';
        pagePanels.forEach(panel => panel.classList.add('hidden'));
        const uploadPanel = document.querySelector('.page-panel[data-page="library-upload"]');
        if (uploadPanel) uploadPanel.classList.remove('hidden');
        setActiveNav('library');

        if (libraryUploadFolderIdInput) {
            libraryUploadFolderIdInput.value = folderId || '';
        }

        if (folderId) {
            const folderInfo = parseLibraryFolderId(folderId || '');
            if (libraryUploadCourseSelect && folderInfo.course) libraryUploadCourseSelect.value = folderInfo.course;
            if (libraryUploadYearSelect && folderInfo.year) libraryUploadYearSelect.value = folderInfo.year;
            if (libraryUploadMaterialCategorySelect && folderInfo.category) libraryUploadMaterialCategorySelect.value = folderInfo.category;
            if (document.getElementById('library-upload-subject')) document.getElementById('library-upload-subject').value = folderInfo.subject || '';
            if (libraryUploadLessonPageInput) libraryUploadLessonPageInput.value = folderInfo.lesson || 'General';
            if (libraryUploadTitleInput) libraryUploadTitleInput.value = folderInfo.subject ? `${folderInfo.subject} ${folderInfo.category || ''}`.trim() : '';
        }

        if (initialFiles && initialFiles.length && libraryUploadFileInput) {
            try {
                const dt = new DataTransfer();
                initialFiles.forEach(file => dt.items.add(file));
                libraryUploadFileInput.files = dt.files;
            } catch (error) {
                console.warn('Unable to initialize dropped files', error);
            }
        }

        if (libraryUploadFileName) libraryUploadFileName.textContent = getSelectedFile(libraryUploadFileInput, libraryUploadCameraInput)?.name || 'No file selected';
        if (libraryUploadFolderNameInput) libraryUploadFolderNameInput.value = '';
        if (libraryUploadDriveLinkInput) libraryUploadDriveLinkInput.value = '';
    }

    window.openLibraryUploadModal = openLibraryUploadModal;

    uploadFileForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const folderId = uploadFileForm.getAttribute('data-folder-id');
        const folderIndex = parseInt(uploadFileForm.getAttribute('data-folder-index'), 10);
        const file = getSelectedFile(fileUploadInput, cameraUploadInput);

        if (!file) {
            alert('Please select a valid file before uploading.');
            return;
        }

        const lessonName = uploadLessonInput?.value.trim() || 'General';

        if (folderId) {
            uploadMaterialToLibrary({
                folderId,
                course: parseLibraryFolderId(folderId).course,
                subject: parseLibraryFolderId(folderId).subject,
                year: parseLibraryFolderId(folderId).year,
                lessonName,
                file,
                onComplete: function () {
                    alert(`File ${file.name} uploaded to ${folderId}.`);
                    uploadFileModal.style.display = 'none';
                    uploadFileForm.reset();
                    cameraUploadInput.value = '';
                    if (uploadFileName) uploadFileName.textContent = 'No file selected';
                }
            });
            return;
        }

        if (isNaN(folderIndex) || !folders[folderIndex]) {
            alert('Please select a valid folder and file before uploading.');
            return;
        }

        uploadMaterialToLibrary({
            folderIndex,
            course: uploadDisciplineSelect.value,
            lessonName,
            file,
            onComplete: function () {
                alert(`File ${file.name} uploaded to folder: ${folders[folderIndex].name}`);
                uploadFileModal.style.display = 'none';
                uploadFileForm.reset();
                cameraUploadInput.value = '';
                if (uploadFileName) uploadFileName.textContent = 'No file selected';
            }
        });
    });

    libraryUploadPageForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        prepareComposerMetadata(libraryUploadDriveLinkInput?.value.trim() ? (libraryLinkPickerModal?.dataset.source || 'link') : '');
        const folderId = libraryUploadFolderIdInput?.value.trim() || '';
        const folderIndex = resolveLibraryUploadFolderIndex();
        const file = getSelectedFile(libraryUploadFileInput, libraryUploadCameraInput);
        const subject = document.getElementById('library-upload-subject')?.value.trim() || '';
        const driveLink = libraryUploadDriveLinkInput?.value.trim() || '';
        const uploadMetadata = getUploadMetadata('', 'link');
        if (!file && !driveLink) {
            alert('Please choose a file, take a photo, or paste a Google Drive link.');
            return;
        }

        if (driveLink && !isSafeExternalLink(driveLink)) {
            alert('Please enter a valid http or https link.');
            return;
        }

        if (driveLink && !file) {
            const linkSource = libraryLinkPickerModal?.dataset.source || 'link';
            const linkOriginalName = linkSource === 'youtube' ? 'YouTube Link' :
                linkSource === 'drive' ? 'Google Drive Link' :
                linkSource === 'notebook' ? 'Notebook Link' :
                linkSource === 'gem' ? 'Study Link' : 'External Link';
            const uploadedFile = normalizeUploadedFileRecord({
                folderId: folderId || undefined,
                folderIndex: folderIndex,
                discipline: uploadMetadata.course || libraryUploadCourseSelect?.value || 'CE',
                year: uploadMetadata.year,
                subject: uploadMetadata.subject || subject,
                lesson: uploadMetadata.lesson || libraryUploadLessonPageInput?.value.trim() || 'General',
                materialCategory: uploadMetadata.materialCategory,
                version: uploadMetadata.version,
                tags: uploadMetadata.tags,
                name: uploadMetadata.standardizedName || linkOriginalName,
                originalName: linkOriginalName,
                title: uploadMetadata.title || uploadMetadata.standardizedName || linkOriginalName,
                description: uploadMetadata.description || '',
                comments: [],
                favorite: false,
                type: uploadMetadata.displayType || 'Google Drive Link',
                fileType: 'link',
                size: 0,
                uploadedAt: new Date().toISOString(),
                uploadedBy: currentUser.name || currentUser.username || 'Admin',
                lastModified: new Date().toLocaleString(),
                content: driveLink,
                previewType: 'link',
                externalUrl: driveLink,
                ownerUsername: currentUsername,
                accessLevel: 'Shared with all users',
                downloads: 0
            });
            uploadedFiles.push(uploadedFile);
            const uploadedFileIndex = uploadedFiles.length - 1;
            saveFiles();
            notifyUploadEvent(uploadedFile);
            addActivity('Added Google Drive link to the library', { type: 'file', fileIndex: uploadedFileIndex, fileId: uploadedFile.id });
            if (window.enhancedLibrary?.populateLibraryFolderTree) {
                window.enhancedLibrary.populateLibraryFolderTree();
                window.enhancedLibrary.populateSubjectFilter?.();
                window.enhancedLibrary.populateLessonFilter?.();
                window.enhancedLibrary.populateTagFilter?.();
            }
            displayLibrary();
            libraryUploadPageForm.reset();
            if (libraryUploadFileName) libraryUploadFileName.textContent = 'No file selected';
            if (libraryUploadFolderNameInput) libraryUploadFolderNameInput.value = '';
            populateLibraryUploadFolders();
            showPage('library');
            alert('Google Drive link added to the library successfully.');
            return;
        }

        const baseUploadArgs = {
            course: libraryUploadCourseSelect?.value || 'CE',
            subject: subject,
            lessonName: libraryUploadLessonPageInput?.value.trim() || 'General',
            file,
            onComplete: function () {
                libraryUploadPageForm.reset();
                libraryUploadCameraInput.value = '';
                if (libraryUploadFileName) libraryUploadFileName.textContent = 'No file selected';
                if (libraryUploadFolderNameInput) libraryUploadFolderNameInput.value = '';
                if (libraryUploadFolderIdInput) libraryUploadFolderIdInput.value = '';
                populateLibraryUploadFolders();
                showPage('library');
                alert(`File ${file.name} uploaded to the library successfully.`);
            }
        };

        if (folderId) {
            uploadMaterialToLibrary({
                ...baseUploadArgs,
                folderId,
                course: parseLibraryFolderId(folderId).course || baseUploadArgs.course,
                subject: parseLibraryFolderId(folderId).subject || baseUploadArgs.subject,
                year: parseLibraryFolderId(folderId).year || uploadMetadata.year,
            });
        } else {
            uploadMaterialToLibrary({
                ...baseUploadArgs,
                folderIndex,
            });
        }
        return;
    });

    addFolderForm.addEventListener('submit', function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();

        const normalizedName = normalizeFolderName(folderNameInput.value);
        if (!normalizedName) {
            alert('Folder name cannot be empty.');
            return;
        }

        if (findFolderIndexByName(normalizedName) >= 0) {
            alert('A folder with that name already exists.');
            return;
        }

        folders.push({ name: normalizedName });
        saveFolders();
        addActivity(`Created folder: ${normalizedName}`);
        displayFolders();
        populateLibraryUploadFolders();
        addFolderModal.style.display = 'none';
        addFolderForm.reset();
    }, true);

    profileForm?.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    adminCreateAccountForm?.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    uploadFileForm.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    libraryUploadPageForm?.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    newProblemForm.addEventListener('submit', function () {
        setTimeout(displayMembers, 0);
    });

    function displayRecentActivity() {
        if (!recentActivityList) return;

        recentActivityList.innerHTML = '';
        if (activityLog.length === 0) {
            recentActivityList.innerHTML = '<p class="empty-activity">No activity yet. Start by adding tasks or uploading material.</p>';
            return;
        }

        const taskIds = new Set(tasks.map(task => task.id));
        recentActivityList.innerHTML = activityLog.map(function (item, index) {
            const canViewTask = item.type === 'task'
                ? findTaskIndexByActivity(item) >= 0
                : Boolean(item.taskId && taskIds.has(item.taskId));
            const canViewFile = item.fileId
                ? findUploadedFileIndex(item.fileId) >= 0
                : (typeof item.fileIndex === 'number' && Boolean(uploadedFiles[item.fileIndex]));
            const canView = canViewTask || canViewFile;
            const timeLabel = item.time instanceof Date
                ? item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return `
                <div class="activity-item">
                    <div class="activity-main">
                        <span class="activity-message">${escapeHtml(item.message)}</span>
                        <span class="activity-time">${escapeHtml(timeLabel)}</span>
                    </div>
                    ${canView ? `<button class="activity-view-btn" data-activity-index="${index}">View</button>` : ''}
                </div>
            `;
        }).join('');
    }

    function loadSavedState() {
        const savedTasks = localStorage.getItem(LOCAL_STORAGE_TASKS);
        const savedFiles = localStorage.getItem(LOCAL_STORAGE_FILES);
        const savedActivity = localStorage.getItem(LOCAL_STORAGE_ACTIVITY);
        const savedFolders = localStorage.getItem(LOCAL_STORAGE_FOLDERS);
        const savedHomeTodos = localStorage.getItem(LOCAL_STORAGE_HOME_TODOS);

        if (savedTasks) {
            try {
                let shouldPersistTasks = false;
                JSON.parse(savedTasks).forEach(function (savedTask) {
                    const snapshot = JSON.stringify(savedTask);
                    const normalizedTask = normalizeTaskRecord({ ...savedTask });
                    tasks.push(normalizedTask);
                    if (snapshot !== JSON.stringify(normalizedTask)) {
                        shouldPersistTasks = true;
                    }
                });
                if (shouldPersistTasks) {
                    saveTasks();
                }
            } catch (error) {
                console.error('Unable to load saved tasks:', error);
            }
        }

        if (savedFiles) {
            try {
                let shouldPersistFiles = false;
                JSON.parse(savedFiles).forEach(function (savedFile) {
                    const snapshot = JSON.stringify(savedFile);
                    const normalizedFile = normalizeUploadedFileRecord({ ...savedFile });
                    uploadedFiles.push(normalizedFile);
                    if (snapshot !== JSON.stringify(normalizedFile)) {
                        shouldPersistFiles = true;
                    }
                });
                if (shouldPersistFiles) {
                    saveFiles();
                }
            } catch (error) {
                console.error('Unable to load saved files:', error);
            }
        }

        if (savedFolders) {
            try {
                JSON.parse(savedFolders).forEach(function (savedFolder) {
                    const normalizedName = normalizeFolderName(savedFolder?.name);
                    if (!normalizedName) return;
                    folders.push({ ...savedFolder, name: normalizedName });
                });
            } catch (error) {
                console.error('Unable to load saved folders:', error);
            }
        }

        if (savedHomeTodos) {
            try {
                JSON.parse(savedHomeTodos).forEach(function (savedTodo) {
                    if (!savedTodo?.text || !savedTodo?.dueDate) return;
                    homeTodos.push({
                        text: String(savedTodo.text).trim(),
                        dueDate: savedTodo.dueDate,
                        priority: savedTodo.priority || 'Normal',
                        completed: Boolean(savedTodo.completed)
                    });
                });
            } catch (error) {
                console.error('Unable to load saved home to-dos:', error);
            }
        }

        if (savedActivity) {
            try {
                JSON.parse(savedActivity).forEach(function (savedItem) {
                    activityLog.push({
                        ...savedItem,
                        time: savedItem.time ? new Date(savedItem.time) : new Date()
                    });
                });
            } catch (error) {
                console.error('Unable to load saved activity:', error);
            }
        }
    }

    function uploadMaterialToLibrary({ folderIndex, folderId, course, subject, year, lessonName, file, onComplete }) {
        const uploadMetadata = getUploadMetadata(file.name, file.type);
        if (folderId) {
            const folderInfo = parseLibraryFolderId(folderId);
            course = folderInfo.course || course;
            year = folderInfo.year || year || uploadMetadata.year;
            subject = subject || folderInfo.subject || uploadMetadata.subject;
            uploadMetadata.materialCategory = folderInfo.category || uploadMetadata.materialCategory || 'Handouts';
            uploadMetadata.year = year;
            uploadMetadata.subject = subject;
            uploadMetadata.course = course;
            uploadMetadata.lesson = lessonName || uploadMetadata.lesson;
        }
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const textTypes = ['txt', 'md', 'json', 'js', 'css', 'html', 'csv', 'xml'];
        const isText = file.type.startsWith('text/') || textTypes.includes(fileExtension);
        const isImage = file.type.startsWith('image/');
        const isPdf = file.type === 'application/pdf' || fileExtension === 'pdf';
        const isVideo = file.type.startsWith('video/');

        function addUploadedFile(content) {
            const uploadedFile = normalizeUploadedFileRecord({
                folderIndex,
                folderId,
                folderName: folderId ? formatLibraryFolderLabel(folderId) : (folders[folderIndex]?.name || `${uploadMetadata.course || course} ${uploadMetadata.year || ''}`.trim()),
                discipline: uploadMetadata.course || course,
                year: uploadMetadata.year,
                subject: uploadMetadata.subject || subject || '',
                lesson: uploadMetadata.lesson || lessonName,
                materialCategory: uploadMetadata.materialCategory,
                version: uploadMetadata.version,
                tags: uploadMetadata.tags,
                name: uploadMetadata.standardizedName || file.name,
                originalName: file.name,
                title: uploadMetadata.title || uploadMetadata.standardizedName || file.name,
                description: uploadMetadata.description || '',
                comments: [],
                favorite: false,
                type: uploadMetadata.displayType || file.type || fileExtension,
                fileType: file.type || fileExtension,
                size: file.size,
                lastModified: new Date(file.lastModified).toLocaleString(),
                uploadedAt: new Date().toISOString(),
                uploadedBy: currentUser.name || currentUser.username || 'Admin',
                content: content || 'Preview not available for this file type.',
                previewType: isImage ? 'image' : (isPdf ? 'pdf' : (isVideo ? 'video' : 'text')),
                ownerUsername: currentUsername,
                accessLevel: 'Shared with all users',
                downloads: 0
            });
            uploadedFiles.push(uploadedFile);
            const uploadedFileIndex = uploadedFiles.length - 1;

            saveFiles();
            const destinationLabel = folderId ? formatLibraryFolderLabel(folderId) : (folders[folderIndex]?.name || `${uploadMetadata.course || course} ${uploadMetadata.year || ''}`.trim() || 'Library');
            addActivity(`Uploaded file: ${file.name} to ${destinationLabel}`, { type: 'file', fileIndex: uploadedFileIndex, fileId: uploadedFile.id });
            notifyUploadEvent(uploadedFile);
            if (window.enhancedLibrary?.populateLibraryFolderTree) {
                window.enhancedLibrary.populateLibraryFolderTree();
                window.enhancedLibrary.populateSubjectFilter?.();
                window.enhancedLibrary.populateLessonFilter?.();
                window.enhancedLibrary.populateTagFilter?.();
            }
            displayLibrary();
            displayMembers();
            if (typeof onComplete === 'function') onComplete();
        }

        if (isText || isImage || isPdf || isVideo) {
            const reader = new FileReader();
            reader.onload = function () {
                addUploadedFile(reader.result);
            };
            reader.onerror = function () {
                addUploadedFile('Unable to load preview content.');
            };
            if (isImage) {
                reader.readAsDataURL(file);
            } else if (isPdf || isVideo) {
                reader.readAsDataURL(file);
            } else {
                reader.readAsText(file);
            }
            return;
        }

        addUploadedFile('Preview not available for this file type.');
    }

    function openFolderDetail(folderIndex) {
        const folder = folders[folderIndex];
        if (!folder) return;

        currentFolderIndex = folderIndex;
        folderDetailTitle.textContent = folder.name;

        const filesInFolder = uploadedFiles
            .map(function (file, index) {
                return { ...file, index };
            })
            .filter(function (file) {
                return file.folderIndex === folderIndex;
            });

        folderDetailList.innerHTML = filesInFolder.length
            ? filesInFolder.map(function (file) {
                const ownerActions = canManageUploadedFile(file)
                    ? `
                            <button class="edit-file-btn" data-index="${file.index}">Edit</button>
                            <button class="delete-file-btn" data-index="${file.index}">Delete</button>
                    `
                    : '';
                return `
                    <div class="folder-detail-item">
                        <div class="folder-detail-item-info">
                            <h4>${escapeHtml(file.name || 'Untitled File')}</h4>
                            <p>Course: ${escapeHtml(file.discipline || 'Unknown')} | ${escapeHtml(file.type || 'Unknown')} | ${formatFileSize(file.size)}</p>
                        </div>
                        <div class="folder-detail-actions">
                            <button class="review-file-btn" data-index="${file.index}">Review</button>
                            ${ownerActions}
                        </div>
                    </div>
                `;
            }).join('')
            : '<p class="empty-folder-detail">No files inside this folder yet.</p>';

        folderSection.classList.add('hidden');
        folderDetailSection.classList.remove('hidden');
    }

    function openFilePreviewModal(fileIndex) {
        const uploaded = uploadedFiles[fileIndex];
        if (!uploaded) return;

        previewFileName.textContent = uploaded.name || 'File Preview';
        previewFileDetails.textContent = `Course: ${uploaded.discipline || 'Unknown'} | Folder: ${folders[uploaded.folderIndex] ? folders[uploaded.folderIndex].name : 'Unknown'} | Type: ${uploaded.type || 'Unknown'} | Uploaded: ${uploaded.lastModified}`;

        if (uploaded.previewType === 'image' && isSafeImageSource(uploaded.content)) {
            previewFileContent.innerHTML = `<img src="${escapeHtml(uploaded.content)}" alt="${escapeHtml(uploaded.name || 'Preview image')}" style="max-width:100%;max-height:420px;display:block;margin:0 auto;border-radius:12px;">`;
        } else if (uploaded.previewType === 'link') {
            const safeDriveUrl = getSafeDriveUrl(uploaded.externalUrl || uploaded.content);
            previewFileContent.innerHTML = safeDriveUrl
                ? `<a href="${escapeHtml(safeDriveUrl)}" target="_blank" rel="noopener noreferrer">Open Google Drive Link</a>`
                : 'Saved link is no longer available.';
        } else {
            previewFileContent.textContent = uploaded.content || 'No preview available for this file type.';
        }

        filePreviewModal.style.display = 'block';
    }

    function deleteUploadedFile(fileIndex) {
        const uploadedFile = uploadedFiles[fileIndex];
        if (!uploadedFile) return;
        if (!canManageUploadedFile(uploadedFile)) {
            alert('Only the uploader or an admin can delete this material.');
            return;
        }
        if (!confirm('Are you sure you want to delete this uploaded file?')) return;

        uploadedFiles.splice(fileIndex, 1);
        saveFiles();
        addActivity(`Deleted file: ${uploadedFile.name || 'Untitled File'}`);
        displayLibrary();
        displayMembers();
        if (currentFolderIndex !== null && !folderDetailSection.classList.contains('hidden')) {
            openFolderDetail(currentFolderIndex);
        }
    }

    function openTaskPostModal(taskId, fallbackIndex = null) {
        let task = tasks.find(item => item.id === taskId);
        if (!task && fallbackIndex !== null && !Number.isNaN(fallbackIndex)) {
            task = tasks[fallbackIndex];
        }
        if (!task) return;
        normalizeTaskRecord(task);

        const problemPhotoMarkup = task.problemPhotoContent && isSafeImageSource(task.problemPhotoContent)
            ? `<img src="${escapeHtml(task.problemPhotoContent)}" alt="${escapeHtml(task.title || 'Problem photo')}" class="task-post-image">`
            : '<p>No problem photo attached.</p>';

        const attachmentMarkup = task.attachmentPreviewType === 'image' && isSafeImageSource(task.attachmentContent)
            ? `<img src="${escapeHtml(task.attachmentContent)}" alt="${escapeHtml(task.fileName || 'Attachment')}" class="task-post-image">`
            : `<p>${escapeHtml(getTaskAttachmentLabel(task))}</p><p>${escapeHtml(task.attachmentContent || 'No attachment preview available.')}</p>`;

        taskPostTitle.textContent = task.title || 'Problem Post';
        taskPostDetails.textContent = `${task.discipline || 'N/A'} | ${task.topic || 'No topic'} | ${task.lesson || 'No lesson'} | Attachment: ${getTaskAttachmentLabel(task)}`;
        taskPostBody.innerHTML = `
            <div class="task-post-section">
                <strong>Problem Statement</strong>
                <p>${escapeHtml(task.notes || 'No working notes.')}</p>
            </div>
            <div class="task-post-section">
                <strong>Problem Photo</strong>
                ${problemPhotoMarkup}
            </div>
            <div class="task-post-section">
                <strong>Final Answer</strong>
                <p>${escapeHtml(task.answer || 'No final answer.')}</p>
            </div>
            <div class="task-post-section">
                <strong>Attachment</strong>
                ${attachmentMarkup}
            </div>
        `;
        taskPostModal.style.display = 'block';
    }

    function removeTaskAtIndex(index) {
        const task = tasks[index];
        if (!task) return;
        if (!confirm(`Delete ${task.title || 'this problem'}?`)) return;

        tasks.splice(index, 1);
        saveTasks();
        addActivity(`Deleted problem: ${task.title || 'Untitled Problem'}`, {
            type: 'task',
            taskTitle: task.title || 'Untitled Problem',
            taskOwnerUsername: task.ownerUsername
        });
        displayTaskSummary();
        displayMembers();
    }

    function displayTaskSummary() {
        if (!taskMetricsContainer || !taskSummaryCards) return;

        const visibleItems = tasks
            .map(function (task, index) {
                return { task: normalizeTaskRecord(task), index };
            })
            .filter(function (item) {
                return isAdmin || item.task.ownerUsername === currentUsername;
            });

        const totalProblems = visibleItems.length;
        const ceProblems = visibleItems.filter(item => item.task.discipline === 'CE').length;
        const eeProblems = visibleItems.filter(item => item.task.discipline === 'EE').length;
        const attachedFiles = visibleItems.filter(function (item) {
            return item.task.attachmentName && item.task.attachmentName !== 'No file selected' && item.task.attachmentName !== 'No attachment';
        }).length;

        taskMetricsContainer.innerHTML = `
            <div class="metric-card">
                <h3>${totalProblems}</h3>
                <p>Total Problems</p>
            </div>
            <div class="metric-card">
                <h3>${ceProblems}</h3>
                <p>CE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${eeProblems}</h3>
                <p>EE Tasks</p>
            </div>
            <div class="metric-card">
                <h3>${attachedFiles}</h3>
                <p>Attachments</p>
            </div>
        `;

        if (!visibleItems.length) {
            taskSummaryCards.innerHTML = '<p class="empty-tasks">No problem entries yet. Use the New Problem Entry form below to add your first item.</p>';
            return;
        }

        taskSummaryCards.innerHTML = visibleItems.map(function ({ task, index }) {
            return `
                <div class="task-card">
                    <div class="task-card-top">
                        <div>
                            <h3>${escapeHtml(task.title || 'Untitled Problem')}</h3>
                            <p><strong>${escapeHtml(task.discipline || 'N/A')}</strong> | ${escapeHtml(task.topic || 'No topic')} | ${escapeHtml(task.lesson || 'No lesson')}</p>
                        </div>
                    </div>
                    <div class="task-card-notes">
                        <strong>Problem Statement</strong>
                        <p>${escapeHtml(task.notes || 'No working notes.')}</p>
                    </div>
                    <p class="task-card-meta">Answer: ${escapeHtml(task.answer || 'No final answer')} | Attachment: ${escapeHtml(getTaskAttachmentLabel(task))}</p>
                    <div class="task-card-actions">
                        <button class="task-view-btn" data-task-id="${task.id}" data-index="${index}">View Post</button>
                        <button class="task-delete-btn" data-index="${index}">Delete</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    function displayAdminLogs() {
        if (!adminAccountLogs) return;
        if (!isAdmin) {
            adminAccountLogs.innerHTML = '<p class="empty-accounts">Only admins can view account logs.</p>';
            return;
        }
        const events = getAccountEvents();
        const labelMap = {
            ACCOUNT_CREATED: 'Account created',
            LOGIN_SUCCESS: 'Login success',
            LOGIN_FAILED: 'Login failed',
            ACCOUNT_DELETED: 'Account deleted',
            ROLE_UPDATED: 'Role updated'
        };
        adminAccountLogs.hidden = false;
        if (events.length) {
            adminAccountLogs.innerHTML = events.slice(0, 12).map(event => `
                <div class="admin-log-item">
                    <div>
                        <h4>${escapeHtml(labelMap[event.type] || 'Account event')}</h4>
                        <p>${escapeHtml(event.username || 'Unknown')} | ${escapeHtml(event.detail || 'No details')}</p>
                    </div>
                    <div>
                        <p>${escapeHtml(new Date(event.createdAt || Date.now()).toLocaleDateString())}</p>
                        <p>${escapeHtml(new Date(event.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))}</p>
                    </div>
                </div>
            `).join('');
            return;
        }

        const accounts = initStoredUsers();
        adminAccountLogs.innerHTML = accounts.length
            ? accounts.map(account => `
                <div class="admin-log-item">
                    <div>
                        <h4>${escapeHtml(account.username)}</h4>
                        <p>${escapeHtml(account.name || 'No name provided')} | ${escapeHtml((account.role || 'STUDENT').toUpperCase())} | Course: ${escapeHtml(account.discipline || 'N/A')}</p>
                    </div>
                    <div>
                        <p>${escapeHtml(account.email || 'No email')}</p>
                        <p>Created: ${escapeHtml(account.createdAt || 'N/A')}</p>
                    </div>
                </div>
            `).join('')
            : '<p class="empty-accounts">No account logs available.</p>';
    }

    function displayAccountList() {
        if (!accountListContainer) return;
        accountListContainer.hidden = false;
        if (!isAdmin) {
            accountListContainer.innerHTML = '<p class="empty-accounts">Only admins can view registered accounts.</p>';
            return;
        }

        const accounts = initStoredUsers();
        if (!accounts.length) {
            accountListContainer.innerHTML = '<p class="empty-accounts">No registered accounts found yet.</p>';
            return;
        }

        const roleCounts = accounts.reduce((acc, account) => {
            const role = (account.role || account.type || 'STUDENT').toUpperCase();
            acc[role] = (acc[role] || 0) + 1;
            return acc;
        }, {});

        const getNextRole = role => {
            if (role === 'STUDENT') return 'FACULTY';
            if (role === 'FACULTY') return 'ADMIN';
            return 'STUDENT';
        };

        const getPermissions = role => {
            if (role === 'ADMIN') return ['Manage Accounts', 'Moderate Boards', 'Publish Notices', 'View Reports'];
            if (role === 'FACULTY') return ['Guide Courses', 'Answer Q&A', 'Review Materials', 'Track Progress'];
            return ['View Tasks', 'Upload Files', 'Ask Questions', 'Submit Feedback'];
        };

        const summaryMarkup = `
            <div class="account-role-summary">
                <span><strong>${accounts.length}</strong><small>Total</small></span>
                <span><strong>${roleCounts.STUDENT || 0}</strong><small>Students</small></span>
                <span><strong>${roleCounts.FACULTY || 0}</strong><small>Faculty</small></span>
                <span><strong>${roleCounts.ADMIN || 0}</strong><small>Admins</small></span>
            </div>
        `;

        const accountMarkup = accounts.map(function (account) {
            const role = (account.role || account.type || 'STUDENT').toUpperCase();
            const nextRole = getNextRole(role);
            const lastLogin = account.lastLoginAt ? new Date(account.lastLoginAt).toLocaleDateString() : 'Never';
            const emailLabel = account.email || 'No email saved';
            return `
                <div class="account-item">
                    <div>
                        <h4>${escapeHtml(account.username)}</h4>
                        <p>${escapeHtml(account.name || account.username)} | ${escapeHtml(emailLabel)}</p>
                        <p>Created: ${escapeHtml(account.createdAt || 'N/A')} | Last login: ${escapeHtml(lastLogin)} | Logins: ${escapeHtml(String(account.loginCount || 0))}</p>
                        <div class="permission-list">
                            ${getPermissions(role).map(permission => `<span class="permission-chip">${escapeHtml(permission)}</span>`).join('')}
                        </div>
                    </div>
                    <div class="account-meta">
                        <span class="account-role role-${role.toLowerCase()}">${escapeHtml(role)}</span>
                        <span class="account-role role-student">${escapeHtml(account.status || 'ACTIVE')}</span>
                        <button class="account-role-toggle-btn" data-username="${escapeHtml(account.username)}" data-next-role="${escapeHtml(nextRole)}" title="Change role to ${escapeHtml(nextRole)}">
                            <span class="material-icons">swap_horiz</span>
                        </button>
                        <button class="account-delete-btn" data-username="${escapeHtml(account.username)}" title="Delete account"><span class="material-icons">delete</span></button>
                    </div>
                </div>
            `;
        }).join('');

        accountListContainer.innerHTML = summaryMarkup + accountMarkup;
        updateAdminMetrics(accounts);
    }

    function displayMembers() {
        if (!contributorsGrid) return;

        const totalContributions = tasks.length + uploadedFiles.length;
        const pendingTodos = homeTodos.filter(todo => !todo.completed).length;
        const completedTodos = homeTodos.filter(todo => todo.completed).length;
        const completionRate = homeTodos.length ? Math.round((completedTodos / homeTodos.length) * 100) : 0;
        const attachmentCount = tasks.filter(task => task.attachmentName && task.attachmentName !== 'No attachment' && task.attachmentName !== 'No file selected').length;
        const ceItems = tasks.filter(task => task.discipline === 'CE').length + uploadedFiles.filter(file => file.discipline === 'CE').length;
        const eeItems = tasks.filter(task => task.discipline === 'EE').length + uploadedFiles.filter(file => file.discipline === 'EE').length;
        const courseTotal = ceItems + eeItems;
        const cePercent = courseTotal ? Math.round((ceItems / courseTotal) * 100) : 0;
        const eePercent = courseTotal ? 100 - cePercent : 0;
        const problemPercent = totalContributions ? Math.round((tasks.length / totalContributions) * 100) : 0;
        const uploadPercent = totalContributions ? 100 - problemPercent : 0;
        const activeDays = new Set(activityLog.map(function (item) {
            const date = item.time instanceof Date ? item.time : new Date(item.time);
            return Number.isNaN(date.getTime()) ? '' : date.toDateString();
        }).filter(Boolean)).size;
        const nextTodo = homeTodos
            .filter(todo => !todo.completed && todo.dueDate)
            .sort(function (left, right) {
                return new Date(left.dueDate) - new Date(right.dueDate);
            })[0];
        const flowScore = (tasks.length * 3) + (uploadedFiles.length * 2) + completedTodos;
        const recentActivity = activityLog.slice(0, 4);

        const cards = [
            {
                title: 'Class Contribution',
                value: String(totalContributions),
                detail: `${tasks.length} problem entr${tasks.length === 1 ? 'y' : 'ies'} and ${uploadedFiles.length} library upload${uploadedFiles.length === 1 ? '' : 's'} saved so far.`
            },
            {
                title: 'Flow Score',
                value: String(flowScore),
                detail: 'Built from saved problems, uploads, and completed focus items.'
            },
            {
                title: 'Saved Problems',
                value: String(tasks.length),
                detail: `${attachmentCount} entries include attachments ready for review.`
            },
            {
                title: 'Library Depth',
                value: String(uploadedFiles.length),
                detail: `${folders.length} folder${folders.length === 1 ? '' : 's'} keeping materials organized.`
            },
            {
                title: 'Focus Queue',
                value: String(pendingTodos),
                detail: `${completedTodos} completed task${completedTodos === 1 ? '' : 's'} already closed out.`
            },
            {
                title: 'Completion Rate',
                value: `${completionRate}%`,
                detail: homeTodos.length ? 'Based on your current task board progress.' : 'Add tasks to start tracking completion rhythm.'
            },
            {
                title: 'Course Mix',
                value: `${ceItems} | ${eeItems}`,
                detail: 'CE items first, EE items second, for a quick balance check.'
            },
            {
                title: 'Active Days',
                value: String(activeDays),
                detail: 'Counts the number of days with saved activity in this workspace.'
            },
            {
                title: 'Next Deadline',
                value: nextTodo ? formatDate(nextTodo.dueDate) : 'Clear',
                detail: nextTodo ? escapeHtml(nextTodo.text) : 'No pending due dates right now.'
            }
        ];

        const cardMarkup = cards.map(function (card) {
            return `
                <article class="insight-card">
                    <span class="insight-label">${escapeHtml(card.title)}</span>
                    <strong class="insight-value">${escapeHtml(card.value)}</strong>
                    <p class="insight-detail">${escapeHtml(card.detail)}</p>
                </article>
            `;
        }).join('');

        const recentMarkup = recentActivity.length
            ? recentActivity.map(function (item) {
                const timeLabel = item.time instanceof Date
                    ? item.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    : new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                return `
                    <div class="insight-list-item">
                        <span>${escapeHtml(item.message)}</span>
                        <small>${escapeHtml(timeLabel)}</small>
                    </div>
                `;
            }).join('')
            : '<p class="insight-empty">No recent activity yet. Start by adding a task or uploading a file.</p>';

        const contributionBreakdown = [
            {
                label: 'Problem Entries',
                count: tasks.length,
                percent: problemPercent,
                accentClass: 'accent-problem'
            },
            {
                label: 'Library Uploads',
                count: uploadedFiles.length,
                percent: uploadPercent,
                accentClass: 'accent-upload'
            },
            {
                label: 'CE Contribution',
                count: ceItems,
                percent: cePercent,
                accentClass: 'accent-ce'
            },
            {
                label: 'EE Contribution',
                count: eeItems,
                percent: eePercent,
                accentClass: 'accent-ee'
            }
        ].map(function (item) {
            return `
                <div class="contribution-row">
                    <div class="contribution-meta">
                        <span>${escapeHtml(item.label)}</span>
                        <strong>${escapeHtml(String(item.count))}</strong>
                    </div>
                    <div class="contribution-bar">
                        <span class="contribution-fill ${item.accentClass}" style="width:${item.percent}%"></span>
                    </div>
                    <small class="contribution-caption">${escapeHtml(String(item.percent))}% of the current mix</small>
                </div>
            `;
        }).join('');

        contributorsGrid.innerHTML = `
            ${cardMarkup}
            <article class="insight-card insight-card-wide">
                <span class="insight-label">Contribution Breakdown</span>
                <strong class="insight-value">Class Output Mix</strong>
                <div class="contribution-stack">
                    ${contributionBreakdown}
                </div>
            </article>
            <article class="insight-card insight-card-wide">
                <span class="insight-label">Recent Momentum</span>
                <strong class="insight-value">Live Activity</strong>
                <div class="insight-list">
                    ${recentMarkup}
                </div>
            </article>
        `;
    }

    // Initial folder, library, task summary, and home displays
    loadSavedState();
    displayFolders();
    populateLibraryUploadFolders();
    displayLibrary();
    displayTaskSummary();
    displayHomeTodos();
    renderHomeUploadProgress();
    renderHomeReviewQueue();
    renderHomeSchedule();
    renderCalendarDashboard();
    syncDashboardNotifications();
    displayMembers();
    displayHomeDashboardStats();
    renderAnnouncements();
    initRealtimeCommunication();
    displayAccountList();
    showPage('home');
});
