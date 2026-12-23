const adoptedChildrenRecords = [
  {
    childId: 1,
    childName: 'Aarav',
    parentName: 'Rohit Sharma & Neha Sharma',
    parentPhone: '+91 98765 43210',
    familyAddress: '12 Green Park, New Delhi, Delhi',
    adoptionDate: '2026-04-18',
    paperwork: [
      'Child identity and birth certificate verification',
      'Home study report and family background check',
      'Adoption consent and legal declaration forms',
      'Medical fitness and vaccination records',
      'Final court approval and adoption certificate'
    ]
  },
  {
    childId: 6,
    childName: 'Ananya',
    parentName: 'Arjun & Priya Nair',
    parentPhone: '+91 98110 22033',
    familyAddress: '22 Lake View Road, Kochi, Kerala',
    adoptionDate: '2026-08-02',
    paperwork: [
      'Parental consent form signed by both guardians',
      'Home safety and living condition assessment',
      'Adoption counseling completion certificate',
      'School enrollment and welfare checklist',
      'Final adoption registration and approval file'
    ]
  },
  {
    childId: 7,
    childName: 'Rhea',
    parentName: 'Karan Malhotra & Simran Malhotra',
    parentPhone: '+91 97888 33120',
    familyAddress: '14 Gulmohar Lane, Jaipur, Rajasthan',
    adoptionDate: '2026-09-14',
    paperwork: [
      'Birth certificate and identity verification',
      'Income and housing evaluation',
      'Family background and child compatibility review',
      'Medical fitness and counseling records',
      'Final legal adoption approval'
    ]
  }
];

const children = [
  {
    id: 1,
    name: 'Aarav',
    age: 8,
    gender: 'Boy',
    city: 'Delhi',
    state: 'Delhi',
    location: { lat: 28.6139, lng: 77.209 },
    interest: 'Drawing and reading',
    story:
      'Aarav is a curious and kind child who enjoys drawing and learning new words. He responds well to calm routines and a caring home environment with emotional support.',
    needs: ['Stable family support', 'School readiness', 'Creative learning'],
    highlight: 'Curious and gentle',
    emoji: '🎨',
    photo: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80',
    status: 'adopted',
    adopted: true
  },
  {
    id: 2,
    name: 'Saanvi',
    age: 6,
    gender: 'Girl',
    city: 'Mumbai',
    state: 'Maharashtra',
    location: { lat: 19.076, lng: 72.8777 },
    interest: 'Dancing and music',
    story:
      'Saanvi is cheerful and expressive. She enjoys music, dancing, and being around people who make her feel safe and welcomed. She does best in warm and playful homes.',
    needs: ['Kind family environment', 'Confidence building', 'Music participation'],
    highlight: 'Joyful and expressive',
    emoji: '💃',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    status: 'available',
    adopted: false
  },
  {
    id: 3,
    name: 'Vihaan',
    age: 10,
    gender: 'Boy',
    city: 'Bengaluru',
    state: 'Karnataka',
    location: { lat: 12.9716, lng: 77.5946 },
    interest: 'Football and science',
    story:
      'Vihaan is active, bright, and eager to learn. He enjoys football and asking questions about nature and science. He needs a home that supports both play and learning.',
    needs: ['Healthy routine', 'School support', 'Active lifestyle'],
    highlight: 'Energetic and smart',
    emoji: '⚽',
    photo: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=800&q=80',
    status: 'available',
    adopted: false
  },
  {
    id: 4,
    name: 'Meher',
    age: 7,
    gender: 'Girl',
    city: 'Ahmedabad',
    state: 'Gujarat',
    location: { lat: 23.0225, lng: 72.5714 },
    interest: 'Storytelling and crafts',
    story:
      'Meher is lively and imaginative. She loves creative activities and enjoys being in an environment filled with warmth, encouragement, and structure.',
    needs: ['Stable routine', 'Creative support', 'Safe nurturing home'],
    highlight: 'Imaginative and bright',
    emoji: '🎨',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    status: 'available',
    adopted: false
  },
  {
    id: 5,
    name: 'Kabir',
    age: 9,
    gender: 'Boy',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    location: { lat: 26.8467, lng: 80.9462 },
    interest: 'Cycling and puzzles',
    story:
      'Kabir is observant and thoughtful. He enjoys problem-solving, outdoor play, and a calm environment that supports healthy growth and learning.',
    needs: ['Outdoor activities', 'Routine care', 'Family guidance'],
    highlight: 'Calm and thoughtful',
    emoji: '🧩',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    status: 'adoption-in-progress',
    adopted: false
  },
  {
    id: 6,
    name: 'Ananya',
    age: 5,
    gender: 'Girl',
    city: 'Kochi',
    state: 'Kerala',
    location: { lat: 9.9312, lng: 76.2673 },
    interest: 'Dancing and painting',
    story:
      'Ananya is gentle, cheerful, and affectionate. She thrives in caring families and responds well to routines that help her feel secure and included.',
    needs: ['Supportive family bond', 'Learning encouragement', 'Emotional security'],
    highlight: 'Happy and affectionate',
    emoji: '💖',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
    status: 'adopted',
    adopted: true
  },
  {
    id: 7,
    name: 'Rhea',
    age: 11,
    gender: 'Girl',
    city: 'Jaipur',
    state: 'Rajasthan',
    location: { lat: 26.9124, lng: 75.7873 },
    interest: 'Reading and music',
    story:
      'Rhea is disciplined, curious, and kind-hearted. She enjoys reading, music, and a home environment where education and kindness are encouraged daily.',
    needs: ['Education support', 'Warm family setting', 'Learning environment'],
    highlight: 'Disciplined and caring',
    emoji: '📚',
    photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    status: 'adopted',
    adopted: true
  },
  {
    id: 8,
    name: 'Arjun',
    age: 8,
    gender: 'Boy',
    city: 'Patna',
    state: 'Bihar',
    location: { lat: 25.5941, lng: 85.1376 },
    interest: 'Sports and nature',
    story:
      'Arjun is energetic and full of curiosity. He enjoys being outdoors and benefits from a family that can encourage both play and learning in a balanced way.',
    needs: ['Healthy routine', 'Outdoor activities', 'Guided support'],
    highlight: 'Energetic and curious',
    emoji: '🏃',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    status: 'available',
    adopted: false
  }
];

