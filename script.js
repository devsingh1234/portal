// Application State
let currentUser = null;
let userPreferences = {
    states: [],
    reasons: []
};

// DOM Elements
const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const masterDashboardScreen = document.getElementById('master-dashboard-screen');
const loginForm = document.getElementById('login-form');
const logoutBtn = document.getElementById('logout-btn');
const masterLogoutBtn = document.getElementById('master-logout-btn');
const saveBtn = document.getElementById('save-preferences');
const submitBtn = document.getElementById('submit-application');
const downloadAllBtn = document.getElementById('download-all');
const refreshDataBtn = document.getElementById('refresh-data');

// User data (in a real app, this would come from a database)
const users = {
    'admin': {
        password: 'admin123',
        fullName: 'Rajesh Kumar',
        employeeId: 'EMP001',
        currentState: 'Maharashtra',
        department: 'Information Technology',
        experience: '5 years',
        role: 'admin'
    },
    'user1': {
        password: 'password123',
        fullName: 'Rajesh Sharma',
        employeeId: 'EMP002',
        currentState: 'Delhi',
        department: 'Human Resources',
        experience: '3 years',
        role: 'employee'
    }
};

// Master dashboard data
let masterData = {
    employees: [
        {
            id: 'EMP001',
            name: 'Rajesh Kumar',
            department: 'Information Technology',
            currentLocation: 'Maharashtra',
            status: 'completed',
            submittedDate: '2024-01-15',
            preferences: {
                states: ['karnataka', 'tamil-nadu', 'kerala', 'goa', 'andhra-pradesh'],
                reasons: [
                    'Better career opportunities in tech sector',
                    'Family located in the region',
                    'Climate and lifestyle preferences',
                    'Proximity to major IT hubs',
                    'Educational opportunities for children'
                ]
            }
        },
        {
            id: 'EMP002',
            name: 'Rajesh Sharma',
            department: 'Human Resources',
            currentLocation: 'Delhi',
            status: 'completed',
            submittedDate: '2024-01-16',
            preferences: {
                states: ['mumbai', 'bangalore', 'pune', 'hyderabad', 'chennai'],
                reasons: [
                    'Career growth in HR field',
                    'Better work-life balance',
                    'Access to training programs',
                    'Networking opportunities',
                    'Personal development'
                ]
            }
        },
        {
            id: 'EMP003',
            name: 'Amit Patel',
            department: 'Finance',
            currentLocation: 'Gujarat',
            status: 'completed',
            submittedDate: '2024-01-18',
            preferences: {
                states: ['mumbai', 'delhi', 'bangalore', 'pune', 'hyderabad'],
                reasons: [
                    'Financial sector opportunities',
                    'Better salary prospects',
                    'Career advancement',
                    'Professional networking',
                    'Industry exposure'
                ]
            }
        },
        {
            id: 'EMP004',
            name: 'Sneha Reddy',
            department: 'Operations',
            currentLocation: 'Telangana',
            status: 'completed',
            submittedDate: '2024-01-17',
            preferences: {
                states: ['karnataka', 'maharashtra', 'tamil-nadu', 'kerala', 'goa'],
                reasons: [
                    'Operational excellence opportunities',
                    'Process improvement initiatives',
                    'Team leadership roles',
                    'Strategic planning exposure',
                    'Cross-functional collaboration'
                ]
            }
        },
        {
            id: 'EMP005',
            name: 'Vikram Singh',
            department: 'Information Technology',
            currentLocation: 'Punjab',
            status: 'completed',
            submittedDate: '2024-01-19',
            preferences: {
                states: ['karnataka', 'mumbai', 'bangalore', 'pune', 'hyderabad'],
                reasons: [
                    'Tech hub opportunities',
                    'Startup ecosystem',
                    'Innovation culture',
                    'Learning opportunities',
                    'Career growth'
                ]
            }
        },
        {
            id: 'EMP006',
            name: 'Anita Desai',
            department: 'Human Resources',
            currentLocation: 'Karnataka',
            status: 'completed',
            submittedDate: '2024-01-20',
            preferences: {
                states: ['mumbai', 'delhi', 'bangalore', 'pune', 'hyderabad'],
                reasons: [
                    'HR leadership roles',
                    'Talent management',
                    'Organizational development',
                    'Strategic HR',
                    'Team building'
                ]
            }
        },
        {
            id: 'EMP007',
            name: 'Rohit Gupta',
            department: 'Finance',
            currentLocation: 'Rajasthan',
            status: 'completed',
            submittedDate: '2024-01-21',
            preferences: {
                states: ['mumbai', 'delhi', 'bangalore', 'pune', 'kolkata'],
                reasons: [
                    'Financial markets access',
                    'Investment banking',
                    'Risk management',
                    'Corporate finance',
                    'Analytical roles'
                ]
            }
        },
        {
            id: 'EMP008',
            name: 'Deepika Joshi',
            department: 'Operations',
            currentLocation: 'Uttar Pradesh',
            status: 'completed',
            submittedDate: '2024-01-22',
            preferences: {
                states: ['mumbai', 'delhi', 'bangalore', 'pune', 'hyderabad'],
                reasons: [
                    'Supply chain management',
                    'Process optimization',
                    'Quality assurance',
                    'Project management',
                    'Operational efficiency'
                ]
            }
        },
        {
            id: 'EMP009',
            name: 'Arjun Mehta',
            department: 'Information Technology',
            currentLocation: 'Haryana',
            status: 'completed',
            submittedDate: '2024-01-23',
            preferences: {
                states: ['karnataka', 'mumbai', 'bangalore', 'pune', 'hyderabad'],
                reasons: [
                    'Software development',
                    'AI/ML opportunities',
                    'Cloud computing',
                    'Data science',
                    'Tech innovation'
                ]
            }
        },
        {
            id: 'EMP010',
            name: 'Kavya Nair',
            department: 'Human Resources',
            currentLocation: 'Kerala',
            status: 'completed',
            submittedDate: '2024-01-24',
            preferences: {
                states: ['bangalore', 'mumbai', 'delhi', 'pune', 'hyderabad'],
                reasons: [
                    'Employee engagement',
                    'Performance management',
                    'Training development',
                    'Recruitment',
                    'HR analytics'
                ]
            }
        },
        {
            id: 'EMP011',
            name: 'Suresh Kumar',
            department: 'Finance',
            currentLocation: 'Tamil Nadu',
            status: 'pending',
            submittedDate: null,
            preferences: null
        },
        {
            id: 'EMP012',
            name: 'Meera Iyer',
            department: 'Operations',
            currentLocation: 'Karnataka',
            status: 'incomplete',
            submittedDate: null,
            preferences: null
        },
        {
            id: 'EMP013',
            name: 'Rajesh Verma',
            department: 'Information Technology',
            currentLocation: 'Madhya Pradesh',
            status: 'completed',
            submittedDate: '2024-01-25',
            preferences: {
                states: ['bangalore', 'mumbai', 'pune', 'hyderabad', 'chennai'],
                reasons: [
                    'Full-stack development',
                    'DevOps practices',
                    'Agile methodologies',
                    'Code quality',
                    'Technical leadership'
                ]
            }
        },
        {
            id: 'EMP014',
            name: 'Sunita Agarwal',
            department: 'Human Resources',
            currentLocation: 'West Bengal',
            status: 'completed',
            submittedDate: '2024-01-26',
            preferences: {
                states: ['mumbai', 'delhi', 'bangalore', 'pune', 'kolkata'],
                reasons: [
                    'Compensation benefits',
                    'Employee relations',
                    'Policy development',
                    'Compliance management',
                    'HR technology'
                ]
            }
        },
        {
            id: 'EMP015',
            name: 'Manoj Tiwari',
            department: 'Finance',
            currentLocation: 'Bihar',
            status: 'completed',
            submittedDate: '2024-01-27',
            preferences: {
                states: ['mumbai', 'delhi', 'bangalore', 'pune', 'hyderabad'],
                reasons: [
                    'Financial planning',
                    'Budget management',
                    'Cost control',
                    'Financial reporting',
                    'Audit coordination'
                ]
            }
        }
    ]
};

