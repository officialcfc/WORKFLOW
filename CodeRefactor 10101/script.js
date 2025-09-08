// DOM Elements
const sidebar = document.getElementById('sidebar');
const collapseBtn = document.getElementById('collapseBtn');
const mobileToggle = document.getElementById('mobileToggle');

// Sidebar functionality
collapseBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    
    const icon = collapseBtn.querySelector('i');
    const text = collapseBtn.querySelector('.text');
    
    if (sidebar.classList.contains('collapsed')) {
        icon.className = 'bi bi-layout-sidebar';
        text.textContent = 'Expand';
    } else {
        icon.className = 'bi bi-layout-sidebar-inset';
        text.textContent = 'Collapse';
    }
});

// Mobile sidebar toggle
mobileToggle.addEventListener('click', () => {
    sidebar.classList.toggle('show');
    
    // Add/remove overlay
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay';
        document.body.appendChild(overlay);
        
        // Close sidebar when clicking overlay
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('show');
            overlay.classList.remove('show');
        });
    }
    
    overlay.classList.toggle('show');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 992) {
        if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('show');
            const overlay = document.querySelector('.sidebar-overlay');
            if (overlay) {
                overlay.classList.remove('show');
            }
        }
    }
});

// Chart.js configurations
function getChartOptions() {
    const isMobile = window.innerWidth <= 768;
    const isSmallMobile = window.innerWidth <= 576;
    
    return {
        responsive: true,
        maintainAspectRatio: false,
        resizeDelay: 0,
        interaction: {
            intersect: false,
            mode: 'index'
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleColor: '#fff',
                bodyColor: '#fff',
                borderColor: '#e5e7eb',
                borderWidth: 1,
                cornerRadius: 8,
                padding: isMobile ? 8 : 12
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                },
                border: {
                    display: false
                },
                ticks: {
                    color: '#667085',
                    font: {
                        size: isMobile ? 9 : 11,
                        weight: '500'
                    },
                    padding: isMobile ? 4 : 8,
                    maxRotation: isSmallMobile ? 45 : 0
                }
            },
            y: {
                grid: {
                    color: '#f0f2f5',
                    drawBorder: false
                },
                border: {
                    display: false
                },
                ticks: {
                    color: '#667085',
                    font: {
                        size: isMobile ? 9 : 11
                    },
                    padding: isMobile ? 4 : 8,
                    maxTicksLimit: isSmallMobile ? 4 : 6
                }
            }
        },
        elements: {
            bar: {
                borderRadius: {
                    topLeft: 6,
                    topRight: 6,
                    bottomLeft: 0,
                    bottomRight: 0
                }
            }
        },
        onResize: function(chart, size) {
            chart.resize();
        }
    };
}

// Revenue Analytics Chart (only if element exists)
const revenueElement = document.getElementById('barRevenue');
let revenueChart;
if (revenueElement) {
    const revenueCtx = revenueElement.getContext('2d');
    const chartOptions = getChartOptions();
    revenueChart = new Chart(revenueCtx, {
    type: 'bar',
    data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
            data: [65, 60, 55, 60,],
            backgroundColor: '#f2552c',
            borderRadius: 15,
            barThickness: window.innerWidth <= 576 ? 8 : (window.innerWidth <= 768 ? 12 : 24),
            maxBarThickness: window.innerWidth <= 576 ? 12 : (window.innerWidth <= 768 ? 16 : 28)
        }]
    },
    options: {
        ...chartOptions,
        scales: {
            ...chartOptions.scales,
            y: {
                ...chartOptions.scales.y,
                beginAtZero: true,
                max: 75,
                ticks: {
                    ...chartOptions.scales.y.ticks,
                    stepSize: 5,
                    callback: function(value) {
                        return value + '';
                    }
                }
            }
        }
    }
    });
}

// Income Chart (Stacked Bar) (only if element exists)
const incomeElement = document.getElementById('barProfit');
let incomeChart;
if (incomeElement) {
    const incomeCtx = incomeElement.getContext('2d');
    const chartOptions = getChartOptions();
    incomeChart = new Chart(incomeCtx, {
    type: 'bar',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Early',
                data: [65, 65, 60, 62, 63, 52, 55, 58, 65, 64, 45, 65],
                backgroundColor: '#f2552c',
                borderRadius: 10,
                barThickness: window.innerWidth <= 576 ? 4 : (window.innerWidth <= 768 ? 6 : 12),
                maxBarThickness: window.innerWidth <= 576 ? 6 : (window.innerWidth <= 768 ? 8 : 14)
            },
            {
                label: 'Late',
                data: [0, 0, 5, 3, 2, 8, 10, 7, 0, 1, 20, 1],
                backgroundColor: '#344054',
                borderRadius: 10,
                barThickness: window.innerWidth <= 576 ? 4 : (window.innerWidth <= 768 ? 6 : 12),
                maxBarThickness: window.innerWidth <= 576 ? 6 : (window.innerWidth <= 768 ? 8 : 14)
            }
        ]
    },
    options: {
        ...chartOptions,
        scales: {
            ...chartOptions.scales,
            x: {
                ...chartOptions.scales.x,
                stacked: true
            },
            y: {
                ...chartOptions.scales.y,
                stacked: true,
                beginAtZero: true,
                max: 75,
                ticks: {
                    ...chartOptions.scales.y.ticks,
                    stepSize: 10,
                    callback: function(value) {
                        return value + '';
                    }
                }
            }
        }
    }
    });
}