const requiredDocuments = [
  { id: 'birth_certificate', label: 'Birth certificate' },
  { id: 'id_proof', label: 'Identity proof' },
  { id: 'address_proof', label: 'Address proof' },
  { id: 'income_proof', label: 'Income proof' },
  { id: 'marriage_certificate', label: 'Marriage certificate' },
  { id: 'home_study', label: 'Home study report' },
  { id: 'medical_report', label: 'Medical fitness report' },
  { id: 'bank_statement', label: 'Bank statement' }
];

const documentComplianceState = {
  applicantName: 'Demo Applicant',
  submittedDocs: ['birth_certificate', 'id_proof', 'income_proof']
};

const adoptionCenters = [
  {
    id: 1,
    name: 'Asha Kiran Adoption Center',
    location: { lat: 28.6139, lng: 77.209 },
    address: 'Janpath, New Delhi, Delhi',
    phone: '+91 11 2233 4401'
  },
  {
    id: 2,
    name: 'Mumbai Family Care Center',
    location: { lat: 19.076, lng: 72.8777 },
    address: 'Andheri East, Mumbai, Maharashtra',
    phone: '+91 22 6677 9900'
  },
  {
    id: 3,
    name: 'Bengaluru Child Welfare Hub',
    location: { lat: 12.9716, lng: 77.5946 },
    address: 'Koramangala, Bengaluru, Karnataka',
    phone: '+91 80 4455 7701'
  },
  {
    id: 4,
    name: 'Chennai Hope Homes',
    location: { lat: 13.0827, lng: 80.2707 },
    address: 'T Nagar, Chennai, Tamil Nadu',
    phone: '+91 44 9988 1122'
  },
  {
    id: 5,
    name: 'Kolkata Guardian Support',
    location: { lat: 22.5726, lng: 88.3639 },
    address: 'Salt Lake, Kolkata, West Bengal',
    phone: '+91 33 4455 2211'
  }
];