// Chart instances
let statesChart = null;
let reasonsChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);

        // Show appropriate dashboard based on role
        if (currentUser.role === 'admin') {
            loadMasterDashboardData();
            showMasterDashboard();
        } else {
            loadUserData();
            showDashboard();
        }
    } else {
        showLogin();
    }

    // Set up event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Login form submission
    loginForm.addEventListener('submit', handleLogin);

    // Logout button
    logoutBtn.addEventListener('click', handleLogout);

    // Master dashboard logout button
    masterLogoutBtn.addEventListener('click', handleLogout);

    // Download all button
    downloadAllBtn.addEventListener('click', downloadAllEmployeeData);

    // Refresh data button
    refreshDataBtn.addEventListener('click', function () {
        loadMasterDashboardData();
        showMessage('Data refreshed successfully!', 'success');
    });

    // Save preferences button
    saveBtn.addEventListener('click', handleSavePreferences);

    // Submit application button
    submitBtn.addEventListener('click', handleSubmitApplication);

    // State selection change handlers
    const stateSelects = document.querySelectorAll('.state-select');
    stateSelects.forEach((select, index) => {
        select.addEventListener('change', function () {
            handleStateSelection(index, this.value);
        });
    });
}

function handleLogin(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Validate credentials
    if (users[username] && users[username].password === password) {
        currentUser = {
            username: username,
            ...users[username]
        };

        // Save user to localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));

        // Show appropriate dashboard based on role
        if (currentUser.role === 'admin') {
            showMasterDashboard();
            loadMasterDashboardData();
        } else {
            showDashboard();
            loadUserData();
        }

        // Clear form
        loginForm.reset();

        showMessage('Login successful!', 'success');
    } else {
        showMessage('Invalid username or password. Please try again.', 'error');
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userPreferences');

    // Hide all screens and show login
    loginScreen.classList.add('active');
    dashboardScreen.classList.remove('active');
    masterDashboardScreen.classList.remove('active');

    showMessage('You have been logged out successfully.', 'success');
}

function showLogin() {
    // Hide all screens and show login
    loginScreen.classList.add('active');
    dashboardScreen.classList.remove('active');
    masterDashboardScreen.classList.remove('active');
}

function showDashboard() {
    // Show only employee dashboard
    loginScreen.classList.remove('active');
    masterDashboardScreen.classList.remove('active');
    dashboardScreen.classList.add('active');
}

function showMasterDashboard() {
    // Show only master dashboard
    loginScreen.classList.remove('active');
    dashboardScreen.classList.remove('active');
    masterDashboardScreen.classList.add('active');
}

function loadUserData() {
    if (!currentUser) return;

    // Update user details in the dashboard
    document.getElementById('user-name').textContent = currentUser.fullName;
    document.getElementById('user-full-name').textContent = currentUser.fullName;
    document.getElementById('user-employee-id').textContent = currentUser.employeeId;
    document.getElementById('user-current-state').textContent = currentUser.currentState;
    document.getElementById('user-department').textContent = currentUser.department;
    document.getElementById('user-experience').textContent = currentUser.experience;

    // Load saved preferences if they exist
    loadSavedPreferences();
}

function loadSavedPreferences() {
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
        userPreferences = JSON.parse(savedPreferences);

        // Populate the form with saved data
        userPreferences.states.forEach((state, index) => {
            const select = document.querySelector(`[data-priority="${index + 1}"] .state-select`);
            const textarea = document.querySelector(`[data-priority="${index + 1}"] textarea`);

            if (select && state) {
                select.value = state;
            }
            if (textarea && userPreferences.reasons[index]) {
                textarea.value = userPreferences.reasons[index];
            }
        });
    }
}