//Staff data
let allOrders = [
    {
        id: 'OIR-1111117',
        date: '2 Aug 2018',
        staff: 'John Ugo Daniel',
        department: 'Operation',
        status: 'Admin',
        avatar: 1
    },
    {
        id: 'OIR-2222227',
        date: '1 Jun 2018',
        customer: 'Ade Mick Smith',
        category: 'Operation',
        status: 'Staff',
        avatar: 2
    },
    {
        id: '3333337',
        date: '30 Nov 2021',
        customer: 'Nduche Victor',
        category: 'Technology',
        status: 'Staff',
        avatar: 3
    },
    {
        id: '4444447',
        date: '29 Nov 2017',
        customer: 'Idi Musa',
        category: 'Business',
        status: 'Hr',
        avatar: 4
    },
    {
        id: '5555557',
        date: '28 Nov 2020',
        customer: 'John Eloh',
        category: 'Account',
        status: 'Hod',
        avatar: 6
    }
];

let filteredOrders = [...allOrders];
let currentPage = 1;
const itemsPerPage = 5;

const tableSearch = document.getElementById('tableSearch');
const tableRows = document.querySelectorAll('#ordersTableBody tr');

tableSearch.addEventListener('input', (e) => {
  const searchTerm = e.target.value.toLowerCase();

  tableRows.forEach(row => {
    const rowText = row.innerText.toLowerCase();
    if (rowText.includes(searchTerm)) {
      row.style.display = '';
    } else {
      row.style.display = 'none';
    }
  });
});

// Sort functionality
const sortBy = document.getElementById('sortBy');
const tableBody = document.getElementById('ordersTableBody');
let sortDirection = 'asc';

sortBy.addEventListener('change', (e) => {
  const field = e.target.value;
  if (field) {
    sortTable(field);
  }
});

function sortTable(field) {
  const rows = Array.from(tableBody.querySelectorAll('tr'));

  rows.sort((a, b) => {
    let aValue, bValue;

    switch(field) {
      case 'date':
        aValue = new Date(a.cells[2].innerText.trim()); // Date Joined
        bValue = new Date(b.cells[2].innerText.trim());
        break;
      case 'id':
        aValue = a.cells[1].innerText.trim();
        bValue = b.cells[1].innerText.trim();
        break;
      case 'names':
        aValue = a.cells[3].innerText.trim();
        bValue = b.cells[3].innerText.trim();
        break;
      case 'department':
        aValue = a.cells[4].innerText.trim();
        bValue = b.cells[4].innerText.trim();
        break;
      case 'status':
        aValue = a.cells[5].innerText.trim();
        bValue = b.cells[5].innerText.trim();
        break;
      default:
        return 0;
    }

    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Flip sort direction each time
  sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';

  // Re-append sorted rows
  rows.forEach(row => tableBody.appendChild(row));
}

// Date range picker (placeholder)
const dateRange = document.querySelector('.btn-ghost');
dateRange.addEventListener('click', () => {
    // Implement date picker logic here
    console.log('Opening date picker');
});

// Revenue range selector
const revRange = document.getElementById('revRange');
const revRangeMenu = document.getElementById('revRangeMenu');

revRange.addEventListener('click', (e) => {
    e.stopPropagation();
    revRangeMenu.classList.toggle('show');
});

// Profile dropdown functionality
const profileDropdown = document.getElementById('profileDropdown');
const profileMenu = document.getElementById('profileMenu');

profileDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
    profileMenu.classList.toggle('show');
    
    // Close revenue dropdown if open
    revRangeMenu.classList.remove('show');
});

// Profile menu item handlers
document.querySelectorAll('.profile-menu .dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        const text = item.textContent.trim();
        console.log('Profile action:', text);
        
        // Handle specific actions
        if (text === 'Sign Out') {
            if (confirm('Are you sure you want to sign out?')) {
                console.log('User signed out');
                // Here you would handle the actual sign out logic
            }
        } else {
            console.log(`Opening ${text} page...`);
            // Here you would handle navigation to different sections
        }
        
        // Close dropdown
        profileMenu.classList.remove('show');
    });
});

// Notification button functionality
const notificationBtn = document.querySelector('.notification-btn');
const notificationDot = document.querySelector('.notification-dot');

notificationBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Remove the notification dot when clicked
    if (notificationDot) {
        notificationDot.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            notificationDot.remove();
        }, 300);
    }
    
    console.log('Notifications opened - marking as read');
    // Here you would open a notifications panel or navigate to notifications page
});