const API_BASE = 'http://localhost:8001';
const TOKEN_KEY = 'smartchild_token';
const USER_KEY = 'smartchild_user';

const demoAccounts = {
  user: { email: 'demo.user@gmail.com', password: 'user123' },
  admin: { email: 'admin@smartchild.in', password: 'admin123' }
};

const registeredUsers = [];
const otpStore = {
  register: null
};

const authScreen = document.getElementById('authScreen');
const appScreen = document.getElementById('appScreen');
const childListEl = document.getElementById('childList');
const selectedChildEl = document.getElementById('selectedChild');
const nearestCenterEl = document.getElementById('nearestCenter');
const adminPanel = document.getElementById('adminPanel');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const addChildForm = document.getElementById('addChildForm');
const formStatus = document.getElementById('formStatus');
const adoptionRequestForm = document.getElementById('adoptionRequestForm');
const requestResult = document.getElementById('requestResult');
const requestChildSelect = document.getElementById('requestChild');

let selectedRole = 'user';
let currentUserRole = null;
let currentUserId = null;

function getStoredUser() {
  try {
    const storedUser = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
    return storedUser || null;
  } catch (error) {
    return null;
  }
}

function renderUserProfile() {
  const profileName = document.getElementById('profileName');
  const profileMeta = document.getElementById('profileMeta');
  const profileAvatar = document.getElementById('profileAvatar');
  const profileBar = document.getElementById('userProfileBar');

  if (!profileName || !profileMeta || !profileAvatar || !profileBar) return;

  const storedUser = getStoredUser();
  const activeRole = currentUserRole || storedUser?.role || 'applicant';
  const displayName = storedUser?.full_name || (activeRole === 'admin' ? 'System Administrator' : 'Applicant');
  const email = storedUser?.email || 'user@example.com';

  profileName.textContent = displayName;
  profileMeta.textContent = `${activeRole === 'admin' ? 'Administrator' : 'Applicant'} • ${email}`;
  profileAvatar.textContent = displayName.charAt(0).toUpperCase();
  profileBar.classList.toggle('is-hidden', !storedUser && !currentUserRole);
}

function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  currentUserRole = null;
  currentUserId = null;

  authScreen.classList.remove('hidden');
  appScreen.classList.add('hidden');
  adminPanel.classList.add('hidden');
  renderUserProfile();
  loginForm.reset();
  registerForm.reset();
}

