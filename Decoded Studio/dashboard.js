// Application Data
/* global auth, db */
import { auth, db } from './firebase.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { signOut } from './firebase.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
 const activePackagesEl = document.getElementById("activePackages");
  const contentItemsEl = document.getElementById("contentItems");
  const totalDownloadsEl = document.getElementById("totalDownloads");
  const openTicketsEl = document.getElementById("openTickets");


let liveUser = {}; // will hold Firestore user docs




 
  /* keep your existing plan-name injection */
 auth.onAuthStateChanged(async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  // DOM element refs
  
  // Fetch content items and total downloads from Firestore subcollection 'content'
  const contentCollectionRef = collection(db, "users", user.uid, "content");
  let contentItemsCount = 0;
  let totalDownloads = 0;

  const contentSnapshot = await getDocs(contentCollectionRef);
  contentItemsCount = contentSnapshot.docs.length;
  contentSnapshot.docs.forEach((doc) => {
    const contentData = doc.data();
    totalDownloads += contentData.downloadCount || 0;
  });

  if (contentItemsEl) contentItemsEl.textContent = contentItemsCount;
  if (totalDownloadsEl) totalDownloadsEl.textContent = totalDownloads;

  // Fetch open tickets count from Firestore subcollection 'tickets'
  const ticketsCollectionRef = collection(db, "users", user.uid, "tickets");
  const openTicketsQuery = query(ticketsCollectionRef, where("status", "==", "open"));
  const openTicketsSnapshot = await getDocs(openTicketsQuery);
  const openTicketsCount = openTicketsSnapshot.docs.length;

  if (openTicketsEl) openTicketsEl.textContent = openTicketsCount;

  // Update username and avatar (sidebar and header)
  const welcomeNameEl = document.getElementById("welcomeName");
  if (welcomeNameEl) welcomeNameEl.textContent = user.displayName || data.businessName || "Friend";

  const avatarImg = document.getElementById("userAvatar");
  if (avatarImg) avatarImg.src = user.photoURL || data.photoURL || "./Assets/default.svg";

  const headerUserName = document.getElementById("headerUserName");
  if (headerUserName) headerUserName.textContent = user.displayName || data.businessName || "Friend";

  const headerUserAvatar = document.getElementById("headerUserAvatar");
  if (headerUserAvatar) headerUserAvatar.src = user.photoURL || data.photoURL || "./Assets/default.svg";

 

  // Fetch user doc
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) {
    window.location.href = "onboarding.html";
    return;
  }

  const data = snap.data();

  // Update metrics...
  const planMap = { launch: 1, scale: 2, grow: 3, custom: 4 };
  const userPlan = data.activePlan || "";
  const activePackagesCount = planMap[userPlan.toLowerCase()] || 0;
  if (activePackagesEl) activePackagesEl.textContent = activePackagesCount;


});

  
  document.getElementById('logoutBtn').onclick = async () => {
    await signOut(auth);
    window.location.href = "index.html";
  };
const profileToggle = document.getElementById("profileToggle");
const dropdown = document.querySelector(".profile-dropdown");

if (profileToggle && dropdown) {
  profileToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  });

  // Close the dropdown if clicked outside
  document.addEventListener("click", () => {
    dropdown.style.display = "none";
  });
}



async function initialiseDashboard(user) {
  await populateUserInfo(user);       // pass the user object
  populateDashboard();                // now safe to run
  populatePackages();
  populateContent();
  populatePayments();
  populateTickets();
  populateDownloads();
  setupEventListeners();              // moved inside so buttons work too
}

// function initializeElements() {
//   sidebar = document.getElementById('sidebar');
//   mobileMenuBtn = document.getElementById('mobileMenuBtn');
//   sidebarToggle = document.getElementById('sidebarToggle');
//   navItems = document.querySelectorAll('.nav-item');
//   contentSections = document.querySelectorAll('.content-section');
//   searchInput = document.getElementById('searchInput');
  