// Add fadeOut animation for notification dot
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0); }
    }
`;
document.head.appendChild(style);

// Settings page functionality
document.addEventListener('DOMContentLoaded', () => {
    const settingsTabs = document.querySelectorAll('.settings-tab');
    const settingsSections = document.querySelectorAll('.settings-section');
    
    settingsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            // Remove active class from all tabs and sections
            settingsTabs.forEach(t => t.classList.remove('active'));
            settingsSections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding section
            tab.classList.add('active');
            const targetSection = document.getElementById(targetTab);
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });
});

// Profile dropdown links
document.addEventListener('DOMContentLoaded', () => {
    // Update profile dropdown links to work with new pages
    const profileLink = document.querySelector('.profile-menu a[href="profile.html"]');
    const settingsLink = document.querySelector('.profile-menu a[href="settings.html"]');
    
    if (profileLink) {
        profileLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'profile.html';
        });
    }
    
    if (settingsLink) {
        settingsLink.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'settings.html';
        });
    }
});

// Data download functionality
function downloadData(format) {
    console.log(`Downloading data in ${format.toUpperCase()} format`);
    
    // Sample data for download
    const sampleData = {
        profile: {
            name: "Chiemela Favour",
            email: "admin@workflow.com",
            phone: "(+234) 708 123-4567",
            location: "Wuye, Abuja"
        },
        stats: {
            totalOrders: 2547,
            revenue: 89234,
            activeCustomers: 156,
            successRate: 98.5
        },
        activity: [
            { action: "Profile updated", timestamp: "2 hours ago" },
            { action: "Security settings changed", timestamp: "Yesterday" },
            { action: "Data export completed", timestamp: "3 days ago" }
        ]
    };
    
    let content, filename, mimeType;
    
    switch(format) {
        case 'csv':
            content = convertToCSV(sampleData);
            filename = 'profile_data.csv';
            mimeType = 'text/csv';
            break;
        case 'json':
            content = JSON.stringify(sampleData, null, 2);
            filename = 'profile_data.json';
            mimeType = 'application/json';
            break;
        case 'pdf':
            // For PDF, we'll create a simple text version
            content = convertToPDFText(sampleData);
            filename = 'profile_data.txt';
            mimeType = 'text/plain';
            break;
    }
    
    // Create and trigger download
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    console.log(`${format.toUpperCase()} download completed`);
}

function convertToCSV(data) {
    let csv = 'Type,Key,Value\n';
    
    // Profile data
    Object.entries(data.profile).forEach(([key, value]) => {
        csv += `Profile,${key},${value}\n`;
    });
    
    // Stats data
    Object.entries(data.stats).forEach(([key, value]) => {
        csv += `Stats,${key},${value}\n`;
    });
    
    // Activity data
    data.activity.forEach((item, index) => {
        csv += `Activity,Action ${index + 1},${item.action} - ${item.timestamp}\n`;
    });
    
    return csv;
}

function convertToPDFText(data) {
    let text = 'PROFILE DATA EXPORT\n';
    text += '==================\n\n';
    
    text += 'PROFILE INFORMATION:\n';
    Object.entries(data.profile).forEach(([key, value]) => {
        text += `${key}: ${value}\n`;
    });
    
    text += '\nSTATISTICS:\n';
    Object.entries(data.stats).forEach(([key, value]) => {
        text += `${key}: ${value}\n`;
    });
    
    text += '\nRECENT ACTIVITY:\n';
    data.activity.forEach((item, index) => {
        text += `${index + 1}. ${item.action} - ${item.timestamp}\n`;
    });
    
    return text;
}

// Save changes functionality
function saveChanges() {
    console.log('Saving profile changes...');
    
    // Simulate API call delay
    setTimeout(() => {
        // Show success modal using Bootstrap
        const modal = new bootstrap.Modal(document.getElementById('successModal'));
        modal.show();
        console.log('Changes saved successfully');
    }, 500);
}

// Chatbot functionality
let weeklyReports = JSON.parse(localStorage.getItem('weeklyReports')) || [];
let monthlyReports = JSON.parse(localStorage.getItem('monthlyReports')) || [];
let chatMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];

// Chatbot panel controls
document.addEventListener('DOMContentLoaded', () => {
    const chatbotBtn = document.getElementById('chatbotBtn');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const closeChatbot = document.getElementById('closeChatbot');
    const submitReport = document.getElementById('submitReport');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const viewReports = document.getElementById('viewReports');

    if (chatbotBtn) {
        chatbotBtn.addEventListener('click', () => {
            chatbotPanel.classList.add('open');
            updateChatbotStatus();
        });
    }

    if (closeChatbot) {
        closeChatbot.addEventListener('click', () => {
            chatbotPanel.classList.remove('open');
        });
    }

    if (submitReport && chatInput) {
        submitReport.addEventListener('click', () => {
            const reportText = chatInput.value.trim();
            if (reportText) {
                submitWeeklyReport(reportText);
                chatInput.value = '';
            }
        });

        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                submitReport.click();
            }
        });
    }

    if (viewReports) {
        viewReports.addEventListener('click', () => {
            window.location.href = 'reports.html';
        });
    }

    // Initialize chatbot status and load existing messages
    updateChatbotStatus();
    loadExistingChatMessages();
});

function updateChatbotStatus() {
    const nextDeadline = document.getElementById('nextDeadline');
    const weekStatus = document.getElementById('weekStatus');
    
    if (nextDeadline && weekStatus) {
        const now = new Date();
        const nextFriday = getNextFriday();
        const hasSubmittedThisWeek = checkWeeklySubmission();
        
        nextDeadline.textContent = formatDeadline(nextFriday);
        weekStatus.textContent = hasSubmittedThisWeek ? 'Submitted' : 'Pending';
        weekStatus.className = `status-value ${hasSubmittedThisWeek ? 'text-success' : 'text-warning'}`;
    }
}

function getNextFriday() {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilFriday = (5 - dayOfWeek + 7) % 7 || 7;
    const nextFriday = new Date(now);
    nextFriday.setDate(now.getDate() + daysUntilFriday);
    nextFriday.setHours(23, 59, 0, 0);
    return nextFriday;
}

function formatDeadline(date) {
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const isTomorrow = date.toDateString() === new Date(now.getTime() + 24 * 60 * 60 * 1000).toDateString();
    
    if (isToday) return 'Today 11:59 PM';
    if (isTomorrow) return 'Tomorrow 11:59 PM';
    return date.toLocaleDateString('en-US', { weekday: 'long' }) + ' 11:59 PM';
}

function checkWeeklySubmission() {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay() + 1);
    startOfWeek.setHours(0, 0, 0, 0);
    
    return weeklyReports.some(report => {
        const reportDate = new Date(report.timestamp);
        return reportDate >= startOfWeek;
    });
}

function submitWeeklyReport(reportText) {
    const now = new Date();
    const reportId = 'WR_' + now.getTime();
    
    const report = {
        id: reportId,
        content: reportText,
        timestamp: now.toISOString(),
        week: getWeekNumber(now),
        year: now.getFullYear(),
        month: now.getMonth(),
        status: 'submitted'
    };
    
    weeklyReports.push(report);
    localStorage.setItem('weeklyReports', JSON.stringify(weeklyReports));
    
    // Add user message first, then bot response
    addChatMessage('user', reportText);
    addChatMessage('bot', `Thank you! Your weekly report for week ${report.week} has been submitted successfully. You can view all your reports by clicking "View Reports" or visiting the Reports page. Next deadline: ${formatDeadline(getNextFriday())}`);
    
    updateChatbotStatus();
    refreshReportsIfOnPage();
    console.log('Weekly report submitted:', report);
}

function addChatMessage(sender, content) {
    const chatMessagesContainer = document.getElementById('chatMessages');
    if (!chatMessagesContainer) return;
    
    // Store message in localStorage
    const message = {
        id: 'MSG_' + Date.now(),
        sender: sender,
        content: content,
        timestamp: new Date().toISOString()
    };
    
    chatMessages.push(message);
    localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const icon = sender === 'bot' ? 'bi-robot' : 'bi-person';
    
    messageDiv.innerHTML = `
        <i class="bi ${icon}"></i>
        <div class="message-content">
            <p>${content}</p>
        </div>
    `;
    
    chatMessagesContainer.appendChild(messageDiv);
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    
    // Refresh messages on reports page if we're there
    refreshMessagesIfOnPage();
}

function refreshReportsIfOnPage() {
    // If we're on the reports page, refresh the data
    if (window.location.pathname.includes('reports.html')) {
        loadReports();
        updateReportStats();
    }
}

function refreshMessagesIfOnPage() {
    // If we're on the reports page, refresh the messages
    if (window.location.pathname.includes('reports.html')) {
        loadMessages();
    }
}

function loadExistingChatMessages() {
    const chatMessagesContainer = document.getElementById('chatMessages');
    if (!chatMessagesContainer) return;
    
    // Clear existing messages except the initial bot message
    const initialMessage = chatMessagesContainer.querySelector('.bot-message');
    chatMessagesContainer.innerHTML = '';
    if (initialMessage) {
        chatMessagesContainer.appendChild(initialMessage);
    }
    
    // Load stored messages
    chatMessages.forEach(message => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.sender}-message`;
        
        const icon = message.sender === 'bot' ? 'bi-robot' : 'bi-person';
        
        messageDiv.innerHTML = `
            <i class="bi ${icon}"></i>
            <div class="message-content">
                <p>${message.content}</p>
            </div>
        `;
        
        chatMessagesContainer.appendChild(messageDiv);
    });
    
    chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
}

