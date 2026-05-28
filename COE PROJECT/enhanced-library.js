// Enhanced Library - Google Classroom Style
// Manages collapsible folders, material cards, filtering, bookmarks, and comments

const LOCAL_STORAGE_LIBRARY_BOOKMARKS = 'coeLibraryBookmarks';
const LOCAL_STORAGE_LIBRARY_FOLDER_BOOKMARKS = 'coeLibraryFolderBookmarks';
const LOCAL_STORAGE_LIBRARY_COMMENTS = 'coeLibraryComments';
const LOCAL_STORAGE_LIBRARY_COMPLETED = 'coeLibraryCompleted';
const MATERIAL_CATEGORIES = ['Reference Books', 'Handouts', 'Video Lectures', 'Lessons', 'GDrive Links'];
const FOLDER_MATERIAL_CATEGORIES = ['Reference Books', 'Handouts', 'Video Lectures'];
const LESSON_FOLDER_MARKER = '__lesson__';

let currentMaterial = null;
let libraryCurrentUser = JSON.parse(localStorage.getItem('studentWorkplaceCurrentUser') || '{}');
let currentFolderId = '';
let currentLibraryView = 'grid'; // 'grid' or 'list'

// New constant for material categories to display in the tree
const MATERIAL_CATEGORIES_DISPLAY = {
    'Reference Books': 'Reference Books',
    'Handouts': 'Handouts',
    'Video Lectures': 'Video Lectures',
    'Lessons': 'Lessons',
    'GDrive Links': 'Google Drive Links'
};

const COURSE_FOLDERS = {
    'EE': 'Electrical Engineering',
    'CE': 'Civil Engineering'
};
const COURSE_YEARS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

// Initialize Enhanced Library
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedLibrary();
});