//   // Modal Elements
//   createTicketModal = document.getElementById('createTicketModal');
//   createTicketBtn = document.getElementById('createTicketBtn');
//   closeTicketModal = document.getElementById('closeTicketModal');
//   cancelTicket = document.getElementById('cancelTicket');
//   ticketForm = document.getElementById('ticketForm');
  
//   // Set initial active section
//   showSection('dashboard');
// }


// Set user name and avatar in the right header
// const headerUserName = document.getElementById("headerUserName");
// if (headerUserName) {
//   headerUserName.textContent = user.displayName || data.businessName || "Friend";
// }
// const headerUserAvatar = document.getElementById("headerUserAvatar");
// if (headerUserAvatar) {
//   headerUserAvatar.src = user.photoURL || data.photoURL || "./Assets/default.svg";
// }



function setupEventListeners() {
  // Mobile menu toggle
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleSidebar);
  }
  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', toggleSidebar);
  }

  // Navigation
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const section = e.currentTarget.dataset.section;
      navigateToSection(section);
    });
  });

  // Search functionality
  if (searchInput) {
    searchInput.addEventListener('input', handleSearch);
  }

  // Quick actions
  document.querySelectorAll('.quick-action-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const action = e.currentTarget.dataset.action;
      handleQuickAction(action);
    });
  });

  // Modal events
  if (createTicketBtn) {
    createTicketBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showModal(createTicketModal);
    });
  }
  if (closeTicketModal) {
    closeTicketModal.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal(createTicketModal);
    });
  }
  if (cancelTicket) {
    cancelTicket.addEventListener('click', (e) => {
      e.preventDefault();
      hideModal(createTicketModal);
    });
  }
  if (ticketForm) {
    ticketForm.addEventListener('submit', handleTicketSubmit);
  }

  // Content filters
  const contentTypeFilter = document.getElementById('contentType');
  const contentMonthFilter = document.getElementById('contentMonth');
  if (contentTypeFilter) contentTypeFilter.addEventListener('change', filterContent);
  if (contentMonthFilter) contentMonthFilter.addEventListener('change', filterContent);

  // Form submissions
  const personalInfoForm = document.getElementById('personalInfoForm');
  const businessInfoForm = document.getElementById('businessInfoForm');
  if (personalInfoForm) personalInfoForm.addEventListener('submit', handlePersonalInfoSubmit);
  if (businessInfoForm) businessInfoForm.addEventListener('submit', handleBusinessInfoSubmit);

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
      hideModal(e.target);
    }
  });
}

function toggleSidebar() {
  if (sidebar) {
    sidebar.classList.toggle('open');
  }
}

function navigateToSection(section) {
  console.log('Navigating to section:', section);
  
  // Update navigation active state
  navItems.forEach(item => item.classList.remove('active'));
  const activeNavItem = document.querySelector(`[data-section="${section}"]`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
  }

  // Show section
  showSection(section);

  // Close mobile sidebar
  if (sidebar) {
    sidebar.classList.remove('open');
  }
}