function getWeekNumber(date) {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - startOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + startOfYear.getDay() + 1) / 7);
}

// Reports page functionality
function initializeReportsPage() {
    console.log('Initializing reports page...');
    console.log('weeklyReports:', weeklyReports);
    console.log('monthlyReports:', monthlyReports);
    console.log('chatMessages:', chatMessages);
    
    loadReports();
    loadMessages();
    setupReportFilters();
    updateReportStats();
}

function loadReports() {
    console.log('Loading reports...');
    const weeklyList = document.getElementById('weeklyReportsList');
    const monthlyList = document.getElementById('monthlyReportsList');
    
    console.log('weeklyList element:', weeklyList);
    console.log('monthlyList element:', monthlyList);
    
    if (weeklyList) {
        console.log('Rendering weekly reports...');
        renderWeeklyReports(weeklyList);
    }
    
    if (monthlyList) {
        console.log('Rendering monthly reports...');
        renderMonthlyReports(monthlyList);
    }
}

function loadMessages() {
    const messagesList = document.getElementById('messagesList');
    
    if (messagesList) {
        renderMessages(messagesList);
    }
}

function renderWeeklyReports(container) {
    console.log('renderWeeklyReports called with', weeklyReports.length, 'reports');
    if (weeklyReports.length === 0) {
        console.log('No weekly reports found, showing empty state');
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-file-text"></i>
                <h6>No weekly reports yet</h6>
                <p>Click the "Weekly Report" button to submit your first report.</p>
            </div>
        `;
        return;
    }
    
    const sortedReports = weeklyReports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    container.innerHTML = sortedReports.map(report => {
        const reportDate = new Date(report.timestamp);
        const isOverdue = reportDate > getNextFriday();
        const statusClass = isOverdue ? 'overdue' : 'submitted';
        
        return `
            <div class="report-item" onclick="viewReport('${report.id}', 'weekly')">
                <div class="report-info">
                    <div class="report-icon">
                        <i class="bi bi-file-text"></i>
                    </div>
                    <div class="report-details">
                        <h6>Week ${report.week}, ${report.year}</h6>
                        <p>Submitted: ${reportDate.toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}</p>
                    </div>
                </div>
                <div class="report-status">
                    <span class="status-badge ${statusClass}">${report.status}</span>
                    <i class="bi bi-chevron-right"></i>
                </div>
            </div>
        `;
    }).join('');
}

function renderMonthlyReports(container) {
    if (monthlyReports.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-calendar-month"></i>
                <h6>No monthly reports yet</h6>
                <p>Monthly reports are automatically generated from weekly reports at the end of each month.</p>
            </div>
        `;
        return;
    }
    
    const sortedReports = monthlyReports.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    container.innerHTML = sortedReports.map(report => {
        const reportDate = new Date(report.timestamp);
        
        return `
            <div class="report-item" onclick="viewReport('${report.id}', 'monthly')">
                <div class="report-info">
                    <div class="report-icon">
                        <i class="bi bi-calendar-month"></i>
                    </div>
                    <div class="report-details">
                        <h6>${report.monthName} ${report.year}</h6>
                        <p>Generated: ${reportDate.toLocaleDateString('en-US')} • ${report.weeklyReports.length} weekly reports</p>
                    </div>
                </div>
                <div class="report-status">
                    <span class="status-badge submitted">completed</span>
                    <i class="bi bi-chevron-right"></i>
                </div>
            </div>
        `;
    }).join('');
}