function handleStateSelection(index, selectedState) {
    // Update user preferences
    if (!userPreferences.states) {
        userPreferences.states = new Array(5).fill('');
    }
    if (!userPreferences.reasons) {
        userPreferences.reasons = new Array(5).fill('');
    }

    userPreferences.states[index] = selectedState;

    // Check for duplicate selections
    checkForDuplicates();
}

function checkForDuplicates() {
    const stateSelects = document.querySelectorAll('.state-select');
    const selectedStates = Array.from(stateSelects).map(select => select.value).filter(state => state);

    // Reset all select styles
    stateSelects.forEach(select => {
        select.style.borderColor = '#e1e5e9';
    });

    // Check for duplicates
    const duplicates = selectedStates.filter((state, index) =>
        selectedStates.indexOf(state) !== index
    );

    if (duplicates.length > 0) {
        // Highlight duplicate selections
        stateSelects.forEach(select => {
            if (duplicates.includes(select.value)) {
                select.style.borderColor = '#dc3545';
            }
        });

        showMessage('Please select different locations for each preference. Duplicate selections are not allowed.', 'error');
        return false;
    }

    return true;
}

function handleSavePreferences() {
    // Collect all state selections and reasons
    const stateSelects = document.querySelectorAll('.state-select');
    const reasonTextareas = document.querySelectorAll('.reason-input textarea');

    userPreferences.states = Array.from(stateSelects).map(select => select.value);
    userPreferences.reasons = Array.from(reasonTextareas).map(textarea => textarea.value);

    // Validate selections
    if (!validateSelections()) {
        return;
    }

    // Save to localStorage
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));

    showMessage('Preferences saved successfully!', 'success');
}