function authHeaders(extra = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  return {
    ...extra,
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

async function apiRequest(path, options = {}) {
  const { body, form = false, requiresAuth = false, method = 'GET' } = options;
  const headers = { ...(options.headers || {}) };

  if (requiresAuth) {
    Object.assign(headers, authHeaders());
  }

  if (body && !form && !(body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body instanceof FormData ? body : body ?? undefined
  });

  let payload = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    payload = await response.json();
  } else if (response.status !== 204) {
    const text = await response.text();
    payload = text ? { message: text } : null;
  }

  if (!response.ok) {
    const errorDetail = payload?.detail || payload?.message || 'Request failed';
    throw new Error(errorDetail);
  }

  return payload;
}

async function ensureDemoAccountsSeeded() {
  try {
    await apiRequest('/api/auth/seed-demo-admin', { method: 'POST' });
    await apiRequest('/api/auth/seed-demo-user', { method: 'POST' });
  } catch (error) {
    console.warn('Demo account seeding skipped:', error);
  }
}

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function isGmailAddress(value) {
  return /^[^\s@]+@gmail\.com$/i.test(value.trim());
}

function isValidLoginEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function showOtpMessage(message) {
  alert(message);
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function haversineDistance(lat1, lon1, lat2, lon2) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

function toggleRoleButtons() {
  document.querySelectorAll('.role-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.role === selectedRole);
  });
}

function setupLoginHandlers() {
  document.querySelectorAll('.role-btn').forEach((button) => {
    button.addEventListener('click', () => {
      selectedRole = button.dataset.role;
      toggleRoleButtons();
    });
  });

  document.getElementById('showRegisterBtn').addEventListener('click', () => {
    registerForm.classList.toggle('hidden');
  });

  document.getElementById('sendRegisterOtpBtn').addEventListener('click', () => {
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();

    if (!name || !email || !phone) {
      showOtpMessage('Please fill your name, Gmail and phone before requesting OTP.');
      return;
    }

    if (!isGmailAddress(email)) {
      showOtpMessage('Use a valid Gmail address for registration.');
      return;
    }

    const otp = generateOtp();
    otpStore.register = { email, phone, otp };
    showOtpMessage(`Verification OTP sent to ${email}. Demo OTP: ${otp}`);
  });

  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const phone = document.getElementById('registerPhone').value.trim();
    const enteredOtp = document.getElementById('registerOtp').value.trim();

    if (!name || !email || !password || !phone || !enteredOtp) {
      alert('Please complete all registration fields and verify OTP.');
      return;
    }

    const storedOtp = otpStore.register;
    if (!storedOtp || storedOtp.email !== email || storedOtp.phone !== phone || storedOtp.otp !== enteredOtp) {
      alert('OTP verification failed. Please request a new OTP and try again.');
      return;
    }

    try {
      const payload = await apiRequest('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          full_name: name,
          email,
          password,
          phone,
          role_name: 'applicant'
        })
      });

      localStorage.setItem(TOKEN_KEY, payload.access_token);
      localStorage.setItem(
        USER_KEY,
        JSON.stringify({ full_name: name, email: payload.email, role: payload.role, user_id: payload.user_id })
      );
      currentUserRole = payload.role;
      currentUserId = payload.user_id;
      authScreen.classList.add('hidden');
      appScreen.classList.remove('hidden');
      adminPanel.classList.toggle('hidden', currentUserRole !== 'admin');
      renderUserProfile();
      renderChildList(children[0].id);
      selectChild(children[0].id);
      populateRequestChildOptions();
      registerForm.reset();
      registerForm.classList.add('hidden');
      alert('Registration successful. You are now logged in.');
    } catch (error) {
      alert(error.message || 'Registration failed. Please try again.');
    }
  });

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const gmail = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!gmail || !isValidLoginEmail(gmail) || !password) {
      alert('Please enter a valid email address and password.');
      return;
    }

    try {
      await ensureDemoAccountsSeeded();

      const response = await apiRequest('/api/auth/login', {
        method: 'POST',
        form: true,
        body: new URLSearchParams({ username: gmail, password })
      });

      localStorage.setItem(TOKEN_KEY, response.access_token);
      currentUserRole = response.role;
      currentUserId = response.user_id;

      const me = await apiRequest('/api/auth/me', { requiresAuth: true, method: 'GET' });
      localStorage.setItem(
        USER_KEY,
        JSON.stringify({ full_name: me.full_name, email: me.email, role: me.role, user_id: me.id })
      );

      authScreen.classList.add('hidden');
      appScreen.classList.remove('hidden');
      adminPanel.classList.toggle('hidden', currentUserRole !== 'admin');
      renderUserProfile();
      renderChildList(children[0].id);
      selectChild(children[0].id);
      populateRequestChildOptions();
      loginForm.reset();
    } catch (error) {
      alert(error.message || 'Invalid Gmail or password. Please try again.');
    }
  });
}

function getChildDisplayName(child) {
  if (child.status === 'adoption-in-progress') return 'Child in adoption';
  if (child.status === 'adopted') return 'Child adopted';
  return child.name;
}