function renderMessages(container) {
    if (chatMessages.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="bi bi-chat-dots"></i>
                <h6>No messages yet</h6>
                <p>Start chatting with the Weekly Report Assistant to see your messages here.</p>
            </div>
        `;
        return;
    }
    
    const sortedMessages = chatMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    container.innerHTML = sortedMessages.map(message => {
        const messageDate = new Date(message.timestamp);
        const senderIcon = message.sender === 'bot' ? 'bi-robot' : 'bi-person';
        const senderLabel = message.sender === 'bot' ? 'Assistant' : 'You';
        const senderClass = message.sender === 'bot' ? 'bot' : 'user';
        
        return `
            <div class="report-item message-item" onclick="viewMessage('${message.id}')">
                <div class="report-info">
                    <div class="report-icon ${senderClass}">
                        <i class="bi ${senderIcon}"></i>
                    </div>
                    <div class="report-details">
                        <h6>${senderLabel}</h6>
                        <p>Sent: ${messageDate.toLocaleString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}</p>
                        <div class="message-preview">${message.content.substring(0, 100)}${message.content.length > 100 ? '...' : ''}</div>
                    </div>
                </div>
                <div class="report-status">
                    <span class="status-badge ${senderClass}">${senderLabel}</span>
                    <i class="bi bi-chevron-right"></i>
                </div>
            </div>
        `;
    }).join('');
}

function setupReportFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const sections = document.querySelectorAll('.reports-section');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.filter;
            
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            sections.forEach(section => {
                section.style.display = section.id === `${filter}Section` ? 'block' : 'none';
            });
        });
    });
}

function updateReportStats() {
    const totalReportsEl = document.getElementById('totalReports');
    const monthlyReportsEl = document.getElementById('monthlyReports');
    const weeklyStatusEl = document.getElementById('weeklyStatus');
    const completionRateEl = document.getElementById('completionRate');
    
    if (totalReportsEl) totalReportsEl.textContent = weeklyReports.length;
    if (monthlyReportsEl) monthlyReportsEl.textContent = monthlyReports.length;
    if (weeklyStatusEl) {
        const hasSubmitted = checkWeeklySubmission();
        weeklyStatusEl.textContent = hasSubmitted ? 'Submitted' : 'Pending';
    }
    if (completionRateEl) {
        const rate = weeklyReports.length > 0 ? '100%' : '0%';
        completionRateEl.textContent = rate;
    }
}

function generateMonthlyReport() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    
    // Get all weekly reports for current month
    const monthlyWeeklyReports = weeklyReports.filter(report => {
        const reportDate = new Date(report.timestamp);
        return reportDate.getMonth() === currentMonth && reportDate.getFullYear() === currentYear;
    });
    
    if (monthlyWeeklyReports.length === 0) {
        alert('No weekly reports found for this month to generate monthly report.');
        return;
    }
    
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];
    
    const monthlyReport = {
        id: 'MR_' + now.getTime(),
        month: currentMonth,
        year: currentYear,
        monthName: monthNames[currentMonth],
        timestamp: now.toISOString(),
        weeklyReports: monthlyWeeklyReports,
        summary: generateMonthlySummary(monthlyWeeklyReports)
    };
    
    monthlyReports.push(monthlyReport);
    localStorage.setItem('monthlyReports', JSON.stringify(monthlyReports));
    
    alert(`Monthly report for ${monthNames[currentMonth]} ${currentYear} generated successfully!`);
    loadReports();
    updateReportStats();
}

function generateMonthlySummary(weeklyReports) {
    const totalWeeks = weeklyReports.length;
    const totalWords = weeklyReports.reduce((sum, report) => sum + report.content.split(' ').length, 0);
    const avgWordsPerWeek = Math.round(totalWords / totalWeeks);
    
    return {
        totalWeeks,
        totalWords,
        avgWordsPerWeek,
        firstSubmission: weeklyReports[0]?.timestamp,
        lastSubmission: weeklyReports[weeklyReports.length - 1]?.timestamp
    };
}

function viewReport(reportId, type) {
    const reports = type === 'weekly' ? weeklyReports : monthlyReports;
    const report = reports.find(r => r.id === reportId);
    
    if (!report) return;
    
    const modal = new bootstrap.Modal(document.getElementById('reportModal'));
    const modalContent = document.getElementById('reportModalContent');
    const modalTitle = document.getElementById('reportModalLabel');
    
    if (type === 'weekly') {
        modalTitle.textContent = `Weekly Report - Week ${report.week}, ${report.year}`;
        modalContent.innerHTML = `
            <div class="report-header">
                <p><strong>Submitted:</strong> ${new Date(report.timestamp).toLocaleString()}</p>
                <p><strong>Status:</strong> <span class="badge bg-success">${report.status}</span></p>
            </div>
            <div class="report-content">
                <h6>Report Content:</h6>
                <div class="report-text">${report.content.replace(/\n/g, '<br>')}</div>
            </div>
        `;
    } else {
        modalTitle.textContent = `Monthly Report - ${report.monthName} ${report.year}`;
        modalContent.innerHTML = `
            <div class="report-header">
                <p><strong>Generated:</strong> ${new Date(report.timestamp).toLocaleString()}</p>
                <p><strong>Weekly Reports:</strong> ${report.weeklyReports.length}</p>
            </div>
            <div class="report-summary">
                <h6>Monthly Summary:</h6>
                <ul>
                    <li>Total weeks covered: ${report.summary.totalWeeks}</li>
                    <li>Total words: ${report.summary.totalWords}</li>
                    <li>Average words per week: ${report.summary.avgWordsPerWeek}</li>
                </ul>
            </div>
            <div class="weekly-reports">
                <h6>Included Weekly Reports:</h6>
                ${report.weeklyReports.map(wr => `
                    <div class="weekly-report-summary">
                        <strong>Week ${wr.week}:</strong> ${wr.content.substring(0, 100)}${wr.content.length > 100 ? '...' : ''}
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    modal.show();
}

function viewMessage(messageId) {
    const message = chatMessages.find(m => m.id === messageId);
    
    if (!message) return;
    
    const modal = new bootstrap.Modal(document.getElementById('reportModal'));
    const modalContent = document.getElementById('reportModalContent');
    const modalTitle = document.getElementById('reportModalLabel');
    
    const senderLabel = message.sender === 'bot' ? 'Assistant' : 'You';
    const senderIcon = message.sender === 'bot' ? 'bi-robot' : 'bi-person';
    
    modalTitle.textContent = `Message from ${senderLabel}`;
    modalContent.innerHTML = `
        <div class="report-header">
            <p><strong>Sent:</strong> ${new Date(message.timestamp).toLocaleString()}</p>
            <p><strong>From:</strong> <i class="bi ${senderIcon} me-1"></i>${senderLabel}</p>
        </div>
        <div class="report-content">
            <h6>Message Content:</h6>
            <div class="report-text">${message.content.replace(/\n/g, '<br>')}</div>
        </div>
    `;
    
    modal.show();
}

function exportReports() {
    const data = {
        weeklyReports,
        monthlyReports,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reports_export_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

function exportSingleReport() {
    // This would export the currently viewed report
    console.log('Exporting single report...');
}

// Test function to add sample data for debugging
function addTestData() {
    console.log('Adding test data...');
    
    // Add a test weekly report
    const testReport = {
        id: 'WR_test_' + Date.now(),
        content: 'Test weekly report content. This week I worked on implementing new features and fixing bugs.',
        timestamp: new Date().toISOString(),
        week: 33,
        year: 2025,
        month: 7,
        status: 'submitted'
    };
    
    weeklyReports.push(testReport);
    localStorage.setItem('weeklyReports', JSON.stringify(weeklyReports));
    
    // Add a test message
    const testMessage = {
        id: 'MSG_test_' + Date.now(),
        sender: 'user',
        content: 'This is a test message from the user.',
        timestamp: new Date().toISOString()
    };
    
    chatMessages.push(testMessage);
    localStorage.setItem('chatMessages', JSON.stringify(chatMessages));
    
    console.log('Test data added!');
    
    // Refresh the page if we're on reports
    if (window.location.pathname.includes('reports.html')) {
        loadReports();
        loadMessages();
        updateReportStats();
    }
}

// Initialize reports page if we're on it
if (window.location.pathname.includes('reports.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        initializeReportsPage();
        
        // Add test data button for debugging
        const testButton = document.createElement('button');
        testButton.textContent = 'Add Test Data';
        testButton.className = 'btn btn-warning btn-sm';
        testButton.style.position = 'fixed';
        testButton.style.bottom = '20px';
        testButton.style.right = '20px';
        testButton.style.zIndex = '9999';
        testButton.onclick = addTestData;
        document.body.appendChild(testButton);
    });
}

// Global event listener for storage changes (for cross-tab updates)
window.addEventListener('storage', (e) => {
    if (e.key === 'weeklyReports' || e.key === 'monthlyReports' || e.key === 'chatMessages') {
        // Reload data when localStorage changes
        weeklyReports = JSON.parse(localStorage.getItem('weeklyReports')) || [];
        monthlyReports = JSON.parse(localStorage.getItem('monthlyReports')) || [];
        chatMessages = JSON.parse(localStorage.getItem('chatMessages')) || [];
        
        // Refresh displays if we're on reports page
        refreshReportsIfOnPage();
        refreshMessagesIfOnPage();
        updateChatbotStatus();
    }
});

// Dropdown functionality
document.addEventListener('click', (e) => {
    // Close revenue dropdown
    if (!revRangeMenu.contains(e.target) && !revRange.contains(e.target)) {
        revRangeMenu.classList.remove('show');
    }
    
    // Close profile dropdown
    if (!profileMenu.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileMenu.classList.remove('show');
    }
});

// Handle dropdown item selection
document.querySelectorAll('#revRangeMenu .dropdown-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Remove active class from all items
        document.querySelectorAll('#revRangeMenu .dropdown-item').forEach(i => i.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
        
        // Update button text
        const value = item.dataset.value;
        const text = item.textContent;
        revRange.innerHTML = `${text} <i class="bi bi-chevron-down"></i>`;
        
        // Update chart
        updateRevenueChart(value);
        
        // Close dropdown
        revRangeMenu.classList.remove('show');
    });
});

function updateRevenueChart(period) {
    const data = period === 'week' ? weeklyData : monthlyData;
    
    revenueChart.data.labels = data.labels;
    revenueChart.data.datasets[0].data = data.data;
    revenueChart.update('active');
}

// Menu item interactions
const menuItems = document.querySelectorAll('.menu .item');
menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
        const href = item.getAttribute('href');
        
        // Only prevent default for items with # href (non-navigational items)
        if (href === '#' || !href) {
            e.preventDefault();
        }
        
        // Remove active class from all items
        menuItems.forEach(menuItem => menuItem.classList.remove('active'));
        
        // Add active class to clicked item
        item.classList.add('active');
    });
});

// Window resize handling
window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        sidebar.classList.remove('show');
    }
});

// Table rendering and pagination
function renderTable() {
    const tableBody = document.getElementById('ordersTableBody');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageOrders = filteredOrders.slice(startIndex, endIndex);
    
    tableBody.innerHTML = pageOrders.map(order => `
        <tr>
            <td><input type="checkbox" class="form-check-input order-checkbox"></td>
            <td>${order.id}</td>
            <td>${order.date}</td>
            <td>
                <div class="customer-info">
                    <img src="https://i.pravatar.cc/32?img=${order.avatar}" alt="${order.customer}" class="customer-avatar">
                    <span>${order.customer}</span>
                </div>
            </td>
            <td>${order.category}</td>
            <td><span class="status ${order.status}">${order.status === 'pending' ? 'Pending' : 'Completed'}</span></td>
            <td>${order.items}</td>
            <td>$${order.total.toFixed(2)}</td>
        </tr>
    `).join('');
    
    // Re-attach checkbox event listeners
    setupCheckboxListeners();
}

function updatePagination() {
    const totalEntries = filteredOrders.length;
    const totalPages = Math.ceil(totalEntries / itemsPerPage);
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalEntries);
    
    document.getElementById('showingFrom').textContent = totalEntries > 0 ? startItem : 0;
    document.getElementById('showingTo').textContent = endItem;
    document.getElementById('totalEntries').textContent = totalEntries;
    
    // Update pagination buttons
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

function setupCheckboxListeners() {
    const tableCheckboxes = document.querySelectorAll('.order-checkbox');
    const headerCheckbox = document.getElementById('selectAll');
    
    // Select all functionality
    headerCheckbox.addEventListener('change', (e) => {
        tableCheckboxes.forEach(checkbox => {
            checkbox.checked = e.target.checked;
        });
    });
    
    // Individual checkbox handling
    tableCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const checkedCount = document.querySelectorAll('.order-checkbox:checked').length;
            headerCheckbox.indeterminate = checkedCount > 0 && checkedCount < tableCheckboxes.length;
            headerCheckbox.checked = checkedCount === tableCheckboxes.length;
        });
    });
}

// Pagination event listeners
document.getElementById('prevPage').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
        updatePagination();
    }
});

document.getElementById('nextPage').addEventListener('click', () => {
    const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
        updatePagination();
    }
});

// Initialize table
renderTable();
updatePagination();

// Initialize charts animation (only if charts exist)
setTimeout(() => {
    if (typeof revenueChart !== 'undefined') revenueChart.update('active');
    if (typeof incomeChart !== 'undefined') incomeChart.update('active');
}, 500);

// Handle window resize for responsive charts
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Recreate charts with new responsive options
        if (typeof revenueChart !== 'undefined' && revenueChart) {
            const newOptions = getChartOptions();
            revenueChart.options = {
                ...newOptions,
                scales: {
                    ...newOptions.scales,
                    y: {
                        ...newOptions.scales.y,
                        beginAtZero: true,
                        max: 35,
                        ticks: {
                            ...newOptions.scales.y.ticks,
                            stepSize: 5,
                            callback: function(value) {
                                return value + 'k';
                            }
                        }
                    }
                }
            };
            // Update bar thickness
            revenueChart.data.datasets[0].barThickness = window.innerWidth <= 576 ? 8 : (window.innerWidth <= 768 ? 12 : 24);
            revenueChart.data.datasets[0].maxBarThickness = window.innerWidth <= 576 ? 12 : (window.innerWidth <= 768 ? 16 : 28);
            revenueChart.update('none');
        }
        
        if (typeof incomeChart !== 'undefined' && incomeChart) {
            const newOptions = getChartOptions();
            incomeChart.options = {
                ...newOptions,
                scales: {
                    ...newOptions.scales,
                    x: {
                        ...newOptions.scales.x,
                        stacked: true
                    },
                    y: {
                        ...newOptions.scales.y,
                        stacked: true,
                        beginAtZero: true,
                        max: 50,
                        ticks: {
                            ...newOptions.scales.y.ticks,
                            stepSize: 10,
                            callback: function(value) {
                                return value + 'k';
                            }
                        }
                    }
                }
            };
            // Update bar thickness
            incomeChart.data.datasets[0].barThickness = window.innerWidth <= 576 ? 4 : (window.innerWidth <= 768 ? 6 : 12);
            incomeChart.data.datasets[0].maxBarThickness = window.innerWidth <= 576 ? 6 : (window.innerWidth <= 768 ? 8 : 14);
            incomeChart.data.datasets[1].barThickness = window.innerWidth <= 576 ? 4 : (window.innerWidth <= 768 ? 6 : 12);
            incomeChart.data.datasets[1].maxBarThickness = window.innerWidth <= 576 ? 6 : (window.innerWidth <= 768 ? 8 : 14);
            incomeChart.update('none');
        }
        
        // Close sidebar on resize if open
        if (window.innerWidth > 992) {
            sidebar.classList.remove('show');
            const overlay = document.querySelector('.sidebar-overlay');
            if (overlay) {
                overlay.classList.remove('show');
            }
        }
    }, 100);
});

console.log('Sales Dashboard initialized successfully!');