function validateSelections() {
    const stateSelects = document.querySelectorAll('.state-select');
    const reasonTextareas = document.querySelectorAll('.reason-input textarea');

    // Check if all states are selected
    const selectedStates = Array.from(stateSelects).map(select => select.value).filter(state => state);

    if (selectedStates.length < 5) {
        showMessage('Please select all 5 locations for your transfer preferences.', 'error');
        return false;
    }

    // Check for duplicates
    if (!checkForDuplicates()) {
        return false;
    }

    // Check if all reasons are provided
    const providedReasons = Array.from(reasonTextareas).map(textarea => textarea.value.trim()).filter(reason => reason);

    if (providedReasons.length < 5) {
        showMessage('Please provide reasons for all your location selections.', 'error');
        return false;
    }

    return true;
}

function handleSubmitApplication() {
    // Validate before submission
    if (!validateSelections()) {
        return;
    }

    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate API call
    setTimeout(() => {
        // Reset loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        // Show success message
        showMessage('Application submitted successfully! Your transfer preferences have been recorded.', 'success');

        // Log the submission data (in a real app, this would be sent to a server)
        console.log('Transfer Application Submitted:', {
            user: currentUser,
            preferences: userPreferences,
            timestamp: new Date().toISOString()
        });

        // Optionally reset the form
        // resetForm();

    }, 2000);
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;

    // Insert message at the top of the dashboard main content
    const dashboardMain = document.querySelector('.dashboard-main');
    dashboardMain.insertBefore(messageDiv, dashboardMain.firstChild);

    // Auto-remove message after 5 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 5000);
}

function resetForm() {
    // Reset all state selections
    const stateSelects = document.querySelectorAll('.state-select');
    stateSelects.forEach(select => {
        select.value = '';
        select.style.borderColor = '#e1e5e9';
    });

    // Reset all reason textareas
    const reasonTextareas = document.querySelectorAll('.reason-input textarea');
    reasonTextareas.forEach(textarea => {
        textarea.value = '';
    });

    // Clear user preferences
    userPreferences = {
        states: [],
        reasons: []
    };

    localStorage.removeItem('userPreferences');
}