function renderChildList(activeId = children[0].id) {
  childListEl.innerHTML = children
    .map(
      (child) => {
        const displayName = getChildDisplayName(child);
        const visibleAge = child.status === 'available' ? `${child.age} yrs` : 'In review';

        return `
          <button type="button" class="child-card ${child.id === activeId ? 'active' : ''}" data-id="${child.id}">
            <div class="child-card-main">
              <div class="child-portrait" style="background-image: url('${child.photo || 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=400&q=80'}');"></div>
              <div class="child-card-copy">
                <div class="child-card-header">
                  <h3 class="child-name">${displayName}</h3>
                  <span class="child-age">${visibleAge}</span>
                </div>
                <div class="child-meta">
                  <span>${child.gender}</span>
                  <span>${child.city}</span>
                </div>
                <div class="child-badges">
                  <span class="badge">${child.interest}</span>
                  <span class="badge status-${child.status || 'available'}">${child.status === 'available' ? 'Available' : child.status === 'adoption-in-progress' ? 'In adoption' : 'Adopted'}</span>
                </div>
              </div>
            </div>
          </button>
        `;
      }
    )
    .join('');

  childListEl.querySelectorAll('.child-card').forEach((button) => {
    button.addEventListener('click', () => selectChild(Number(button.dataset.id)));
  });
}

function findNearestCenter(child) {
  let nearest = adoptionCenters[0];
  let shortestDistance = Number.MAX_VALUE;

  adoptionCenters.forEach((center) => {
    const distance = haversineDistance(
      child.location.lat,
      child.location.lng,
      center.location.lat,
      center.location.lng
    );

    if (distance < shortestDistance) {
      shortestDistance = distance;
      nearest = center;
    }
  });

  return {
    center: nearest,
    distanceKm: shortestDistance
  };
}

function renderSelectedChild(child) {
  const nearest = findNearestCenter(child);
  const displayName = getChildDisplayName(child);
  const isHiddenDuringAdoption = child.status === 'adoption-in-progress';
  const ageLabel = child.status === 'available' ? `${child.age} years` : 'Review in process';

  selectedChildEl.innerHTML = `
    <div class="profile-top">
      <div class="avatar" style="background-image: url('${child.photo || 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=500&q=80'}'); background-size: cover; background-position: center;"></div>
      <div class="profile-header">
        <h2>${displayName}</h2>
        <div class="meta-row">
          <span class="meta-pill">${ageLabel}</span>
          <span class="meta-pill">${child.gender}</span>
          <span class="meta-pill">${child.city}, ${child.state}</span>
        </div>
      </div>
    </div>

    <div class="profile-body">
      <div class="story-box">
        <h3>${isHiddenDuringAdoption ? 'Adoption status' : `About ${displayName}`}</h3>
        <p>${isHiddenDuringAdoption ? 'This child is currently in the adoption process. Personal identifying details remain protected until approval is completed.' : child.story}</p>
      </div>

      <div class="summary-box">
        <h3>Matching Needs</h3>
        <ul class="summary-list">
          <li><span>Focus area</span><strong>${child.highlight}</strong></li>
          <li><span>Favorite activity</span><strong>${child.interest}</strong></li>
          <li><span>Support needed</span><strong>${child.needs[0]}</strong></li>
        </ul>
      </div>
    </div>
  `;

  nearestCenterEl.innerHTML = `
    <div class="center-info">
      <h3>${nearest.center.name}</h3>
      <p>${nearest.center.address}</p>
      <p>${nearest.center.phone}</p>
    </div>
    <div class="distance-chip">${nearest.distanceKm.toFixed(1)} km away</div>
  `;
}

function selectChild(childId) {
  const selectedChild = children.find((child) => child.id === childId) || children[0];
  renderChildList(selectedChild.id);
  renderSelectedChild(selectedChild);
  populateRequestChildOptions(selectedChild.id);
}

function populateRequestChildOptions(selectedId = children[0]?.id) {
  if (!requestChildSelect) return;

  const availableChildren = children.filter((child) => child.status === 'available');

  requestChildSelect.innerHTML = availableChildren
    .map(
      (child) => `
        <option value="${child.id}" ${child.id === selectedId ? 'selected' : ''}>${child.name} (${child.city})</option>
      `
    )
    .join('');

  if (!availableChildren.some((child) => child.id === selectedId)) {
    requestChildSelect.value = availableChildren[0]?.id || '';
  }
}