function showSection(sectionName) {
  console.log('Showing section:', sectionName);
  
  // Hide all sections
  contentSections.forEach(section => {
    section.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(`${sectionName}-section`);
  if (targetSection) {
    targetSection.classList.add('active');
    console.log('Section found and activated:', sectionName);
  } else {
    console.error('Section not found:', `${sectionName}-section`);
    // Fallback to dashboard if section not found
    const dashboardSection = document.getElementById('dashboard-section');
    if (dashboardSection) {
      dashboardSection.classList.add('active');
    }
  }
}

//populate user info
async function populateUserInfo(user) {
  const snap = await getDoc(doc(db, 'users', user.uid));
  if (!snap.exists()) return;
  liveUser = snap.data();

  // update welcome text
  const name = liveUser.displayName || liveUser.businessName || 'Friend';
  document.getElementById('welcomeName').textContent = name;

  // update avatar
  const avatarImg = document.getElementById('userAvatar');
  if (liveUser.photoURL) avatarImg.src = liveUser.photoURL;
}


async function populateDashboard() {
  // Update metrics
  const activePackagesEl = document.getElementById('activePackages');
  const contentItemsEl = document.getElementById('contentItems');
  const totalDownloadsEl = document.getElementById('totalDownloads');
  const supportStatusEl = document.getElementById('supportStatus');

const planMap = { launch: 1, scale: 2, grow: 3, custom: 4 };
const userPlan = data.activePlan || "";
const activePackagesCount = planMap[userPlan.toLowerCase()] || 0;
if (activePackagesEl) activePackagesEl.textContent = activePackagesCount;

const contentCollectionRef = collection(db, "users", user.uid, "content");
let contentItemsCount = 0;
let totalDownloads = 0;

const contentSnapshot = await getDocs(contentCollectionRef);
contentItemsCount = contentSnapshot.docs.length;

contentSnapshot.docs.forEach(doc => {
  const contentData = doc.data();
  totalDownloads += contentData.downloadCount || 0;
});

if (contentItemsEl) contentItemsEl.textContent = contentItemsCount;
if (totalDownloadsEl) totalDownloadsEl.textContent = totalDownloads;



const ticketsCollectionRef = collection(db, "users", user.uid, "tickets");
const openTicketsQuery = query(ticketsCollectionRef, where("status", "==", "open"));
const openTicketsSnapshot = await getDocs(openTicketsQuery);

const openTicketsCount = openTicketsSnapshot.docs.length;
if (openTicketsEl) openTicketsEl.textContent = openTicketsCount;



  const activePackages = appData.packages.filter(p => p.status === 'Active').length;
  const openTickets = appData.supportTickets.filter(t => t.status === 'Open').length;

  if (activePackagesEl) activePackagesEl.textContent = activePackages;
  if (contentItemsEl) contentItemsEl.textContent = appData.analytics.totalDownloads;
  if (totalDownloadsEl) totalDownloadsEl.textContent = appData.analytics.totalDownloads;
  if (supportStatusEl) supportStatusEl.textContent = openTickets;

  // Populate recent activity
  const activityList = document.getElementById('activityList');
  if (activityList) {
    const activities = [
      { title: 'Downloaded Fitness Motivation Posts', time: '2 hours ago', icon: '📥', bg: '#1FB8CD' },
      { title: 'New content delivered - Workout Reels', time: '1 day ago', icon: '🎥', bg: '#FFC185' },
      { title: 'Support ticket resolved', time: '2 days ago', icon: '✅', bg: '#B4413C' },
      { title: 'Package renewed - Grow Pack', time: '3 days ago', icon: '📦', bg: '#5D878F' }
    ];

    activityList.innerHTML = activities.map(activity => `
      <div class="activity-item">
        <div class="activity-icon" style="background-color: ${activity.bg};">
          ${activity.icon}
        </div>
        <div class="activity-content">
          <div class="activity-title">${activity.title}</div>
          <div class="activity-time">${activity.time}</div>
        </div>
      </div>
    `).join('');
  }
}

function populatePackages() {
  const packagesGrid = document.getElementById('packagesGrid');
  if (!packagesGrid) return;

  packagesGrid.innerHTML = appData.packages.map(pkg => `
    <div class="package-card">
      <div class="package-header">
        <h3 class="package-name">${pkg.name}</h3>
        <span class="status status--${pkg.status.toLowerCase() === 'active' ? 'success' : 'error'}">
          ${pkg.status}
        </span>
      </div>
      <div class="package-body">
        <ul class="package-features">
          ${pkg.features.map(feature => `<li>${feature}</li>`).join('')}
        </ul>
        <div class="package-info">
          <span class="package-price">${pkg.price}</span>
          <span class="package-next">Next: ${formatDate(pkg.nextDelivery)}</span>
        </div>
        <div class="package-actions mt-16">
          <button class="btn ${pkg.status === 'Active' ? 'btn--outline' : 'btn--primary'} btn--sm" onclick="managePackage(${pkg.id})">
            ${pkg.status === 'Active' ? 'Manage' : 'Renew'}
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function populateContent() {
  const contentGrid = document.getElementById('contentGrid');
  if (!contentGrid) return;

  displayContent(appData.contentLibrary);
}

function displayContent(content) {
  const contentGrid = document.getElementById('contentGrid');
  if (!contentGrid) return;

  contentGrid.innerHTML = content.map(item => `
    <div class="content-item" data-type="${item.type}" data-date="${item.deliveryDate}">
      <img src="${item.thumbnail}" alt="${item.title}" class="content-thumbnail" onerror="this.style.display='none'">
      <div class="content-info">
        <h4 class="content-title">${item.title}</h4>
        <div class="content-meta">
          <span class="content-type">${item.type}</span>
          <span class="content-date">${formatDate(item.deliveryDate)}</span>
        </div>
        <div class="content-actions">
          <button class="btn btn--primary btn--sm" onclick="downloadContent(${item.id})">
            <i class="fas fa-download"></i>
            Download (${item.downloads})
          </button>
          <button class="btn btn--outline btn--sm" onclick="previewContent(${item.id})">
            <i class="fas fa-eye"></i>
            Preview
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function populatePayments() {
  const paymentsTableBody = document.getElementById('paymentsTableBody');
  if (!paymentsTableBody) return;

  paymentsTableBody.innerHTML = appData.paymentHistory.map(payment => `
    <tr>
      <td>${payment.id}</td>
      <td>${formatDate(payment.date)}</td>
      <td>${payment.package}</td>
      <td>${payment.amount}</td>
      <td><span class="status status--success">${payment.status}</span></td>
      <td>${payment.method}</td>
      <td>
        <button class="btn btn--outline btn--sm" onclick="downloadInvoice('${payment.id}')">
          <i class="fas fa-download"></i>
          Invoice
        </button>
      </td>
    </tr>
  `).join('');
}

function populateTickets() {
  const ticketsGrid = document.getElementById('ticketsGrid');
  if (!ticketsGrid) return;

  ticketsGrid.innerHTML = appData.supportTickets.map(ticket => `
    <div class="ticket-card">
      <div class="ticket-header">
        <div>
          <div class="ticket-id">${ticket.id}</div>
          <h4 class="ticket-subject">${ticket.subject}</h4>
        </div>
        <span class="status status--${ticket.status.toLowerCase() === 'open' ? 'warning' : 'success'}">
          ${ticket.status}
        </span>
      </div>
      <div class="ticket-meta">
        <span>Priority: <strong>${ticket.priority}</strong></span>
        <span>Created: ${formatDate(ticket.created)}</span>
      </div>
      <div class="ticket-actions mt-16">
        <button class="btn btn--outline btn--sm" onclick="viewTicket('${ticket.id}')">
          View Details
        </button>
      </div>
    </div>
  `).join('');
}

function populateDownloads() {
  const downloadsTableBody = document.getElementById('downloadsTableBody');
  if (!downloadsTableBody) return;

  downloadsTableBody.innerHTML = appData.contentLibrary.map(item => `
    <tr>
      <td>${item.title}</td>
      <td>${item.type}</td>
      <td>${formatDate(item.deliveryDate)}</td>
      <td>${item.downloads}</td>
      <td>
        <button class="btn btn--primary btn--sm" onclick="redownloadContent(${item.id})">
          <i class="fas fa-download"></i>
          Download
        </button>
      </td>
    </tr>
  `).join('');
}

function handleSearch(e) {
  const query = e.target.value.toLowerCase();
  const currentSection = document.querySelector('.content-section.active');
  
  if (currentSection && currentSection.id === 'content-section') {
    const filteredContent = appData.contentLibrary.filter(item => 
      item.title.toLowerCase().includes(query) ||
      item.type.toLowerCase().includes(query)
    );
    displayContent(filteredContent);
  }
}

function filterContent() {
  const typeFilter = document.getElementById('contentType');
  const monthFilter = document.getElementById('contentMonth');
  
  if (!typeFilter || !monthFilter) return;
  
  let filteredContent = appData.contentLibrary;
  
  if (typeFilter.value !== 'all') {
    filteredContent = filteredContent.filter(item => item.type === typeFilter.value);
  }
  
  if (monthFilter.value !== 'all') {
    filteredContent = filteredContent.filter(item => 
      item.deliveryDate.startsWith(monthFilter.value)
    );
  }
  
  displayContent(filteredContent);
}

function handleQuickAction(action) {
  switch(action) {
    case 'browse-content':
      navigateToSection('content');
      break;
    case 'create-ticket':
      if (createTicketModal) {
        showModal(createTicketModal);
      }
      break;
    case 'download-all':
      downloadAllContent();
      break;
  }
}

function showModal(modal) {
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function hideModal(modal) {
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function handleTicketSubmit(e) {
  e.preventDefault();
  const ticketSubject = document.getElementById('ticketSubject');
  const ticketPriority = document.getElementById('ticketPriority');
  const ticketDescription = document.getElementById('ticketDescription');
  
  if (!ticketSubject || !ticketPriority || !ticketDescription) return;
  
  const ticketData = {
    subject: ticketSubject.value,
    priority: ticketPriority.value,
    description: ticketDescription.value
  };
  
  // Simulate ticket creation
  const newTicket = {
    id: `TCK-${String(appData.supportTickets.length + 1).padStart(3, '0')}`,
    subject: ticketData.subject,
    status: 'Open',
    priority: ticketData.priority,
    created: new Date().toISOString().split('T')[0],
    lastUpdate: new Date().toISOString().split('T')[0]
  };
  
  appData.supportTickets.unshift(newTicket);
  
  // Show success message with better feedback
  showNotification('Support ticket created successfully!', 'success');
  
  // Reset form and close modal
  e.target.reset();
  hideModal(createTicketModal);
  
  // Refresh tickets display
  populateTickets();
  populateDashboard(); // Update support status count
}

function handlePersonalInfoSubmit(e) {
  e.preventDefault();
  showNotification('Personal information updated successfully!', 'success');
}

function handleBusinessInfoSubmit(e) {
  e.preventDefault();
  showNotification('Business profile updated successfully!', 'success');
}

// Utility Functions
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function downloadContent(contentId) {
  const content = appData.contentLibrary.find(item => item.id === contentId);
  if (content) {
    // Increment download count
    content.downloads++;
    
    // Show success feedback
    showNotification(`"${content.title}" downloaded successfully!`, 'success');
    
    // Update displays
    populateContent();
    populateDownloads();
  }
}

function redownloadContent(contentId) {
  downloadContent(contentId);
}

function previewContent(contentId) {
  const content = appData.contentLibrary.find(item => item.id === contentId);
  if (content) {
    // Open preview in new tab
    window.open(content.thumbnail, '_blank');
  }
}

function downloadAllContent() {
  let downloadCount = 0;
  appData.contentLibrary.forEach(content => {
    content.downloads++;
    downloadCount++;
  });
  
  showNotification(`Downloaded ${downloadCount} content items successfully!`, 'success');
  populateContent();
  populateDownloads();
}

function downloadInvoice(invoiceId) {
  showNotification(`Invoice ${invoiceId} downloaded successfully!`, 'success');
}

function viewTicket(ticketId) {
  const ticket = appData.supportTickets.find(t => t.id === ticketId);
  if (ticket) {
    showNotification(`Viewing ticket: ${ticket.subject}`, 'info');
  }
}

function managePackage(packageId) {
  const pkg = appData.packages.find(p => p.id === packageId);
  if (pkg) {
    if (pkg.status === 'Active') {
      showNotification(`Managing ${pkg.name} package`, 'info');
    } else {
      showNotification(`Renewing ${pkg.name} package`, 'info');
    }
  }
}

function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.textContent = message;
  
  // Add styles
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-${type === 'success' ? 'success' : type === 'error' ? 'error' : 'info'});
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 9999;
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
  // Escape key closes modals
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
      hideModal(modal);
    });
  }
  
  // Ctrl/Cmd + K for search focus
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    if (searchInput) {
      searchInput.focus();
    }
  }
});

// Auto-save form data (simulation)
function autoSaveFormData() {
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        console.log('Auto-saving:', input.name || input.id, input.value);
      });
    });
  });
}

// Initialize auto-save after DOM is loaded
setTimeout(autoSaveFormData, 1000);