// Utility function to format location names for display
function formatLocationName(locationValue) {
    return locationValue.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// Master Dashboard Functions
function loadMasterDashboardData() {
    updateMasterStats();
    populateEmployeeTable();
    createCharts();
}

function updateMasterStats() {
    const completedEmployees = masterData.employees.filter(emp => emp.status === 'completed').length;
    const totalEmployees = masterData.employees.length;
    const uniqueStates = new Set();

    masterData.employees.forEach(emp => {
        if (emp.preferences && emp.preferences.states) {
            emp.preferences.states.forEach(state => uniqueStates.add(state));
        }
    });

    document.getElementById('total-employees').textContent = totalEmployees;
    document.getElementById('total-applications').textContent = completedEmployees;
    document.getElementById('unique-states').textContent = uniqueStates.size;
    document.getElementById('completion-rate').textContent = Math.round((completedEmployees / totalEmployees) * 100) + '%';
}

function populateEmployeeTable() {
    const tbody = document.getElementById('employee-table-body');
    tbody.innerHTML = '';

    masterData.employees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.department}</td>
            <td>${employee.currentLocation}</td>
            <td><span class="status-badge ${employee.status}">${employee.status}</span></td>
            <td>${employee.submittedDate || 'Not submitted'}</td>
            <td>
                <div class="table-actions">
                    <button class="table-btn view" onclick="viewEmployeeDetails('${employee.id}')">
                        <i class="fas fa-eye"></i> View
                    </button>
                    ${employee.status === 'completed' ?
                `<button class="table-btn download" onclick="downloadEmployeeData('${employee.id}')">
                            <i class="fas fa-download"></i> Download
                        </button>` : ''
            }
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function createCharts() {
    createStatesChart();
    createReasonsChart();
}

function createStatesChart() {
    const ctx = document.getElementById('statesChart').getContext('2d');

    // Count state preferences
    const stateCounts = {};
    masterData.employees.forEach(emp => {
        if (emp.preferences && emp.preferences.states) {
            emp.preferences.states.forEach(state => {
                const stateName = formatStateName(state);
                stateCounts[stateName] = (stateCounts[stateName] || 0) + 1;
            });
        }
    });

    // Get top 5 states
    const topStates = Object.entries(stateCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    if (statesChart) {
        statesChart.destroy();
    }

    statesChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topStates.map(([state]) => state),
            datasets: [{
                label: 'Number of Requests',
                data: topStates.map(([, count]) => count),
                backgroundColor: [
                    'rgba(255, 107, 107, 0.8)',
                    'rgba(255, 165, 0, 0.8)',
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(40, 167, 69, 0.8)',
                    'rgba(23, 162, 184, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 107, 107, 1)',
                    'rgba(255, 165, 0, 1)',
                    'rgba(102, 126, 234, 1)',
                    'rgba(40, 167, 69, 1)',
                    'rgba(23, 162, 184, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

function createReasonsChart() {
    const ctx = document.getElementById('reasonsChart').getContext('2d');

    // Count reason keywords
    const reasonCounts = {};
    masterData.employees.forEach(emp => {
        if (emp.preferences && emp.preferences.reasons) {
            emp.preferences.reasons.forEach(reason => {
                // Extract key words from reasons
                const words = reason.toLowerCase().split(' ').filter(word =>
                    word.length > 3 && !['the', 'and', 'for', 'with', 'this', 'that'].includes(word)
                );
                words.forEach(word => {
                    reasonCounts[word] = (reasonCounts[word] || 0) + 1;
                });
            });
        }
    });

    // Get top 5 reason keywords
    const topReasons = Object.entries(reasonCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5);

    if (reasonsChart) {
        reasonsChart.destroy();
    }

    reasonsChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: topReasons.map(([reason]) => reason.charAt(0).toUpperCase() + reason.slice(1)),
            datasets: [{
                data: topReasons.map(([, count]) => count),
                backgroundColor: [
                    'rgba(255, 107, 107, 0.8)',
                    'rgba(255, 165, 0, 0.8)',
                    'rgba(102, 126, 234, 0.8)',
                    'rgba(40, 167, 69, 0.8)',
                    'rgba(23, 162, 184, 0.8)'
                ],
                borderColor: [
                    'rgba(255, 107, 107, 1)',
                    'rgba(255, 165, 0, 1)',
                    'rgba(102, 126, 234, 1)',
                    'rgba(40, 167, 69, 1)',
                    'rgba(23, 162, 184, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function viewEmployeeDetails(employeeId) {
    const employee = masterData.employees.find(emp => emp.id === employeeId);
    if (employee) {
        alert(`Employee Details:\n\nName: ${employee.name}\nDepartment: ${employee.department}\nStatus: ${employee.status}\n\nPreferences:\n${employee.preferences ? employee.preferences.states.join(', ') : 'Not submitted'}`);
    }
}

function downloadEmployeeData(employeeId) {
    const employee = masterData.employees.find(emp => emp.id === employeeId);
    if (employee && employee.preferences) {
        // Prepare data for Excel
        const excelData = [
            ['Employee Transfer Preferences Report'],
            [''],
            ['Employee Details'],
            ['Employee ID', employee.id],
            ['Name', employee.name],
            ['Department', employee.department],
            ['Current Location', employee.currentLocation],
            ['Submitted Date', employee.submittedDate],
            [''],
            ['Transfer Preferences'],
            ['Priority', 'Preferred State', 'Reason'],
            ...employee.preferences.states.map((state, index) => [
                index + 1,
                formatStateName(state),
                employee.preferences.reasons[index] || 'No reason provided'
            ])
        ];

        // Create workbook and worksheet
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet(excelData);

        // Set column widths
        ws['!cols'] = [
            { wch: 15 },
            { wch: 30 },
            { wch: 50 }
        ];

        XLSX.utils.book_append_sheet(wb, ws, 'Employee Preferences');

        // Export to Excel
        XLSX.writeFile(wb, `${employee.id}_preferences.xlsx`);
    }
}

function downloadAllEmployeeData() {
    const completedEmployees = masterData.employees.filter(emp => emp.status === 'completed');

    // Create summary sheet
    const summaryData = [
        ['Employee Transfer Preferences Summary Report'],
        [''],
        ['Export Date', new Date().toLocaleDateString()],
        ['Total Employees', completedEmployees.length],
        [''],
        ['Employee List'],
        ['Employee ID', 'Name', 'Department', 'Current Location', 'Submitted Date', 'Status']
    ];

    completedEmployees.forEach(emp => {
        summaryData.push([
            emp.id,
            emp.name,
            emp.department,
            emp.currentLocation,
            emp.submittedDate,
            emp.status
        ]);
    });

    // Create detailed preferences sheet
    const detailsData = [
        ['Detailed Transfer Preferences'],
        [''],
        ['Employee ID', 'Name', 'Priority', 'Preferred State', 'Reason']
    ];

    completedEmployees.forEach(emp => {
        if (emp.preferences) {
            emp.preferences.states.forEach((state, index) => {
                detailsData.push([
                    emp.id,
                    emp.name,
                    index + 1,
                    formatStateName(state),
                    emp.preferences.reasons[index] || 'No reason provided'
                ]);
            });
        }
    });

    // Create analytics sheet
    const analyticsData = [
        ['Transfer Analytics'],
        [''],
        ['Top Requested States', 'Count'],
        ...getTopStatesData(),
        [''],
        ['Top Reasons', 'Count'],
        ...getTopReasonsData()
    ];

    // Create workbook with multiple sheets
    const wb = XLSX.utils.book_new();

    const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
    summaryWs['!cols'] = [
        { wch: 15 },
        { wch: 25 },
        { wch: 20 },
        { wch: 20 },
        { wch: 15 },
        { wch: 15 }
    ];

    const detailsWs = XLSX.utils.aoa_to_sheet(detailsData);
    detailsWs['!cols'] = [
        { wch: 15 },
        { wch: 25 },
        { wch: 10 },
        { wch: 30 },
        { wch: 50 }
    ];

    const analyticsWs = XLSX.utils.aoa_to_sheet(analyticsData);
    analyticsWs['!cols'] = [
        { wch: 30 },
        { wch: 10 }
    ];

    XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');
    XLSX.utils.book_append_sheet(wb, detailsWs, 'Detailed Preferences');
    XLSX.utils.book_append_sheet(wb, analyticsWs, 'Analytics');

    // Export to Excel
    XLSX.writeFile(wb, `all_employee_preferences_${new Date().toISOString().split('T')[0]}.xlsx`);
}

function getTopStatesData() {
    const stateCounts = {};
    masterData.employees.forEach(emp => {
        if (emp.preferences && emp.preferences.states) {
            emp.preferences.states.forEach(state => {
                const stateName = formatStateName(state);
                stateCounts[stateName] = (stateCounts[stateName] || 0) + 1;
            });
        }
    });

    return Object.entries(stateCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([state, count]) => [state, count]);
}

function getTopReasonsData() {
    const reasonCounts = {};
    masterData.employees.forEach(emp => {
        if (emp.preferences && emp.preferences.reasons) {
            emp.preferences.reasons.forEach(reason => {
                const words = reason.toLowerCase().split(' ').filter(word =>
                    word.length > 3 && !['the', 'and', 'for', 'with', 'this', 'that'].includes(word)
                );
                words.forEach(word => {
                    reasonCounts[word] = (reasonCounts[word] || 0) + 1;
                });
            });
        }
    });

    return Object.entries(reasonCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([reason, count]) => [reason.charAt(0).toUpperCase() + reason.slice(1), count]);
}

function exportChart(chartType) {
    let canvas;
    if (chartType === 'states') {
        canvas = document.getElementById('statesChart');
    } else if (chartType === 'reasons') {
        canvas = document.getElementById('reasonsChart');
    }

    if (canvas) {
        const url = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = url;
        a.download = `${chartType}_chart.png`;
        a.click();
    }
}

// Add some additional user interactions
document.addEventListener('DOMContentLoaded', function () {
    // Add real-time validation for reason textareas
    const reasonTextareas = document.querySelectorAll('.reason-input textarea');
    reasonTextareas.forEach(textarea => {
        textarea.addEventListener('input', function () {
            const index = Array.from(reasonTextareas).indexOf(this);
            if (userPreferences.reasons) {
                userPreferences.reasons[index] = this.value;
            }
        });
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', function (e) {
        // Ctrl/Cmd + S to save
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            handleSavePreferences();
        }

        // Ctrl/Cmd + Enter to submit
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            handleSubmitApplication();
        }
    });
});

// Add form validation feedback
function addValidationFeedback() {
    const stateSelects = document.querySelectorAll('.state-select');
    const reasonTextareas = document.querySelectorAll('.reason-input textarea');

    stateSelects.forEach(select => {
        select.addEventListener('blur', function () {
            if (this.value) {
                this.style.borderColor = '#28a745';
            } else {
                this.style.borderColor = '#dc3545';
            }
        });
    });

    reasonTextareas.forEach(textarea => {
        textarea.addEventListener('blur', function () {
            if (this.value.trim()) {
                this.style.borderColor = '#28a745';
            } else {
                this.style.borderColor = '#dc3545';
            }
        });
    });
}

// Initialize validation feedback when the page loads
document.addEventListener('DOMContentLoaded', addValidationFeedback);