function getAdoptionStats() {
  const adoptedCount = children.filter((child) => child.adopted).length;
  const remainingCount = children.length - adoptedCount;
  const adoptionRate = children.length ? Math.round((adoptedCount / children.length) * 100) : 0;

  return {
    adoptedCount,
    remainingCount,
    adoptionRate
  };
}

function renderAdoptionChart() {
  const { adoptedCount, remainingCount, adoptionRate } = getAdoptionStats();
  const adoptedPercent = children.length ? (adoptedCount / children.length) * 100 : 0;
  const remainingPercent = 100 - adoptedPercent;

  const pieChart = document.getElementById('adoptionPieChart');
  const adoptedCountEl = document.getElementById('adoptedCount');
  const remainingCountEl = document.getElementById('remainingCount');
  const adoptionPercentEl = document.getElementById('adoptionPercent');

  if (!pieChart || !adoptedCountEl || !remainingCountEl || !adoptionPercentEl) return;

  pieChart.style.background = `conic-gradient(#2eb67d 0 ${adoptedPercent}%, #cddcff ${adoptedPercent}% 100%)`;
  adoptedCountEl.textContent = adoptedCount;
  remainingCountEl.textContent = remainingCount;
  adoptionPercentEl.textContent = `${adoptionRate}%`;
}