function initializeEnhancedLibrary() {
    populateLibraryFolderTree(); // Build the tree initially
    document.querySelectorAll('.folder-card-group').forEach(group => group.classList.remove('hidden'));
    document.querySelectorAll('.tree-children').forEach(children => children.classList.add('hidden'));
    document.querySelectorAll('.expand-icon').forEach(icon => icon.textContent = 'expand_more');

    const courseTabs = document.querySelectorAll('.course-tab');
    courseTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            courseTabs.forEach(t => t.classList.toggle('active', t === this));
            switchLibraryCourse(this.dataset.course);
        });
    });

    // Add delegated listener as a fallback (works if buttons are re-rendered or overlapped)
    const courseTabsContainer = document.getElementById('library-course-tabs');
    if (courseTabsContainer) {
        courseTabsContainer.addEventListener('click', function(e) {
            const tab = e.target.closest('.course-tab');
            if (!tab) return;
            // Ensure visible active state
            courseTabsContainer.querySelectorAll('.course-tab').forEach(t => t.classList.toggle('active', t === tab));
            switchLibraryCourse(tab.dataset.course);
        });
    }

    // Folder tree and category click delegation
    const folderTreeNav = document.querySelector('.folder-tree');
    if (folderTreeNav) {
        folderTreeNav.addEventListener('click', function(e) {
            const toggleBtn = e.target.closest('.tree-toggle');
            const leafBtn = e.target.closest('.tree-leaf');

            if (toggleBtn && folderTreeNav.contains(toggleBtn)) {
                // e.preventDefault(); // Allow default behavior for now, selectFolder will handle
                const childrenGroup = getTreeChildren(toggleBtn);
                if (childrenGroup) {
                    toggleFolderTree(toggleBtn, childrenGroup);
                }
                selectFolder(toggleBtn.dataset.folder, toggleBtn);
                return;
            }

            if (leafBtn && folderTreeNav.contains(leafBtn)) {
                // e.preventDefault(); // Allow default behavior for now, selectFolder will handle
                selectFolder(leafBtn.dataset.folder, leafBtn);
            }
        });
    }

    const libraryUploadBtn = document.getElementById('library-upload-btn');
    if (libraryUploadBtn) {
        libraryUploadBtn.addEventListener('click', function () {
            if (typeof window.openLibraryUploadModal === 'function') {
                window.openLibraryUploadModal(currentFolderId && currentFolderId !== 'all' ? currentFolderId : '');
                return;
            }
            alert('Upload is not available yet.');
        });
    }

    const dashboardUploadBtn = document.getElementById('library-dashboard-upload-btn');
    if (dashboardUploadBtn) {
        dashboardUploadBtn.addEventListener('click', function () {
            if (typeof window.openLibraryUploadModal === 'function') {
                window.openLibraryUploadModal('');
                return;
            }
            alert('Upload is not available yet.');
        });
    }

    const dashboardBrowseBtn = document.getElementById('library-dashboard-browse-btn');
    if (dashboardBrowseBtn) {
        dashboardBrowseBtn.addEventListener('click', function () {
            document.querySelector('.library-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    document.querySelectorAll('[data-library-quick-filter]').forEach(button => {
        button.addEventListener('click', function () {
            const quickFilter = this.dataset.libraryQuickFilter || '';
            const filterType = document.getElementById('library-filter-type');
            selectFolder('all', document.getElementById('btn-all-materials'));
            if (filterType) filterType.value = quickFilter;
            displayMaterialCards('all');
            document.querySelector('.library-wrapper')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    const btnAll = document.getElementById('btn-all-materials');
    if (btnAll) {
        btnAll.addEventListener('click', function() {
            selectFolder('all', this);
        });
    }

    // The course tabs are now part of the dynamically generated tree,
    // so their event listeners are handled by the folderTreeNav listener.
    // We'll keep a function for switching course visibility.
    // const courseTabs = document.querySelectorAll('.course-tab');
    // courseTabs.forEach(tab => {
    //     tab.addEventListener('click', function() {
    //         switchLibraryCourse(this.dataset.course);
    //     });
    // });
    // Search
    const sidebarSearch = document.getElementById('library-sidebar-search');
    const searchEnhanced = document.getElementById('library-search-enhanced');
    if (sidebarSearch) {
        sidebarSearch.addEventListener('input', filterFolderTree);
    }
    if (searchEnhanced) {
        searchEnhanced.addEventListener('input', () => {
            populateLibrarySearchSuggestions();
            displayMaterialCards();
        });
        searchEnhanced.addEventListener('change', () => applySearchSuggestion(searchEnhanced.value));
    }

    // Filters
    const filterType = document.getElementById('library-filter-type');
    const filterYear = document.getElementById('library-filter-year');
    const filterSubject = document.getElementById('library-filter-subject');
    const filterLesson = document.getElementById('library-filter-lesson');
    const filterTag = document.getElementById('library-filter-tag');
    const filterSort = document.getElementById('library-filter-sort');

    if (filterType) filterType.addEventListener('change', () => displayMaterialCards());
    if (filterYear) filterYear.addEventListener('change', () => {
        populateSubjectFilter();
        displayMaterialCards();
    });
    if (filterSubject) filterSubject.addEventListener('change', () => {
        populateLessonFilter();
        populateTagFilter();
        displayMaterialCards();
    });
    if (filterLesson) filterLesson.addEventListener('change', () => displayMaterialCards());
    if (filterTag) filterTag.addEventListener('change', () => displayMaterialCards());
    if (filterSort) filterSort.addEventListener('change', () => displayMaterialCards());

    // Material modal
    const closeModal = document.getElementById('close-material-modal');
    const modal = document.getElementById('material-detail-modal');
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Comments form
    const commentForm = document.getElementById('add-comment-form');
    if (commentForm) {
        commentForm.addEventListener('submit', handleAddComment);
    }
    const folderContext = document.getElementById('library-folder-context');
    if (folderContext) {
        folderContext.addEventListener('click', event => {
            const uploadButton = event.target.closest('.folder-upload-btn, .upload-zone-btn');
            if (uploadButton) {
                if (typeof window.openLibraryUploadModal === 'function') {
                    window.openLibraryUploadModal(currentFolderId && currentFolderId !== 'all' ? currentFolderId : '');
                    return;
                }
                alert('Upload is not available yet.');
                return;
            }

            const button = event.target.closest('[data-action="bookmark-folder"]');
            if (!button) return;
            toggleFolderBookmark(currentFolderId || 'all');
        });

        folderContext.addEventListener('dragover', event => {
            const dropTarget = event.target.closest('.folder-upload-zone');
            if (dropTarget) {
                event.preventDefault();
                dropTarget.classList.add('drag-over');
            }
        });

        folderContext.addEventListener('dragleave', event => {
            const dropTarget = event.target.closest('.folder-upload-zone');
            if (dropTarget) {
                dropTarget.classList.remove('drag-over');
            }
        });

        folderContext.addEventListener('drop', event => {
            const dropTarget = event.target.closest('.folder-upload-zone');
            if (!dropTarget) return;
            event.preventDefault();
            dropTarget.classList.remove('drag-over');
            const droppedFiles = Array.from(event.dataTransfer.files || []);
            if (!droppedFiles.length) return;
            if (typeof window.openLibraryUploadModal === 'function') {
                window.openLibraryUploadModal(currentFolderId, droppedFiles);
            }
        });
    }

    // Initial display
    populateYearFilter();
    populateTypeFilter();
    populateSubjectFilter();
    populateLessonFilter();
    populateTagFilter();
    populateLibrarySearchSuggestions();
    updateLibraryStats();
    selectFolder('all', document.getElementById('btn-all-materials'));
    updateLibraryDashboard();
}

function populateLibraryFolderTree() {
    const dynamicTreeContainer = document.getElementById('dynamic-folder-tree');
    if (!dynamicTreeContainer) return;

    let treeHtml = '';
    for (const [course, courseLabel] of Object.entries(COURSE_FOLDERS)) {
        treeHtml += `
            <div class="folder-card-group course-tree" data-course="${course}">
                <div class="tree-node course-node">
                    <button type="button" class="tree-toggle" data-folder="${course}" aria-expanded="false" title="${courseLabel} materials">
                        <span class="material-icons expand-icon">expand_more</span>
                        <span class="material-icons">folder</span>
                        <span class="folder-name">${course}</span>
                        <span class="folder-count">${courseLabel}</span>
                    </button>
                    <div class="tree-children hidden">
        `;
        for (const year of COURSE_YEARS) {
            const yearShort = year.split(' ')[0]; // e.g., "1st"
            const yearNumber = yearShort.replace(/\D/g, '');
            treeHtml += `
                <div class="tree-node year-node">
                    <button type="button" class="tree-toggle" data-folder="${course}-${yearShort}" title="${course} ${year} materials">
                        <span class="material-icons expand-icon">expand_more</span>
                        <span class="material-icons">filter_${yearNumber}</span>
                        <span class="folder-name">${year}</span>
                    </button>
                    <div class="tree-children hidden">
                        ${FOLDER_MATERIAL_CATEGORIES.map(category => `
                            <div class="tree-node type-node">
                                <button type="button" class="tree-leaf" data-folder="${course}-${yearShort}-${escapeHtml(category)}" title="${course} > ${year} > ${MATERIAL_CATEGORIES_DISPLAY[category]}">
                                    <span class="material-icons">${getCategoryIcon(category)}</span>
                                    <span class="folder-name">${MATERIAL_CATEGORIES_DISPLAY[category]}</span>
                                </button>
                            </div>
                        `).join('')}
                        ${getLessonsForSubject(course, year).map(lesson => `
                            <div class="tree-node lesson-node">
                                <button type="button" class="tree-leaf" data-folder="${course}-${yearShort}-${LESSON_FOLDER_MARKER}-${escapeHtml(lesson)}" title="${course} > ${year} > ${escapeHtml(lesson)}">
                                    <span class="material-icons">menu_book</span>
                                    <span class="folder-name">${escapeHtml(lesson)}</span>
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        treeHtml += `
                </div>
                </div>
            </div>
        `;
    }
    dynamicTreeContainer.innerHTML = treeHtml;
}

function switchLibraryCourse(course) {
    const normalizedCourse = course || 'all';
    document.querySelectorAll('.folder-card-group').forEach(group => {
        group.classList.toggle('hidden', normalizedCourse !== 'all' && group.dataset.course !== normalizedCourse);
    });
    document.querySelectorAll('#library-course-tabs .course-tab').forEach(tab => {
        tab.classList.toggle('active', tab.dataset.course === normalizedCourse);
    });
    document.querySelectorAll('.tree-toggle, .tree-leaf').forEach(el => el.classList.remove('active'));

    if (normalizedCourse === 'all') {
        selectFolder('all', document.getElementById('btn-all-materials'));
        return;
    }

    const courseOverviewBtn = document.querySelector(`.tree-toggle[data-folder="${normalizedCourse}"]`);
    if (courseOverviewBtn) {
        courseOverviewBtn.classList.add('active');
        selectFolder(normalizedCourse, courseOverviewBtn);
    } else {
        selectFolder(normalizedCourse);
    }
}

// No longer needed as folders are built dynamically and collapsed by default
// function collapseAllLibraryFolders() {
//     document.querySelectorAll('.tree-children').forEach(child => child.classList.add('hidden'));
//     document.querySelectorAll('.tree-toggle .expand-icon').forEach(icon => icon.textContent = 'expand_more');
// }

function populateYearFilter() {
    const yearSelect = document.getElementById('library-filter-year');
    if (!yearSelect) return;

    const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
    const currentValue = yearSelect.value;
    yearSelect.innerHTML = '<option value="">All Years</option>' +
        years.map(y => `<option value="${y.split(' ')[0]}" ${y.split(' ')[0] === currentValue ? 'selected' : ''}>${y}</option>`).join('');
}

function populateTypeFilter() {
    const typeSelect = document.getElementById('library-filter-type');
    if (!typeSelect) return;

    const currentValue = typeSelect.value;
    const typeOptions = ['PDF', 'Video', 'Handouts', 'Reference Books'];
    typeSelect.innerHTML = '<option value="">All File Types</option>' +
        typeOptions.map(type => `<option value="${escapeHtml(type)}" ${type === currentValue ? 'selected' : ''}>${escapeHtml(type)}</option>`).join('');
}

function populateSubjectFilter() {
    const subjectSelect = document.getElementById('library-filter-subject');
    if (!subjectSelect) return;
    const yearFilter = document.getElementById('library-filter-year').value;
    
    const subjects = getAllLibraryFiles()
        .filter(file => !yearFilter || String(file.year || '').startsWith(yearFilter))
        .map(file => file.subject || file.topic)
        .filter(Boolean);

    const uniqueSubjects = [...new Set(subjects)].sort();
    const currentValue = subjectSelect.value;
    subjectSelect.innerHTML = '<option value="">All Subjects / Topics</option>' + 
        uniqueSubjects.map(s => `<option value="${s}" ${s === currentValue ? 'selected' : ''}>${s}</option>`).join('');
    populateLessonFilter();
}

function getLessonsForSubject(course, year, subject = '') {
    const uploadedLessons = getAllLibraryFiles()
        .filter(file => {
            const fileYear = file.year || getYearForSubject(file.subject, file.discipline);
            return (!course || file.discipline === course) &&
                (!year || fileYear === year) &&
                (!subject || file.subject === subject);
        })
        .map(file => file.lesson)
        .filter(Boolean);
    return [...new Set(uploadedLessons)].sort((a, b) => {
        const left = Number(String(a).match(/\d+/)?.[0] || 0);
        const right = Number(String(b).match(/\d+/)?.[0] || 0);
        if (left && right && left !== right) return left - right;
        return String(a).localeCompare(String(b));
    });
}

function populateLessonFilter() {
    const lessonSelect = document.getElementById('library-filter-lesson');
    if (!lessonSelect) return;
    const subjectFilter = document.getElementById('library-filter-subject').value;
    const uploadedFiles = getAllLibraryFiles();
    
    let lessons = uploadedFiles
        .filter(f => (!subjectFilter || f.subject === subjectFilter) && (!currentFolderId || currentFolderId === 'all' || getMaterialsByFolder(currentFolderId).some(m => m.id === f.id)))
        .map(f => f.lesson).filter(Boolean);

    const uniqueLessons = [...new Set(lessons)].sort((a, b) => {
        const left = Number(String(a).match(/\d+/)?.[0] || 0);
        const right = Number(String(b).match(/\d+/)?.[0] || 0);
        if (left && right && left !== right) return left - right;
        return String(a).localeCompare(String(b));
    });
    lessonSelect.innerHTML = '<option value="">All Lessons</option>' + 
        uniqueLessons.map(l => `<option value="${l}">${l}</option>`).join('');
}

function populateTagFilter() {
    const tagSelect = document.getElementById('library-filter-tag');
    if (!tagSelect) return;
    const uploadedFiles = getMaterialsByFolder(currentFolderId || 'all'); // Filter tags based on current folder
    const tags = uploadedFiles.flatMap(file => normalizeTags(file.tags));
    const uniqueTags = [...new Set(tags)].sort();
    const currentValue = tagSelect.value;
    tagSelect.innerHTML = '<option value="">All Tags</option>' +
        uniqueTags.map(tag => `<option value="${escapeHtml(tag)}" ${tag === currentValue ? 'selected' : ''}>${escapeHtml(tag)}</option>`).join('');
}

function populateLibrarySearchSuggestions() {
    const datalist = document.getElementById('library-search-suggestions');
    if (!datalist) return;
    const files = getAllLibraryFiles();
    const suggestions = new Set();

    Object.entries(COURSE_FOLDERS).forEach(([course, courseLabel]) => {
        suggestions.add(courseLabel);
        COURSE_YEARS.forEach(year => {
            suggestions.add(`${course} ${year}`);
            getLessonsForSubject(course, year).forEach(lesson => suggestions.add(lesson));
            FOLDER_MATERIAL_CATEGORIES.forEach(category => suggestions.add(category));
        });
        FOLDER_MATERIAL_CATEGORIES.forEach(category => suggestions.add(category));
    });

    files.forEach(file => {
        suggestions.add(getMaterialTitle(file));
        if (file.discipline) suggestions.add(file.discipline);
        if (file.year) suggestions.add(file.year);
        if (file.subject) suggestions.add(file.subject);
        if (file.topic) suggestions.add(file.topic);
        if (file.lesson) suggestions.add(file.lesson);
        if (file.materialCategory) suggestions.add(file.materialCategory);
        normalizeTags(file.tags).forEach(tag => suggestions.add(tag));
    });

    datalist.innerHTML = [...suggestions]
        .filter(Boolean)
        .sort()
        .slice(0, 80)
        .map(value => `<option value="${escapeHtml(value)}"></option>`)
        .join('');
}

function applySearchSuggestion(value) {
    const term = String(value || '').trim();
    if (!term) return;
    const match = findFolderForSearchTerm(term);
    if (match) {
        const target = Array.from(document.querySelectorAll('.tree-leaf, .tree-toggle'))
            .find(button => button.dataset.folder === match || button.getAttribute('onclick')?.includes(match));
        if (target) {
            revealFolderButton(target);
            selectFolder(match, target);
        } else {
            selectFolder(match);
        }
    }
}

function findFolderForSearchTerm(term) {
    const normalizedTerm = term.toLowerCase();
    for (const course of Object.keys(COURSE_FOLDERS)) {
        for (const year of COURSE_YEARS) {
            const yearShort = year.split(' ')[0];
            const lesson = getLessonsForSubject(course, year).find(item => item.toLowerCase() === normalizedTerm);
            if (lesson) {
                return `${course}-${yearShort}-${LESSON_FOLDER_MARKER}-${lesson}`;
            }
        }
    }
    const file = getAllLibraryFiles().find(item =>
        [getMaterialTitle(item), item.subject, item.topic, item.lesson, item.year, getMaterialCategory(item)]
            .filter(Boolean)
            .some(value => String(value).toLowerCase() === normalizedTerm)
    );
    if (!file) return '';
    const year = file.year || getYearForSubject(file.subject, file.discipline);
    const yearShort = year ? year.split(' ')[0] : '';
    return [file.discipline, yearShort, file.subject, getMaterialCategory(file)].filter(Boolean).join('-');
}

function revealFolderButton(button) {
    const courseTree = button.closest('.course-tree');
    if (courseTree && courseTree.classList.contains('hidden')) {
        document.querySelectorAll('.course-tree').forEach(tree => tree.classList.add('hidden'));
        courseTree.classList.remove('hidden');
        const course = courseTree.dataset.course;
        document.querySelectorAll('.course-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.course === course);
        });
    }

    let parent = button.closest('.tree-children');
    while (parent) {
        parent.classList.remove('hidden');
        const toggle = parent.previousElementSibling;
        const icon = toggle?.querySelector('.expand-icon');
        if (icon) icon.textContent = 'expand_less';
        if (toggle) toggle.setAttribute('aria-expanded', 'true');
        parent = parent.parentElement?.closest('.tree-children');
    }
}

function getYearForSubject(subject, course) {
    const match = getAllLibraryFiles().find(file =>
        (!course || file.discipline === course) &&
        subject &&
        (file.subject === subject || file.topic === subject) &&
        file.year
    );
    return match?.year || '';
}

function getAllLibraryFiles() {
    try {
        const savedFiles = JSON.parse(localStorage.getItem('coeLearningFiles') || '[]');
        return Array.isArray(savedFiles) ? savedFiles : [];
    } catch (error) {
        return [];
    }
}

function normalizeTags(tags) {
    if (Array.isArray(tags)) return tags.map(tag => String(tag).trim()).filter(Boolean);
    return String(tags || '').split(',').map(tag => tag.trim()).filter(Boolean);
}

function getMaterialTitle(material) {
    return material.title || material.name || 'Untitled Material';
}

function getMaterialCategory(material) {
    if (material.materialCategory) {
        return String(material.materialCategory).toLowerCase().includes('reviewer') ? 'Handouts' : material.materialCategory;
    }
    if (material.type === 'Google Drive Link' || material.type === 'Link') return 'GDrive Links';
    if (material.type === 'Video') return 'Video Lectures';
    if (material.type === 'PDF' || String(material.fileType || '').includes('pdf')) return 'Handouts';
    if (String(material.type || '').toLowerCase().includes('reviewer')) return 'Handouts';
    return 'Lessons';
}

function getDisplayType(material) {
    const type = String(material.type || '').toLowerCase();
    if (type.includes('google') || type === 'link') return 'Google Drive Link';
    if (type.includes('video')) return 'Video';
    if (type.includes('pdf')) return 'PDF';
    if (type.includes('image')) return 'Image';
    if (type.includes('reviewer')) return 'Reviewer';
    if (type.includes('reference')) return 'Reference Book';
    if (type.includes('lesson')) return 'Lesson';
    return material.type || 'Document';
}

function getCategoryIcon(category) {
    const icons = {
        'Reference Books': 'auto_stories',
        'Handouts': 'fact_check',
        'Video Lectures': 'smart_display',
        'Lessons': 'menu_book',
        'GDrive Links': 'add_to_drive'
    };
    return icons[category] || 'folder';
}

function getMaterialSource(material) {
    return material.file || material.content || material.externalUrl || '';
}

function isRecentlyUpdated(material) {
    const uploaded = new Date(material.uploadedAt || material.lastModified || 0);
    if (Number.isNaN(uploaded.getTime())) return false;
    const ageMs = Date.now() - uploaded.getTime();
    return ageMs >= 0 && ageMs <= 1000 * 60 * 60 * 24 * 7;
}

function getHoverPreviewText(material) {
    const type = getDisplayType(material);
    if (type === 'Video') return 'Video preview available. Open to play without leaving the library.';
    if (type === 'PDF') return 'PDF preview available. Open to review before downloading.';
    if (type === 'Google Drive Link') return 'Cloud link. Opens safely in a new tab.';
    const source = String(getMaterialSource(material) || '').trim();
    if (material.previewType === 'text' && source) {
        return `${source.slice(0, 140)}${source.length > 140 ? '...' : ''}`;
    }
    return `${getMaterialCategory(material)} for ${material.subject || material.lesson || 'this folder'}.`;
}

function getSafeExternalUrl(value) {
    try {
        const url = new URL(String(value || ''));
        const allowedHosts = ['drive.google.com', 'docs.google.com', 'youtube.com', 'www.youtube.com'];
        return ['https:', 'http:'].includes(url.protocol) && allowedHosts.includes(url.hostname.toLowerCase())
            ? url.toString()
            : '';
    } catch (error) {
        return '';
    }
}

function isCurrentUserEditor() {
    return String(libraryCurrentUser.role || '').toUpperCase() === 'ADMIN';
}

function getTreeChildren(toggleBtn) {
    if (!toggleBtn) return null;
    const nextSibling = toggleBtn.nextElementSibling;
    if (nextSibling?.classList.contains('tree-children')) {
        return nextSibling;
    }
    return toggleBtn.parentElement?.querySelector(':scope > .tree-children') || null;
}

function toggleFolderTree(element, children) {
    if (!children) {
        children = getTreeChildren(element);
    }
    if (children && children.classList.contains('tree-children')) {
        const isHidden = children.classList.contains('hidden');
        children.classList.toggle('hidden', !isHidden); // Toggle based on current hidden state
        element.setAttribute('aria-expanded', String(isHidden));
        
        const icon = element.querySelector('.expand-icon');
        if (icon) {
            icon.textContent = isHidden ? 'expand_less' : 'expand_more';
        }
    }
}

function filterFolderTree(e) {
    const searchTerm = String(e.target.value || '').trim().toLowerCase();
    const treeNodes = document.querySelectorAll('.tree-node');
    
    treeNodes.forEach(node => {
        const folderText = Array.from(node.querySelectorAll('.folder-name'))
            .map(el => el.textContent.toLowerCase())
            .join(' ');
        const matches = !searchTerm || folderText.includes(searchTerm);
        node.style.display = matches ? 'block' : 'none';
        if (matches) {
            let parentFolder = node.parentElement?.closest('.tree-children')?.previousElementSibling?.closest('.tree-node');
            while (parentFolder) {
                parentFolder.style.display = 'block';
                parentFolder = parentFolder.parentElement?.closest('.tree-children')?.previousElementSibling?.closest('.tree-node');
            }
        }
    });

    if (searchTerm) {
        document.querySelectorAll('.tree-node').forEach(node => {
            if (node.style.display === 'none') return;
            let parent = node.parentElement?.closest('.tree-children');
            while (parent) {
                parent.classList.remove('hidden');
                const toggle = parent.previousElementSibling;
                if (toggle) toggle.setAttribute('aria-expanded', 'true');
                const icon = toggle?.querySelector('.expand-icon');
                if (icon) icon.textContent = 'expand_less';
                parent = parent.parentElement?.closest('.tree-children');
            }
        });
    }

    const folderCardGroups = document.querySelectorAll('.folder-card-group');
    folderCardGroups.forEach(group => {
        const hasVisibleNodes = Array.from(group.querySelectorAll('.tree-node')).some(node => node.style.display !== 'none');
        group.classList.toggle('hidden', !hasVisibleNodes);
    });
}

function selectFolder(folderId, element) {
    currentFolderId = folderId;
    window.currentFolderId = folderId;
    if (element) {
        revealFolderButton(element);
    }
    
    // Sync top bar filters
    const yearSelect = document.getElementById('library-filter-year');
    const subjectSelect = document.getElementById('library-filter-subject');
    const typeSelect = document.getElementById('library-filter-type');
    const lessonSelect = document.getElementById('library-filter-lesson');
    if (folderId === 'all') {
        if (yearSelect) yearSelect.value = '';
        if (subjectSelect) subjectSelect.value = '';
        if (typeSelect) typeSelect.value = '';
        if (lessonSelect) lessonSelect.value = '';
    } else {
        const parts = parseFolderParts(folderId);
        if (parts.yearShort && yearSelect) {
            yearSelect.value = parts.yearShort;
        } else if (yearSelect) {
            yearSelect.value = '';
        }
        populateSubjectFilter(); // Re-populate subjects based on selected year
        if (parts.subject && subjectSelect) {
            subjectSelect.value = parts.subject;
        } else if (subjectSelect) {
            subjectSelect.value = '';
        }
        populateLessonFilter(); // Re-populate lessons based on selected subject
        if (lessonSelect) {
            lessonSelect.value = parts.lesson || '';
        }
        if (parts.category && typeSelect) {
            typeSelect.value = MATERIAL_CATEGORIES_DISPLAY[parts.category] || parts.category;
        } else if (typeSelect) {
            typeSelect.value = '';
        }
    }
    populateLessonFilter(); // Always call to ensure lessons are updated
    populateTagFilter(); // Always call to ensure tags are updated
    
    // Update active state
    document.querySelectorAll('.tree-toggle, .tree-leaf').forEach(el => {
        el.classList.remove('active');
    });
    if (element) {
        element.classList.add('active');
    }

    // Update breadcrumb
    updateBreadcrumb(folderId);
    updateFolderContext(folderId);

    // Display materials for this folder
    displayMaterialCards(folderId);

    // Update Right Panel Suggestions
    displayRelatedMaterials(folderId);
    displayRelatedQA(folderId);
}

function updateBreadcrumb(folderId) {
    const breadcrumb = document.getElementById('library-breadcrumb');
    if (!breadcrumb) return;
    const parts = parseFolderParts(folderId);
    breadcrumb.textContent = [parts.courseLabel, parts.year, parts.subject, parts.category, parts.lesson].filter(Boolean).join(' > ') || 'All Materials';
}

function parseFolderParts(folderId) {
    if (!folderId || folderId === 'all') {
        return { course: '', courseLabel: 'All Materials', yearShort: '', year: '', subject: '', category: '', lesson: '' };
    }
    const parts = folderId.split('-');
    const course = parts[0] || '';
    const yearShort = parts[1] || '';
    const year = yearShort ? `${yearShort} Year` : '';
    const lessonMarkerIndex = parts.indexOf(LESSON_FOLDER_MARKER);
    const hasLesson = lessonMarkerIndex > -1;
    const hasCategory = !hasLesson && MATERIAL_CATEGORIES.includes(parts.at(-1));
    const subjectEnd = hasLesson ? lessonMarkerIndex : (hasCategory ? -1 : undefined);
    const subject = parts.length > 2 ? parts.slice(2, subjectEnd).join('-') : '';
    const category = hasCategory ? parts.at(-1) : '';
    const lesson = hasLesson ? parts.slice(lessonMarkerIndex + 1).join('-') : '';
    return {
        course,
        courseLabel: course === 'CE' ? 'Civil Engineering' : (course === 'EE' ? 'Electrical Engineering' : course),
        yearShort,
        year,
        subject,
        category,
        lesson
    };
}

function updateFolderContext(folderId) {
    const context = document.getElementById('library-folder-context');
    if (!context) return;
    const parts = parseFolderParts(folderId);
    const files = getMaterialsByFolder(folderId);
    const canUpload = Boolean(libraryCurrentUser);
    const labels = [parts.courseLabel, parts.year, parts.subject, parts.category, parts.lesson].filter(Boolean);
    const folderLabel = labels.join(' / ') || 'All Materials';
    const videos = files.filter(file => getDisplayType(file) === 'Video').length;
    const pdfs = files.filter(file => getDisplayType(file) === 'PDF').length;
    const updated = files.filter(isRecentlyUpdated).length;
    const bookmarked = getLibraryFolderBookmarks().includes(folderId || 'all');
    const uploadZone = '';

    context.innerHTML = `
        <div>
            <span class="folder-context-label">Folder Focus</span>
            <strong>${escapeHtml(folderLabel)}</strong>
        </div>
        <p>${files.length} material${files.length === 1 ? '' : 's'} | ${videos} video${videos === 1 ? '' : 's'} | ${pdfs} PDF${pdfs === 1 ? '' : 's'} | ${updated} new or updated</p>
        <div class="folder-context-actions">            
            ${canUpload ? `<button type="button" class="setting-btn folder-upload-btn">Upload Material</button>` : ''}
            <button type="button" class="folder-bookmark-btn ${bookmarked ? 'active' : ''}" data-action="bookmark-folder" title="Bookmark folder">
                <span class="material-icons">${bookmarked ? 'bookmark' : 'bookmark_border'}</span>
            </button>
        </div>
        ${uploadZone}
    `;
}

function displayMaterialCards(folderId) {
    folderId = folderId || currentFolderId;
    
    let materials = getMaterialsByFolder(folderId);
    
    // Apply filters
    const typeFilter = document.getElementById('library-filter-type').value;
    const yearFilter = document.getElementById('library-filter-year').value;
    const subjectFilter = document.getElementById('library-filter-subject').value;
    const lessonFilter = document.getElementById('library-filter-lesson').value;
    const tagFilter = document.getElementById('library-filter-tag')?.value || '';
    const searchTerm = document.getElementById('library-search-enhanced').value.toLowerCase();
    const sortBy = document.getElementById('library-filter-sort').value;

    materials = materials.filter(m => {        
        const materialType = getDisplayType(m);
        const tags = normalizeTags(m.tags);
        const title = getMaterialTitle(m);
        const materialCategory = getMaterialCategory(m);
        const typeMatch = !typeFilter ||
            materialType === typeFilter || // Match by display type (e.g., 'PDF', 'Video')
            materialCategory === typeFilter ||
            MATERIAL_CATEGORIES_DISPLAY[materialCategory] === typeFilter || // Match by category display name
            (typeFilter === 'Handouts' && materialCategory === 'Handouts') ||
            (typeFilter === 'Reference Books' && materialCategory === 'Reference Books') ||
            (typeFilter === 'Google Drive Link' && materialType === 'Google Drive Link'); // Specific for GDrive
        const yearMatch = !yearFilter || String(m.year || getYearForSubject(m.subject, m.discipline)).startsWith(yearFilter);
        const subjectMatch = !subjectFilter || m.subject === subjectFilter;
        const lessonMatch = !lessonFilter || m.lesson === lessonFilter;
        const tagMatch = !tagFilter || tags.includes(tagFilter);

        const searchMatch = !searchTerm || 
            title.toLowerCase().includes(searchTerm) ||
            String(m.subject || '').toLowerCase().includes(searchTerm) ||
            String(m.materialCategory || '').toLowerCase().includes(searchTerm) ||
            String(m.version || '').toLowerCase().includes(searchTerm) ||
            tags.join(' ').toLowerCase().includes(searchTerm) ||
            (m.lesson && m.lesson.toLowerCase().includes(searchTerm));
        return typeMatch && yearMatch && subjectMatch && lessonMatch && tagMatch && searchMatch;
    });

    // Sort
    materials.sort((a, b) => {
        switch(sortBy) {
            case 'recent': return new Date(b.uploadedAt || 0) - new Date(a.uploadedAt || 0);
            case 'mostviewed': return (b.views || 0) - (a.views || 0);
            case 'name': return getMaterialTitle(a).localeCompare(getMaterialTitle(b));
            case 'oldest': return new Date(a.uploadedAt || 0) - new Date(b.uploadedAt || 0);
            default: return 0;
        }
    });

    const container = document.getElementById('library-cards-container');
    if (!container) return;
    if (materials.length === 0) {
        container.classList.remove('list-view');
        container.innerHTML = '<p class="empty-library">No uploaded materials yet. New files will appear here after someone uploads them.</p>';
        updateLibraryStats([]);
        return;
    }

    if (currentLibraryView === 'list') {
        container.classList.add('list-view'); // Add class for list view styling
        container.innerHTML = `
            <div class="library-table-header">
                <span>Title</span>
                <span>Type</span>
                <span>Lesson / Subject</span>
                <span>Uploaded</span>
                <span>Actions</span>
            </div>
            ${materials.map(material => createClassroomMaterialRow(material)).join('')}
        `;
    } else {
        container.classList.remove('list-view'); // Remove class for grid view styling
        container.innerHTML = materials.map(material => createMaterialCard(material)).join('');
    }

    // Add click listeners
    document.querySelectorAll('.material-card, .material-row').forEach(card => {
        card.addEventListener('click', function() {
            const matId = this.dataset.materialId;
            openMaterialDetail(matId);
        });
    });

    updateLibraryStats(materials);
}

// New function for creating material cards (grid view)
function getMaterialPathLabel(material) {
    return [material.discipline, material.year || getYearForSubject(material.subject, material.discipline), material.subject, material.lesson]
        .filter(Boolean)
        .join(' / ');
}

function getMaterialToneClass(materialType, materialCategory) {
    const normalized = `${materialType} ${materialCategory}`.toLowerCase();
    if (normalized.includes('video')) return 'file-tone-video';
    if (normalized.includes('reference')) return 'file-tone-reference';
    if (normalized.includes('handout') || normalized.includes('pdf')) return 'file-tone-pdf';
    if (normalized.includes('link') || normalized.includes('drive')) return 'file-tone-link';
    return 'file-tone-lesson';
}

function createMaterialCard(material) {
    const isCompleted = isLibraryMaterialCompleted(material.id);
    const isBookmarked = isLibraryMaterialBookmarked(material.id);
    const materialType = getDisplayType(material);
    const materialCategory = getMaterialCategory(material);
    const title = getMaterialTitle(material);
    const tags = normalizeTags(material.tags);
    const dateDisplay = material.uploadedAt ? formatShortDate(material.uploadedAt) : 'Recent';
    const uploader = material.uploadedBy || material.ownerUsername || 'Unknown';
    const canEditDelete = isCurrentUserEditor() ||
        String(material.ownerUsername || '').toLowerCase() === String(libraryCurrentUser.username || '').toLowerCase();
    const categoryLabel = MATERIAL_CATEGORIES_DISPLAY[materialCategory] || materialCategory;
    const previewText = material.description || getHoverPreviewText(material);
    const toneClass = getMaterialToneClass(materialType, materialCategory);
    const pathLabel = getMaterialPathLabel(material) || 'General Library';
    const newClass = isRecentlyUpdated(material) ? 'is-new' : '';

    return `
        <article class="material-card classroom-post-card ${toneClass} ${newClass} ${isCompleted ? 'completed' : ''}" data-material-id="${material.id}">
            <div class="post-file-icon" aria-hidden="true">
                <span class="material-icons">${getMaterialTypeIcon(materialType)}</span>
            </div>
            <div class="post-main">
                <div class="post-meta-line">
                    <span class="post-type-chip">${escapeHtml(categoryLabel)}</span>
                    <span>${escapeHtml(materialType)}</span>
                    <span>${escapeHtml(dateDisplay)}</span>
                </div>
                <h3>${escapeHtml(title)}</h3>
                <p class="material-card-description">${escapeHtml(previewText)}</p>
                <div class="post-folder-path">
                    <span class="material-icons">folder_open</span>
                    <span>${escapeHtml(pathLabel)}</span>
                </div>
                <div class="material-hover-preview">
                    <strong>Preview</strong>
                    <span>${escapeHtml(getHoverPreviewText(material))}</span>
                </div>
                <div class="tag-row">
                    ${tags.slice(0, 3).map(tag => `<span class="tag-chip muted">${escapeHtml(tag)}</span>`).join('')}
                    ${isCompleted ? '<span class="tag-chip">Completed</span>' : ''}
                </div>
            </div>
            <div class="material-card-quick-actions">
                <button class="icon-action-btn" onclick="event.stopPropagation(); openMaterialDetail('${material.id}');" title="View" aria-label="View ${escapeHtml(title)}">
                    <span class="material-icons">visibility</span>
                </button>
                <button class="icon-action-btn" onclick="event.stopPropagation(); downloadMaterial('${material.id}');" title="Download" aria-label="Download ${escapeHtml(title)}">
                    <span class="material-icons">download</span>
                </button>
                <button class="icon-action-btn" onclick="event.stopPropagation(); openMaterialComments('${material.id}');" title="Comment" aria-label="Comment on ${escapeHtml(title)}">
                    <span class="material-icons">comment</span>
                </button>
                <button class="icon-action-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmarkFromCard('${material.id}');" title="${isBookmarked ? 'Remove bookmark' : 'Bookmark'}" aria-label="${isBookmarked ? 'Remove bookmark' : 'Bookmark'}">
                    <span class="material-icons">${isBookmarked ? 'bookmark' : 'bookmark_border'}</span>
                </button>
                <button class="icon-action-btn ${isCompleted ? 'active' : ''}" onclick="event.stopPropagation(); toggleCompleteFromCard('${material.id}');" title="${isCompleted ? 'Mark incomplete' : 'Mark complete'}" aria-label="${isCompleted ? 'Mark incomplete' : 'Mark complete'}">
                    <span class="material-icons">${isCompleted ? 'check_circle' : 'check_circle_outline'}</span>
                </button>
                ${canEditDelete ? `
                    <button class="icon-action-btn" onclick="event.stopPropagation(); window.openEditFileModal('${material.id}');" title="Edit" aria-label="Edit">
                        <span class="material-icons">edit</span>
                    </button>
                    <button class="icon-action-btn danger" onclick="event.stopPropagation(); window.deleteUploadedFile('${material.id}');" title="Delete" aria-label="Delete">
                        <span class="material-icons">delete</span>
                    </button>
                ` : ''}
                <span class="post-uploader">${escapeHtml(uploader)}</span>
            </div>
        </article>
    `;
}

function createMaterialRow(material) {
    const isCompleted = isLibraryMaterialCompleted(material.id);
    const isBookmarked = isLibraryMaterialBookmarked(material.id);
    const materialType = getDisplayType(material);
    const materialCategory = getMaterialCategory(material);
    const title = getMaterialTitle(material);
    const tags = normalizeTags(material.tags);
    const dateDisplay = material.uploadedAt ? formatShortDate(material.uploadedAt) : 'Recent';
    const categoryLabel = MATERIAL_CATEGORIES_DISPLAY[materialCategory] || materialCategory;
    const toneClass = getMaterialToneClass(materialType, materialCategory);
    const pathLabel = getMaterialPathLabel(material) || 'General Library';

    return `
        <div class="material-row classroom-post-row ${toneClass} ${isCompleted ? 'completed' : ''}" data-material-id="${material.id}">
            <div class="row-title">
                <span class="material-icon-row material-icons">${getMaterialTypeIcon(materialType)}</span>
                <div>
                    <strong>${escapeHtml(title)}</strong>                    
                    <p>${escapeHtml(materialCategory)} • ${escapeHtml(materialType)} ${tags.length ? '| ' + tags.slice(0,3).join(', ') : ''}</p>
                </div>
            </div>
            <span class="post-type-chip">${escapeHtml(categoryLabel)}</span>
            <span>${escapeHtml(material.lesson || 'General')}</span>
            <span>${escapeHtml(dateDisplay)}</span>
            <span class="row-actions">
                <button class="icon-action-btn" onclick="event.stopPropagation(); openMaterialDetail('${material.id}');" title="View" aria-label="View">
                    <span class="material-icons">visibility</span>
                </button>
                <button class="icon-action-btn" onclick="event.stopPropagation(); downloadMaterial('${material.id}');" title="Download" aria-label="Download">
                    <span class="material-icons">download</span>
                </button>
                <button class="icon-action-btn" onclick="event.stopPropagation(); openMaterialComments('${material.id}');" title="Comment" aria-label="Comment">
                    <span class="material-icons">comment</span>
                </button>
                <button class="icon-action-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmarkFromCard('${material.id}');" title="Bookmark" aria-label="Bookmark">
                    <span class="material-icons">${isBookmarked ? 'bookmark' : 'bookmark_border'}</span>
                </button>
            </span>
        </div>
    `;
}

function createClassroomMaterialRow(material) {
    const isCompleted = isLibraryMaterialCompleted(material.id);
    const isBookmarked = isLibraryMaterialBookmarked(material.id);
    const materialType = getDisplayType(material);
    const materialCategory = getMaterialCategory(material);
    const title = getMaterialTitle(material);
    const tags = normalizeTags(material.tags);
    const dateDisplay = material.uploadedAt ? formatShortDate(material.uploadedAt) : 'Recent';
    const categoryLabel = MATERIAL_CATEGORIES_DISPLAY[materialCategory] || materialCategory;
    const toneClass = getMaterialToneClass(materialType, materialCategory);
    const pathLabel = getMaterialPathLabel(material) || 'General Library';

    return `
        <div class="material-row classroom-post-row ${toneClass} ${isCompleted ? 'completed' : ''}" data-material-id="${material.id}">
            <div class="row-title">
                <span class="material-icon-row material-icons">${getMaterialTypeIcon(materialType)}</span>
                <div>
                    <strong>${escapeHtml(title)}</strong>
                    <p>${escapeHtml(pathLabel)}${tags.length ? ' | ' + escapeHtml(tags.slice(0, 3).join(', ')) : ''}</p>
                </div>
            </div>
            <span class="post-type-chip">${escapeHtml(categoryLabel)}</span>
            <span>${escapeHtml(material.lesson || 'General')}</span>
            <span>${escapeHtml(dateDisplay)}</span>
            <span class="row-actions">
                <button class="icon-action-btn" onclick="event.stopPropagation(); openMaterialDetail('${material.id}');" title="View" aria-label="View">
                    <span class="material-icons">visibility</span>
                </button>
                <button class="icon-action-btn" onclick="event.stopPropagation(); downloadMaterial('${material.id}');" title="Download" aria-label="Download">
                    <span class="material-icons">download</span>
                </button>
                <button class="icon-action-btn" onclick="event.stopPropagation(); openMaterialComments('${material.id}');" title="Comment" aria-label="Comment">
                    <span class="material-icons">comment</span>
                </button>
                <button class="icon-action-btn ${isBookmarked ? 'active' : ''}" onclick="event.stopPropagation(); toggleBookmarkFromCard('${material.id}');" title="Bookmark" aria-label="Bookmark">
                    <span class="material-icons">${isBookmarked ? 'bookmark' : 'bookmark_border'}</span>
                </button>
            </span>
        </div>
    `;
}

function toggleBookmarkFromCard(id) {
    currentMaterial = { id };
    toggleBookmark();
    displayMaterialCards(currentFolderId);
}

function toggleCompleteFromCard(id) {
    currentMaterial = { id };
    toggleMaterialComplete();
    displayMaterialCards(currentFolderId);
}

function openMaterialComments(materialId) {
    openMaterialDetail(materialId);
    setTimeout(() => {
        const commentBox = document.getElementById('comment-text');
        if (commentBox) {
            commentBox.focus();
        }
    }, 120);
}

function displayRelatedMaterials(folderId) {
    const container = document.getElementById('related-materials');
    if (!container) return;

    if (!folderId || folderId === 'all') {
        container.innerHTML = '<p class="empty-state">Select a specific course or year to see suggestions</p>';
        return;
    }

    const parts = parseFolderParts(folderId);
    const course = parts.course;
    const allMaterials = getAllLibraryFiles();

    // Find materials in same course but different subject
    const related = allMaterials
        .filter(m => m.discipline === course && (!parts.subject || m.subject !== parts.subject))
        .slice(0, 3);

    if (related.length === 0) {
        container.innerHTML = '<p class="empty-state">No related materials yet</p>';
        return;
    }

    container.innerHTML = related.map(m => `
        <div class="related-item" onclick="openMaterialDetail('${m.id}')">
            <span class="material-icons">${getMaterialTypeIcon(m.type)}</span>
            <div class="related-info">
                <span class="related-title">${escapeHtml(m.title)}</span>
                <span class="related-meta">${m.type} • ${m.subject || m.lesson}</span>
            </div>
        </div>
    `).join('');
}

function displayRelatedQA(folderId) {
    const container = document.getElementById('related-qa');
    if (!container) return;

    if (!folderId || folderId === 'all') {
        container.innerHTML = '<p class="empty-state">No related questions yet</p>';
        return;
    }

    const questions = window.qaManager ? window.qaManager.getQuestions() : JSON.parse(localStorage.getItem('coeQAHubQuestions') || '[]');
    const subject = parseFolderParts(folderId).subject;

    const related = questions.filter(q => q.subject === subject).slice(0, 3);

    container.innerHTML = related.length ? related.map(q => `
        <div class="qa-quick-item" onclick="window.qaManager.openQuestionDetail('${q.id}')">
            <span class="material-icons">help_outline</span>
            <span class="qa-title">${escapeHtml(q.title)}</span>
        </div>
    `).join('') : '<p class="empty-state">No related questions found.</p>';
}

function getMaterialsByFolder(folderId) {
    const uploadedFiles = getAllLibraryFiles();
    
    if (!folderId || folderId === 'all') return uploadedFiles;

    const parts = parseFolderParts(folderId);
    const course = parts.course;
    const yearShort = parts.yearShort;
    const category = parts.category;
    const subject = parts.subject;
    const lesson = parts.lesson;

    return uploadedFiles.filter(f => {
        // Filter by course
        if (course && f.discipline !== course) return false;
        if (category && getMaterialCategory(f) !== category) return false;
        if (lesson && f.lesson !== lesson) return false;

        // If specific subject is selected
        if (subject && f.subject !== subject && f.topic !== subject) {
            return false;
        }

        // If year level is selected (e.g., "1st") but no subject
        if (yearShort) {
            const yearKey = yearShort + ' Year';
            return f.year === yearKey;
        }

        return true;
    });
}

function openMaterialDetail(materialId) {
    const uploadedFiles = getAllLibraryFiles();
    currentMaterial = uploadedFiles.find(f => f.id === materialId);

    if (!currentMaterial) return;
    const detailMaterialType = getDisplayType(currentMaterial);
    const detailMaterialCategory = getMaterialCategory(currentMaterial);

    // Increment views
    if (!currentMaterial.views) currentMaterial.views = 0;
    currentMaterial.views++;
    const files = JSON.parse(localStorage.getItem('coeLearningFiles') || '[]');
    const index = files.findIndex(f => f.id === materialId);
    if (index !== -1) {
        files[index].views = currentMaterial.views;
        localStorage.setItem('coeLearningFiles', JSON.stringify(files));
    }

    // Populate modal
    const icon = getMaterialTypeIcon(currentMaterial.type);
    document.getElementById('detail-material-icon').textContent = icon;
    document.getElementById('detail-material-title').textContent = currentMaterial.title;
    document.getElementById('detail-material-metadata').textContent = `${MATERIAL_CATEGORIES_DISPLAY[detailMaterialCategory] || detailMaterialCategory} | ${currentMaterial.subject || 'General'} | ${currentMaterial.lesson || 'General'}`;
    
    document.getElementById('detail-material-title').textContent = getMaterialTitle(currentMaterial);
    document.getElementById('detail-material-metadata').textContent = `${detailMaterialCategory} | ${currentMaterial.subject || 'General'} | ${currentMaterial.lesson || 'General'}`;
    document.getElementById('detail-type').textContent = detailMaterialType;
    document.getElementById('detail-lesson').textContent = currentMaterial.lesson || 'Not specified';
    document.getElementById('detail-year').textContent = currentMaterial.year || getYearForSubject(currentMaterial.subject, currentMaterial.discipline) || 'Not specified';
    document.getElementById('detail-subject').textContent = currentMaterial.subject;
    document.getElementById('detail-version').textContent = currentMaterial.version || 'Original';
    document.getElementById('detail-tags').innerHTML = normalizeTags(currentMaterial.tags).map(tag => `<span class="tag-chip">${escapeHtml(tag)}</span>`).join('') || 'No tags';
    document.getElementById('detail-date').textContent = formatDate(currentMaterial.uploadedAt);
    document.getElementById('detail-uploader').textContent = currentMaterial.uploadedBy || 'Admin';
    document.getElementById('detail-views').textContent = currentMaterial.views;
    const canManageMaterial = isCurrentUserEditor() ||
        String(currentMaterial.ownerUsername || '').toLowerCase() === String(libraryCurrentUser.username || '').toLowerCase();
    document.getElementById('detail-access').textContent = canManageMaterial
        ? 'Editor / uploader access'
        : (currentMaterial.accessLevel || 'Shared with all users');

    // Preview
    const preview = document.getElementById('detail-preview');
    const previewSource = getMaterialSource(currentMaterial);
    if (currentMaterial.previewType === 'image' && isSafeImageSource(previewSource)) {
        preview.innerHTML = `<img src="${escapeHtml(previewSource)}" alt="Material preview">`;
    } else if (currentMaterial.previewType === 'pdf' && previewSource.startsWith('data:application/pdf')) {
        preview.innerHTML = `<iframe src="${escapeHtml(previewSource)}" title="PDF preview"></iframe>`;
    } else if (currentMaterial.previewType === 'video' && previewSource.startsWith('data:video')) { // Assuming data URL for video
        preview.innerHTML = `<video controls src="${escapeHtml(previewSource)}"></video>`;
    } else if (currentMaterial.previewType === 'link' || detailMaterialType === 'Google Drive Link') {
        const safeUrl = getSafeExternalUrl(currentMaterial.externalUrl || currentMaterial.content);
        preview.innerHTML = safeUrl
            ? `<div class="preview-placeholder"><span class="material-icons">${icon}</span><p>External classroom material opens in a new tab.</p><a class="preview-link" href="${safeUrl}" target="_blank" rel="noopener">Open Material</a></div>`
            : `<div class="preview-placeholder"><span class="material-icons">${icon}</span><p>Link preview not available</p></div>`;
    } else if (currentMaterial.previewType === 'text') {
        preview.innerHTML = `<pre class="file-preview-text">${escapeHtml(String(previewSource || 'No preview available'))}</pre>`;
    } else {
        preview.innerHTML = `<div class="preview-placeholder"><span class="material-icons">${icon}</span><p>File preview not available</p></div>`;
    }

    const downloadBtn = document.getElementById('download-material-btn');
    if (downloadBtn) {
        downloadBtn.innerHTML = detailMaterialType === 'Google Drive Link'
            ? '<span class="material-icons">open_in_new</span>Open Link' // Changed to open_in_new for consistency
            : '<span class="material-icons">download</span>Download';
    }

    // Bookmark and complete buttons
    updateMaterialActionButtons();

    // Reset preview notes state
    const summaryContainer = document.getElementById('preview-notes-result');
    if (summaryContainer) summaryContainer.innerHTML = '';
    
    const notesBtn = document.querySelector('.notes-btn');
    if (notesBtn) {
        notesBtn.disabled = false;
        notesBtn.innerHTML = '<span class="material-icons">notes</span> Preview Notes';
        notesBtn.classList.remove('success');
        
        // Show preview notes only for videos and PDFs.
        const isSupported = detailMaterialType === 'Video' || detailMaterialType === 'PDF';
        notesBtn.style.display = isSupported ? 'flex' : 'none';
    }

    // Load comments
    displayMaterialComments(materialId);

    // Show modal
    document.getElementById('material-detail-modal').style.display = 'block';
}

// New function for isSafeImageSource
function isSafeImageSource(value) {
    return /^(data:image\/[a-z0-9.+-]+;base64,|https?:\/\/)/i.test(String(value || ''));
}

function updateMaterialActionButtons() {
    if (!currentMaterial) return;

    const bookmarkBtn = document.getElementById('bookmark-btn');
    const completeBtn = document.getElementById('mark-complete-btn');
    const isBookmarked = isLibraryMaterialBookmarked(currentMaterial.id);
    const isCompleted = isLibraryMaterialCompleted(currentMaterial.id);

    if (bookmarkBtn) {
        bookmarkBtn.classList.toggle('active', isBookmarked);
        bookmarkBtn.innerHTML = isBookmarked ? 
            '<span class="material-icons">bookmark</span>Bookmarked' : 
            '<span class="material-icons">bookmark_border</span>Bookmark';
    }

    if (completeBtn) {
        completeBtn.classList.toggle('active', isCompleted);
        completeBtn.innerHTML = isCompleted ? 
            '<span class="material-icons">check_circle</span>Completed' : 
            '<span class="material-icons">check_circle_outline</span>Mark Complete';
    }
}

function generatePreviewNotes() {
    const summaryContainer = document.getElementById('preview-notes-result');
    const btn = event.currentTarget;
    
    btn.disabled = true;
    btn.innerHTML = '<span class="material-icons rotating">sync</span> Reading...';
    
    setTimeout(() => {
        summaryContainer.innerHTML = `
            <div class="preview-notes-box">
                <h5><span class="material-icons">notes</span> Preview Notes</h5>
                <p>This material covers <strong>${currentMaterial.subject || currentMaterial.lesson}</strong>. Review the main definitions, formulas, and sample applications before class discussion.</p>
            </div>
        `;
        btn.innerHTML = '<span class="material-icons">notes</span> Notes Ready';
        btn.classList.add('success');
    }, 1500);
}

function toggleBookmark() {
    if (!currentMaterial) return;

    const bookmarks = getLibraryBookmarks();
    const index = bookmarks.indexOf(currentMaterial.id);

    if (index > -1) {
        bookmarks.splice(index, 1);
    } else {
        bookmarks.push(currentMaterial.id);
    }

    localStorage.setItem(LOCAL_STORAGE_LIBRARY_BOOKMARKS, JSON.stringify(bookmarks));
    updateMaterialActionButtons();
    updateBookmarksList();
}

function toggleMaterialComplete() {
    if (!currentMaterial) return;

    const completed = getLibraryCompleted();
    const index = completed.indexOf(currentMaterial.id);

    if (index > -1) {
        completed.splice(index, 1);
    } else {
        completed.push(currentMaterial.id);
    }

    localStorage.setItem(LOCAL_STORAGE_LIBRARY_COMPLETED, JSON.stringify(completed));
    updateMaterialActionButtons();
    updateLibraryStats();
}

function displayMaterialComments(materialId) {
    const comments = getLibraryComments().filter(c => c.materialId === materialId);
    const commentsList = document.getElementById('comments-list');

    if (comments.length === 0) {
        commentsList.innerHTML = '<p class="empty-state">No comments yet. Be the first!</p>';
        return;
    }

    commentsList.innerHTML = comments.map(comment => `
        <div class="comment">
            <div class="comment-header">
                <strong class="commenter-name">${escapeHtml(comment.userName)}</strong>
                <span class="comment-date">${formatTimeAgo(comment.createdAt)}</span>
            </div>
            <p class="comment-text">${escapeHtml(comment.text)}</p>
        </div>
    `).join('');
}

function handleAddComment(e) {
    e.preventDefault();

    if (!currentMaterial) return;

    const commentText = document.getElementById('comment-text').value;

    if (!commentText.trim()) {
        alert('Please enter a comment');
        return;
    }

    const comment = {
        id: generateId('comment'),
        materialId: currentMaterial.id,
        userName: libraryCurrentUser.name || 'Anonymous',
        text: commentText,
        createdAt: new Date().toISOString()
    };

    const comments = getLibraryComments();
    comments.push(comment);
    localStorage.setItem(LOCAL_STORAGE_LIBRARY_COMMENTS, JSON.stringify(comments));

    document.getElementById('add-comment-form').reset();
    displayMaterialComments(currentMaterial.id);
}

function getLibraryBookmarks() {
    const stored = localStorage.getItem(LOCAL_STORAGE_LIBRARY_BOOKMARKS);
    return stored ? JSON.parse(stored) : [];
}

function getLibraryFolderBookmarks() {
    const stored = localStorage.getItem(LOCAL_STORAGE_LIBRARY_FOLDER_BOOKMARKS);
    return stored ? JSON.parse(stored) : [];
}

function toggleFolderBookmark(folderId) {
    const bookmarks = getLibraryFolderBookmarks();
    const index = bookmarks.indexOf(folderId);
    if (index > -1) {
        bookmarks.splice(index, 1);
    } else {
        bookmarks.push(folderId);
    }
    localStorage.setItem(LOCAL_STORAGE_LIBRARY_FOLDER_BOOKMARKS, JSON.stringify(bookmarks));
    updateFolderContext(folderId);
    updateBookmarksList();
}

function getLibraryComments() {
    const stored = localStorage.getItem(LOCAL_STORAGE_LIBRARY_COMMENTS);
    return stored ? JSON.parse(stored) : [];
}

function getLibraryCompleted() {
    const stored = localStorage.getItem(LOCAL_STORAGE_LIBRARY_COMPLETED);
    return stored ? JSON.parse(stored) : [];
}

function isLibraryMaterialBookmarked(materialId) {
    return getLibraryBookmarks().includes(materialId);
}

function isLibraryMaterialCompleted(materialId) {
    return getLibraryCompleted().includes(materialId);
}

function updateBookmarksList() {
    const bookmarks = getLibraryBookmarks();
    const folderBookmarks = getLibraryFolderBookmarks();
    const uploadedFiles = getAllLibraryFiles();
    const bookmarkedMaterials = uploadedFiles.filter(f => bookmarks.includes(f.id));

    const bookmarksList = document.getElementById('bookmarks-list');
    if (bookmarkedMaterials.length === 0 && folderBookmarks.length === 0) {
        bookmarksList.innerHTML = '<p class="empty-state">No bookmarks yet</p>';
        return;
    }

    const folderMarkup = folderBookmarks.map(folderId => {
        const parts = parseFolderParts(folderId);
        const title = [parts.courseLabel, parts.year, parts.subject, parts.category, parts.lesson].filter(Boolean).join(' / ') || 'All Materials';
        return `
            <div class="bookmark-item folder-bookmark-item" onclick="selectBookmarkedFolder('${escapeHtml(folderId)}')">
                <span class="material-icons">folder_special</span>
                <span class="bookmark-title">${escapeHtml(title)}</span>
            </div>
        `;
    }).join('');
    const materialMarkup = bookmarkedMaterials.map(material => `
        <div class="bookmark-item" onclick="openMaterialDetail('${material.id}')">
            <span class="material-icons">description</span>
            <span class="bookmark-title">${escapeHtml(getMaterialTitle(material))}</span>
        </div>
    `).join('');
    bookmarksList.innerHTML = folderMarkup + materialMarkup;
}

function selectBookmarkedFolder(folderId) {
    const button = Array.from(document.querySelectorAll('.tree-leaf, .tree-toggle')).find(node => node.dataset.folder === folderId);
    if (button) revealFolderButton(button);
    selectFolder(folderId, button || null);
}

function updateLibraryStats(scopeFiles = null) {
    const uploadedFiles = scopeFiles || getMaterialsByFolder(currentFolderId || 'all');
    const completed = getLibraryCompleted();

    const totalCount = document.getElementById('library-total-count');
    const videoCount = document.getElementById('library-video-count');
    const pdfCount = document.getElementById('library-pdf-count');
    const completedCount = document.getElementById('library-completed-count');
    const downloadCount = document.getElementById('library-download-count');

    if (totalCount) totalCount.textContent = uploadedFiles.length;
    if (videoCount) videoCount.textContent = uploadedFiles.filter(f => getDisplayType(f) === 'Video').length;
    if (pdfCount) pdfCount.textContent = uploadedFiles.filter(f => getDisplayType(f) === 'PDF').length;
    if (completedCount) completedCount.textContent = uploadedFiles.filter(file => completed.includes(file.id)).length;
    if (downloadCount) downloadCount.textContent = uploadedFiles.reduce((total, file) => total + Number(file.downloads || 0), 0);

    updateBookmarksList();
    updateLibraryDashboard();
}

function updateLibraryDashboard() {
    const uploadedFiles = getAllLibraryFiles();
    const totalEl = document.getElementById('library-dashboard-total');
    const pdfEl = document.getElementById('library-dashboard-pdf');
    const videoEl = document.getElementById('library-dashboard-video');
    const downloadEl = document.getElementById('library-dashboard-downloads');
    const thisWeekEl = document.getElementById('library-dashboard-this-week');
    const ceEl = document.getElementById('library-dashboard-ce');
    const eeEl = document.getElementById('library-dashboard-ee');
    const linkEl = document.getElementById('library-dashboard-link');
    const completedEl = document.getElementById('library-dashboard-completed');
    const recentList = document.getElementById('library-recent-list');

    const pdfCount = uploadedFiles.filter(file => getDisplayType(file) === 'PDF' || getMaterialCategory(file) === 'Handouts').length;
    const videoCount = uploadedFiles.filter(file => getDisplayType(file) === 'Video' || getMaterialCategory(file) === 'Video Lectures').length;
    const downloadCount = uploadedFiles.reduce((total, file) => total + Number(file.downloads || 0), 0);
    const thisWeekCount = uploadedFiles.filter(isRecentlyUpdated).length;
    const ceCount = uploadedFiles.filter(file => String(file.discipline || '').toUpperCase() === 'CE').length;
    const eeCount = uploadedFiles.filter(file => String(file.discipline || '').toUpperCase() === 'EE').length;
    const linkCount = uploadedFiles.filter(file => {
        const type = getDisplayType(file);
        return type === 'Google Drive Link' || type === 'Link' || Boolean(file.externalUrl || file.driveLink);
    }).length;
    const completed = getLibraryCompleted();
    const completedCount = uploadedFiles.filter(file => completed.includes(file.id)).length;

    if (totalEl) totalEl.textContent = uploadedFiles.length;
    if (pdfEl) pdfEl.textContent = pdfCount;
    if (videoEl) videoEl.textContent = videoCount;
    if (downloadEl) downloadEl.textContent = downloadCount;
    if (thisWeekEl) thisWeekEl.textContent = `${thisWeekCount} added this week`;
    if (ceEl) ceEl.textContent = ceCount;
    if (eeEl) eeEl.textContent = eeCount;
    if (linkEl) linkEl.textContent = linkCount;
    if (completedEl) completedEl.textContent = completedCount;

    if (!recentList) return;
    const recentFiles = uploadedFiles
        .slice()
        .sort((left, right) => new Date(right.uploadedAt || right.lastModified || 0) - new Date(left.uploadedAt || left.lastModified || 0))
        .slice(0, 4);

    if (!recentFiles.length) {
        recentList.innerHTML = '<p class="empty-library">No uploaded materials yet. Recent uploads will appear here.</p>';
        return;
    }

    recentList.innerHTML = recentFiles.map(file => `
        <button type="button" class="library-recent-item" data-recent-material-id="${escapeHtml(file.id)}">
            <span class="material-icons">${getMaterialTypeIcon(getDisplayType(file))}</span>
            <span>
                <strong>${escapeHtml(getMaterialTitle(file))}</strong>
                <small>${escapeHtml([file.discipline, file.year, file.subject || file.topic, getMaterialCategory(file)].filter(Boolean).join(' / '))}</small>
            </span>
            <em>${escapeHtml(formatShortDate(file.uploadedAt || file.lastModified))}</em>
        </button>
    `).join('');

    recentList.querySelectorAll('[data-recent-material-id]').forEach(button => {
        button.addEventListener('click', function () {
            openMaterialDetail(this.dataset.recentMaterialId);
        });
    });
}

function trackMaterialDownload(materialId) {
    if (!materialId) return;
    const files = getAllLibraryFiles();
    const index = files.findIndex(file => file.id === materialId);
    if (index === -1) return;
    files[index].downloads = Number(files[index].downloads || 0) + 1;
    localStorage.setItem('coeLearningFiles', JSON.stringify(files));
    if (currentMaterial && currentMaterial.id === materialId) {
        currentMaterial.downloads = files[index].downloads;
    }
    updateLibraryStats(getMaterialsByFolder(currentFolderId || 'all'));
    updateFolderContext(currentFolderId || 'all');
}

// Add window.openEditFileModal and window.deleteUploadedFile for quick actions
// These will call the original functions in scripts.js, which will be renamed.
window.openEditFileModal = function(materialId) {
    const uploadedFileIndex = getAllLibraryFiles().findIndex(f => f.id === materialId);
    if (uploadedFileIndex !== -1 && typeof window.openEditFileModalFromScripts === 'function') window.openEditFileModalFromScripts(uploadedFileIndex);
}
window.deleteUploadedFile = function(materialId) {
    const uploadedFileIndex = getAllLibraryFiles().findIndex(f => f.id === materialId);
    if (uploadedFileIndex !== -1 && typeof window.deleteUploadedFileFromScripts === 'function') window.deleteUploadedFileFromScripts(uploadedFileIndex);
}

function toggleLibraryView() {
    const container = document.getElementById('library-cards-container');
    const btn = document.getElementById('library-view-toggle');
    currentLibraryView = currentLibraryView === 'grid' ? 'list' : 'grid';
    container.classList.toggle('list-view', currentLibraryView === 'list');
    if (btn) {
        const icon = btn.querySelector('.material-icons');
        if (icon) {
            icon.textContent = currentLibraryView === 'list' ? 'view_module' : 'view_list';
        }
        btn.title = currentLibraryView === 'list' ? 'Switch to card view' : 'Switch to list view';
    }
    displayMaterialCards(currentFolderId);
}

function downloadMaterial(materialId) {
    const uploadedFiles = getAllLibraryFiles();
    const material = materialId ? uploadedFiles.find(f => f.id === materialId) : currentMaterial;

    if (!material) {
        alert('File not available for download');
        return;
    }

    const materialType = getDisplayType(material);
    if (materialType === 'Google Drive Link' || material.previewType === 'link') {
        const safeUrl = getSafeExternalUrl(material.externalUrl || material.content);
        if (!safeUrl) {
            alert('Link not available');
            return;
        }
        if (material.id) { // Only track if material has an ID
            trackMaterialDownload(material.id);
        }
        window.open(safeUrl, '_blank', 'noopener');
        return;
    }

    const source = getMaterialSource(material);
    const link = document.createElement('a');
    let objectUrl = '';
    if (/^(data:|https?:\/\/)/i.test(String(source || ''))) {
        link.href = source;
    } else {
        const blob = new Blob([String(source || 'Preview not available.')], { type: material.fileType || 'text/plain' });
        objectUrl = URL.createObjectURL(blob);
        link.href = objectUrl;
    }
    link.download = getMaterialTitle(material) || 'download';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    if (material.id) trackMaterialDownload(material.id); // Only track if material has an ID
}

function getMaterialTypeIcon(type) {
    const icons = {
        'Video': 'video_library',
        'PDF': 'picture_as_pdf',
        'Image': 'image',
        'Document': 'article',
        'Link': 'link',
        'Google Drive Link': 'add_to_drive',
        'Reference Book': 'auto_stories',
        'Reviewer': 'fact_check',
        'Lesson': 'menu_book'
    };
    return icons[type] || 'description';
}

function escapeHtml(text) {
    text = String(text ?? '');
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function formatDate(isoString) {
    if (!isoString) return 'Unknown';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return 'Unknown';
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatShortDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleDateString();
}

function formatTimeAgo(isoString) {
    const date = new Date(isoString);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    
    return date.toLocaleDateString();
}

function generateId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Export for external use
window.enhancedLibrary = {
    populateLibraryFolderTree, // Export this for initial setup
    updateBookmarksList,
    updateLibraryStats,
    displayMaterialCards,
    openMaterialDetail,
    populateYearFilter, // Export for initial population
    populateTypeFilter, // Export for initial population
    populateSubjectFilter,
    populateLessonFilter,
    populateTagFilter,
    updateLibraryDashboard,
    switchLibraryCourse,
    toggleLibraryView
};

// --- Upload helper fallback and upload-file name preview ---
document.addEventListener('DOMContentLoaded', function() {
    const uploadFileInput = document.getElementById('library-upload-file');
    if (uploadFileInput) {
        uploadFileInput.multiple = true;
        uploadFileInput.addEventListener('change', function () {
            const uploadFileName = document.getElementById('library-upload-file-name');
            if (!uploadFileName) return;
            if (!this.files || this.files.length === 0) {
                uploadFileName.textContent = 'No file selected';
                return;
            }
            const names = Array.from(this.files).map(f => f.name).join(', ');
            uploadFileName.textContent = names;
        });
    }
});

const openLibraryUploadModalFallback = function (folderId) {
    const uploadFileModal = document.getElementById('upload-file-modal');
    if (!uploadFileModal) {
        return;
    }
    uploadFileModal.style.display = 'block';
    const uploadFileForm = document.getElementById('upload-file-form');
    if (uploadFileForm) {
        uploadFileForm.removeAttribute('data-folder-index');
        uploadFileForm.setAttribute('data-folder-id', folderId);
    }
};

if (!window.openLibraryUploadModal) {
    window.openLibraryUploadModal = openLibraryUploadModalFallback;
}