function renderAdoptionRecords() {
  const recordContainer = document.getElementById('adoptedChildrenRecords');
  if (!recordContainer) return;

  const adoptedRecords = adoptedChildrenRecords.filter((record) =>
    children.some((child) => child.id === record.childId && child.adopted)
  );

  if (!adoptedRecords.length) {
    recordContainer.innerHTML = '<p class="empty-records">No adopted children records available yet.</p>';
    return;
  }

  recordContainer.innerHTML = adoptedRecords
    .map(
      (record) => `
        <article class="adoption-record-card">
          <button type="button" class="record-header record-toggle" aria-expanded="false">
            <h3>${record.childName}</h3>
            <span class="record-badge">Adopted</span>
          </button>

          <div class="record-details" hidden>
            <div class="record-grid">
              <div class="record-field">
                <span>Parents / Guardians</span>
                <strong>${record.parentName}</strong>
              </div>
              <div class="record-field">
                <span>Phone Number</span>
                <strong>${record.parentPhone}</strong>
              </div>
              <div class="record-field">
                <span>Family Address</span>
                <strong>${record.familyAddress}</strong>
              </div>
              <div class="record-field">
                <span>Date of Adoption</span>
                <strong>${new Date(record.adoptionDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</strong>
              </div>
            </div>

            <div class="paperwork-box">
              <h4>Generated Adoption Paperwork</h4>
              <ul class="paperwork-list">
                ${record.paperwork.map((item) => `<li>${item}</li>`).join('')}
              </ul>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  recordContainer.querySelectorAll('.record-toggle').forEach((toggleButton) => {
    toggleButton.addEventListener('click', () => {
      const card = toggleButton.closest('.adoption-record-card');
      const details = card.querySelector('.record-details');
      const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';

      toggleButton.setAttribute('aria-expanded', String(!isExpanded));
      details.hidden = isExpanded;
      card.classList.toggle('is-open', !isExpanded);
    });
  });
}

function getCollectedDocumentIds() {
  const selectedDocuments = Array.from(document.querySelectorAll('#requiredDocumentList input[type="checkbox"]:checked')).map((checkbox) => checkbox.value);
  const uploadedDocuments = Array.from(document.querySelectorAll('#requiredDocumentList input[type="file"]')).
    filter((input) => input.files && input.files.length > 0).
    map((input) => input.dataset.docId);

  return [...new Set([...selectedDocuments, ...uploadedDocuments])];
}

function renderRequiredDocumentList() {
  const container = document.getElementById('requiredDocumentList');
  const countEl = document.getElementById('documentCount');
  if (!container || !countEl) return;

  container.innerHTML = requiredDocuments
    .map(
      (documentItem) => `
        <div class="doc-item">
          <label class="doc-scope">
            <input type="checkbox" value="${documentItem.id}" />
            <span>${documentItem.label}</span>
          </label>
          <div class="doc-upload-wrap">
            <input type="file" data-doc-id="${documentItem.id}" />
            <span class="doc-upload-name">No file uploaded</span>
          </div>
        </div>
      `
    )
    .join('');

  const updateCount = () => {
    const selectedCount = getCollectedDocumentIds().length;
    countEl.textContent = `${selectedCount} / ${requiredDocuments.length} collected`;
  };

  container.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener('change', updateCount);
  });

  container.querySelectorAll('input[type="file"]').forEach((input) => {
    input.addEventListener('change', (event) => {
      const fileName = event.target.files && event.target.files[0] ? event.target.files[0].name : 'No file uploaded';
      const label = event.target.parentElement.querySelector('.doc-upload-name');
      if (label) {
        label.textContent = fileName;
      }
      updateCount();
    });
  });

  updateCount();
}

function renderDocumentCompliance() {
  const container = document.getElementById('documentComplianceList');
  if (!container) return;

  const submittedSet = new Set(documentComplianceState.submittedDocs);
  const rows = requiredDocuments
    .map((documentItem) => {
      const isSubmitted = submittedSet.has(documentItem.id);
      return `
        <div class="document-status-row">
          <span>${documentItem.label}</span>
          <span class="status-tag ${isSubmitted ? 'submitted' : 'missing'}">${isSubmitted ? 'Submitted' : 'Not Submitted'}</span>
        </div>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="document-status-row">
      <strong>${documentComplianceState.applicantName}</strong>
      <span>${documentComplianceState.submittedDocs.length} / ${requiredDocuments.length} submitted</span>
    </div>
    ${rows}
  `;
}

function setupAdminForm() {
  addChildForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(addChildForm);
    const newChild = {
      id: Date.now(),
      name: formData.get('name').toString().trim(),
      age: Number(formData.get('age')),
      gender: formData.get('gender').toString(),
      city: formData.get('city').toString().trim(),
      state: formData.get('state').toString().trim(),
      location: {
        lat: Number(formData.get('lat')),
        lng: Number(formData.get('lng'))
      },
      interest: formData.get('interest').toString().trim(),
      story: formData.get('story').toString().trim(),
      adopted: false,
      needs: ['Family support', 'School readiness', 'Safe environment'],
      highlight: 'Needs a caring and stable home',
      emoji: '🤝'
    };

    children.push(newChild);
    addChildForm.reset();
    formStatus.textContent = 'New child record added successfully.';
    renderChildList(newChild.id);
    selectChild(newChild.id);
    renderAdoptionChart();
  });
}

function getBotReply(message) {
  const text = message.toLowerCase();

  if (text.includes('adopt') || text.includes('procedure') || text.includes('process')) {
    return 'To adopt, first explore available children, review their profile, and then connect with the nearest adoption center for guidance and formal steps.';
  }

  if (text.includes('center') || text.includes('location') || text.includes('nearest')) {
    return 'You can choose a child and the platform will automatically show the nearest adoption center based on the child\'s location.';
  }

  if (text.includes('child') || text.includes('profile')) {
    return 'Each child profile includes age, city, interests, story, and support needs so families can understand compatibility.';
  }

  if (text.includes('fee') || text.includes('cost') || text.includes('price')) {
    return 'The platform provides guidance and support information, but adoption procedures and costs may vary by center and government guidelines.';
  }

  if (text.includes('hello') || text.includes('hi')) {
    return 'Hello! I can answer questions about adoption, eligibility, and nearby support centers.';
  }

  if (text.includes('help')) {
    return 'I can help with adoption steps, child profiles, nearest centers, and basic support information.';
  }

  return 'I can help with adoption questions, child information, and nearest adoption center details. Try asking about adoption steps, costs, or child profiles.';
}

function setupChatbot() {
  const chatWidget = document.getElementById('chatWidget');
  const chatToggle = document.getElementById('chatToggle');
  const chatClose = document.getElementById('chatClose');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');

  const addMessage = (text, sender) => {
    const bubble = document.createElement('div');
    bubble.className = `message ${sender}`;
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  chatToggle.addEventListener('click', () => {
    chatWidget.classList.toggle('hidden');
  });

  chatClose.addEventListener('click', () => {
    chatWidget.classList.add('hidden');
  });

  chatForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage(message, 'user');
    chatInput.value = '';

    try {
      const response = await apiRequest('/api/ai/chat', {
        method: 'POST',
        body: JSON.stringify({ query: message })
      });
      addMessage(response.response, 'bot');
    } catch (error) {
      addMessage(getBotReply(message), 'bot');
    }
  });
}

function setupAdoptionRequest() {
  adoptionRequestForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('requestName').value.trim();
    const contact = document.getElementById('requestContact').value.trim();
    const childId = requestChildSelect.value;
    const reason = document.getElementById('requestReason').value.trim();
    const selectedDocuments = getCollectedDocumentIds();

    if (!name || !contact || !childId || !reason) {
      requestResult.textContent = 'Please fill every field to submit your adoption request.';
      return;
    }

    documentComplianceState.applicantName = name;
    documentComplianceState.submittedDocs = selectedDocuments;
    renderDocumentCompliance();

    const selectedChild = children.find((child) => child.id === Number(childId));

    try {
      const response = await apiRequest('/api/applications/', {
        method: 'POST',
        requiresAuth: true,
        body: JSON.stringify({
          applicant_id: currentUserId || 1,
          application_number: `APP-${Date.now()}`,
          status: 'draft',
          priority: 'normal',
          notes: `Applicant: ${name}\nContact: ${contact}\nReason: ${reason}\nChild: ${selectedChild?.name || 'selected child'}\nDocuments collected: ${selectedDocuments.length}/${requiredDocuments.length}`
        })
      });

      requestResult.textContent = `Thank you, ${name}. Your request for ${selectedChild?.name || 'this child'} has been submitted successfully. Documents collected: ${selectedDocuments.length}/${requiredDocuments.length}. Reference: ${response.application_number || 'APP'}.`;
      adoptionRequestForm.reset();
      renderRequiredDocumentList();
    } catch (error) {
      requestResult.textContent = 'The request could not be submitted right now. Please try again.';
      console.error(error);
    }
  });
}

function setupPaperworkSummary() {
  const button = document.getElementById('generatePaperworkBtn');
  if (!button) return;

  button.addEventListener('click', () => {
    const name = document.getElementById('requestName').value.trim() || 'Applicant';
    const childName = requestChildSelect.options[requestChildSelect.selectedIndex]?.text || 'Selected child';
    const documents = getCollectedDocumentIds();
    const missing = requiredDocuments.filter((documentItem) => !documents.includes(documentItem.id)).map((documentItem) => documentItem.label);

    const summary = [
      'SMARTCHILD ADOPTION PAPERWORK SUMMARY',
      `Applicant: ${name}`,
      `Selected Child: ${childName}`,
      `Documents Collected: ${documents.length}/${requiredDocuments.length}`,
      '',
      'Collected Documents:',
      ...(documents.length ? requiredDocuments.filter((documentItem) => documents.includes(documentItem.id)).map((doc) => `- ${doc.label}`) : ['- None']),
      '',
      'Missing Documents:',
      ...(missing.length ? missing.map((doc) => `- ${doc}`) : ['- None'])
    ].join('\n');

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'smartchild-adoption-paperwork.txt';
    anchor.click();
    URL.revokeObjectURL(url);

    requestResult.textContent = 'Paperwork summary generated successfully.';
  });
}

document.getElementById('logoutBtn')?.addEventListener('click', logoutUser);

setupLoginHandlers();
toggleRoleButtons();
setupAdminForm();
setupChatbot();
setupAdoptionRequest();
setupPaperworkSummary();
renderUserProfile();
renderRequiredDocumentList();
renderDocumentCompliance();
renderAdoptionChart();
renderAdoptionRecords();
