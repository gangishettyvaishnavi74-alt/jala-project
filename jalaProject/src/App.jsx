import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { 
  Eye, 
  EyeOff, 
  CheckCircle, 
  Home as HomeIcon, 
  Users, 
  Layers, 
  Settings as SettingsIcon, 
  ChevronDown, 
  ChevronUp, 
  LogOut,
  Search as SearchIcon,
  PlusCircle,
  Edit,
  Trash2
} from 'lucide-react';

export default function App() {
  // Navigation States: 'login', 'forgot', 'admin', 'home_dashboard', 'employee_create', 'employee_search', or any of the 'more_*' pages
  const [currentPage, setCurrentPage] = useState('login');
  const [editingId, setEditingId] = useState(null);
  // Sidebar dropdown toggles
  const [isEmployeeDropdownOpen, setIsEmployeeDropdownOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(true);
  const [isSettingsDropdownOpen, setIsSettingsDropdownOpen] = useState(false);

  // Global Tracking states for hover & dynamic interactive selections
  const [hoveredNavItem, setHoveredNavItem] = useState(null);
  const [hoveredBtnId, setHoveredBtnId] = useState(null);
  const [selectedBtnId, setSelectedBtnId] = useState(null);

  // Login Framework States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  // Recovery State Matrix
  const [forgotEmail, setForgotEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  // Live Datastore State 
 const [employees, setEmployees] = useState([]);

useEffect(() => {
  axios.get('http://localhost:5000/api/employees')
    .then(response => setEmployees(response.data))
    .catch(error => console.error("Error fetching data:", error));
}, []);

  // Search Engine Filters
  const [searchName, setSearchName] = useState('');
  const [searchMobile, setSearchMobile] = useState('');
  // Table pagination state
  const [tablePage, setTablePage] = useState(1);
  const pageSize = 10; // show 10 persons per page

  // Creation State Controls
  const [formFirst, setFormFirst] = useState('');
  const [formLast, setFormLast] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMobile, setFormMobile] = useState('');
  const [formDOB, setFormDOB] = useState('');
  const [formGender, setFormGender] = useState('Male');
  const [formAddress, setFormAddress] = useState('');
  const [formCountry, setFormCountry] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formOtherCity, setFormOtherCity] = useState(false);
  const [customOtherCityText, setCustomOtherCityText] = useState('');
  const [formSkills, setFormSkills] = useState({
    AWS: false, DevOps: false, FullStack: false, Middleware: false, QAAutomation: false, WebServices: false
  });

  // Comprehensive Country Matrix
  const countryData = {
    "India": ["Hyderabad", "Bangalore", "Bareilly", "Mumbai", "Delhi"],
    "Nepal": ["Nepalgunj", "Kathmandu", "Pokhara", "Lalitpur"],
    "USA": ["New York", "Los Angeles", "San Francisco", "Chicago"],
    "UK": ["London", "Manchester", "Birmingham", "Edinburgh"],
    "Canada": ["Toronto", "Vancouver", "Montreal", "Ottawa"],
    "Australia": ["Sydney", "Melbourne", "Brisbane", "Perth"],
    "Germany": ["Berlin", "Munich", "Frankfurt", "Hamburg"],
    "Japan": ["Tokyo", "Osaka", "Kyoto", "Yokohama"],
    "France": ["Paris", "Lyon", "Marseille", "Toulouse"],
    "Brazil": ["Sao Paulo", "Rio de Janeiro", "Brasilia", "Salvador"]
  };

  // --- COMPONENT LEVEL DYNAMIC STATES FOR "MORE" OPTIONS ---
  // Multiple Tabs
  const [moreTabsActive, setMoreTabsActive] = useState('about');
  // Menu Subsystem
  const [moreMenuActiveTab, setMoreMenuActiveTab] = useState('single');
  const [menuSelectedText, setMenuSelectedText] = useState('');
  const [nestedTestingOption, setNestedTestingOption] = useState('');
  // Autocomplete Subsystem
  const [singleAutoQuery, setSingleAutoQuery] = useState('');
  const [isSingleDropdownVisible, setIsSingleDropdownVisible] = useState(false);
  const [multiAutoQuery, setMultiAutoQuery] = useState('');
  const [isMultiDropdownVisible, setIsMultiDropdownVisible] = useState(false);
  const [multiSelectedLanguages, setMultiSelectedLanguages] = useState([]);
  const languagesList = ["JavaScript", "Python", "Java", "C++", "C#", "Ruby", "Go", "Rust", "Swift", "TypeScript", "PHP", "Kotlin"];
  // Collapsible Content Subsystem
  const [moreCollapseActiveTab, setMoreCollapseActiveTab] = useState('single');
  const [singleCollapseState, setSingleCollapseState] = useState({ c1: false, c2: false, c3: false });
  const [multiCollapseState, setMultiCollapseState] = useState({ c1: false, c2: false, c3: false });
  // Images Uploading/Downloading Frame State
  const [uploadedImageSrc, setUploadedImageSrc] = useState(null);
  const [imageFileName, setImageFileName] = useState('');
  const [imageList, setImageList] = useState([]);
  const fileInputRef = useRef(null);
  const [tempFile, setTempFile] = useState(null);
  // Slider State
  const [sliderLevel, setSliderLevel] = useState(50);
  // Tooltips State
  const [showTooltipBubble, setShowTooltipBubble] = useState(false);
  // Popups State
  const [showWindowPopup, setShowWindowPopup] = useState(false);
  // Links State
  const [moreLinksActiveTab, setMoreLinksActiveTab] = useState('working');
  // CSS Properties State
  const [moreCssActiveTab, setMoreCssActiveTab] = useState('links');

  // Interactive Styling Builders
  const getInteractiveBtnStyle = (id, baseStyles = {}) => {
    const isHovered = hoveredBtnId === id;
    const isSelected = selectedBtnId === id;
    return {
      padding: '10px 18px',
      fontSize: '0.875rem',
      fontWeight: '600',
      borderRadius: '6px',
      cursor: 'pointer',
      border: '1px solid transparent',
      transition: 'all 0.2s ease',
      transform: isHovered ? 'translateY(-1px)' : 'none',
      boxShadow: isSelected ? 'inset 0 2px 4px rgba(0,0,0,0.15), 0 0 0 2px #93c5fd' : (isHovered ? '0 4px 6px -1px rgba(0,0,0,0.1)' : 'none'),
      opacity: isHovered ? 0.95 : 1,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...baseStyles
    };
  };

  // Handling Systems
  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'training@jalaacademy.com' && password === 'jobprogram') {
      setCurrentPage('home_dashboard');
    } else {
      alert('Invalid Credentials! Please use the login credentials displayed in the header workspace card.');
    }
  };

  const handleCreateEmployee = (e) => {
    e.preventDefault();
    if (!formFirst || !formLast || !formEmail || !formMobile) {
      alert('Please fill out all mandatory identity metrics (*).');
      return;
    }

    const assignedCity = formOtherCity ? (customOtherCityText || 'Other City Location') : (formCity || 'N/A');

    const newEmp = {
      firstName: formFirst,
      lastName: formLast,
      mobileNo: formMobile,
      email: formEmail,
      gender: formGender,
      birthDate: formDOB || 'N/A',
      country: formCountry || 'N/A',
      city: assignedCity
    };

    if (editingId) {
      axios.put(`http://localhost:5000/api/employees/${editingId}`, newEmp)
        .then(response => {
          setEmployees(prev => prev.map(emp => emp._id === editingId ? response.data : emp));
          alert('Employee Updated Successfully!');
          setEditingId(null);
        })
        .catch(error => {
          console.error(error);
          alert('Failed to update employee.');
        });
    } else {
      axios.post('http://localhost:5000/api/employees', newEmp)
        .then(response => {
          setEmployees(prev => [response.data, ...prev]);
          alert('Employee Registered Successfully!');
        })
        .catch(error => {
          console.error(error);
          alert('Failed to save employee.');
        });
    }

    // Form Parameter Resets
    setFormFirst(''); setFormLast(''); setFormEmail(''); setFormMobile('');
    setFormDOB(''); setFormGender('Male'); setFormAddress('');
    setFormCountry(''); setFormCity(''); setFormOtherCity(false); setCustomOtherCityText('');
    setFormSkills({ AWS: false, DevOps: false, FullStack: false, Middleware: false, QAAutomation: false, WebServices: false });

    setCurrentPage('employee_search');
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to completely erase this record configuration?')) {
      axios.delete(`http://localhost:5000/api/employees/${id}`)
        .then(() => setEmployees(prev => prev.filter(emp => emp._id !== id)))
        .catch(error => {
          console.error(error);
          alert('Failed to delete employee.');
        });
    }
  };

  const handleEditEmployee = (emp) => {
    setEditingId(emp._id);
    setFormFirst(emp.firstName || '');
    setFormLast(emp.lastName || '');
    setFormEmail(emp.email || '');
    setFormMobile(emp.mobileNo || '');
    setFormDOB(emp.birthDate && emp.birthDate !== 'N/A' ? emp.birthDate : '');
    setFormGender(emp.gender || 'Male');
    setFormAddress('');
    setFormCountry(emp.country || '');
    if (emp.country && countryData[emp.country] && countryData[emp.country].includes(emp.city)) {
      setFormCity(emp.city);
      setFormOtherCity(false);
      setCustomOtherCityText('');
    } else if (emp.city) {
      setFormCity('');
      setFormOtherCity(true);
      setCustomOtherCityText(emp.city);
    } else {
      setFormCity('');
      setFormOtherCity(false);
      setCustomOtherCityText('');
    }
    setCurrentPage('employee_create');
  };

  const filteredEmployees = employees.filter(emp => {
    const matchesName = (emp.firstName + ' ' + emp.lastName).toLowerCase().includes(searchName.toLowerCase());
    const matchesMobile = emp.mobileNo.includes(searchMobile);
    return matchesName && matchesMobile;
  });

  // Pagination derived values
  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));
  const pagedEmployees = filteredEmployees.slice((tablePage - 1) * pageSize, tablePage * pageSize);
  const goFirst = () => setTablePage(1);
  const goPrev = () => setTablePage(p => Math.max(1, p - 1));
  const goNext = () => setTablePage(p => Math.min(totalPages, p + 1));
  const goLast = () => setTablePage(totalPages);

  const colors = {
    sidebarBg: '#1e293b',
    sidebarHover: '#334155',
    sidebarActive: '#2563eb',
    bgCanvas: '#f8fafc',
    textMain: '#0f172a',
    borderEl: '#e2e8f0',
    accentGreen: '#10b981',
    accentRed: '#ef4444'
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTempFile(file);
      if(!imageFileName) {
        setImageFileName(file.name);
      }
    }
  };

  const triggerUploadExecution = () => {
    if(!tempFile || !imageFileName.trim()) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const generatedDataUrl = reader.result;
      setUploadedImageSrc(generatedDataUrl);
      setImageList([...imageList, { name: imageFileName, src: generatedDataUrl }]);
      // Clean temporary slots
      setTempFile(null);
      setImageFileName('');
      if(fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsDataURL(tempFile);
  };

  // --- SIDEBAR ARCHITECTURE RENDERER ---
  const renderSidebar = () => {
    const navItemStyle = (id, activeCondition) => ({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 14px',
      color: '#cbd5e1',
      cursor: 'pointer',
      fontSize: '0.9rem',
      backgroundColor: activeCondition ? colors.sidebarActive : (hoveredNavItem === id ? colors.sidebarHover : 'transparent'),
      transition: 'all 0.15s ease',
      borderRadius: '6px',
      margin: '2px 10px'
    });

    const subItemStyle = (id, activeCondition) => ({
      padding: '8px 14px 8px 36px',
      color: activeCondition ? '#fff' : '#94a3b8',
      cursor: 'pointer',
      fontSize: '0.85rem',
      backgroundColor: activeCondition ? colors.sidebarActive : (hoveredNavItem === id ? colors.sidebarHover : 'transparent'),
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      borderRadius: '4px',
      margin: '1px 12px',
      transition: 'all 0.15s ease'
    });

    return (
      <div style={{ width: '250px', backgroundColor: colors.sidebarBg, height: '100vh', color: '#fff', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '16px 14px', borderBottom: '1px solid #334155', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: colors.sidebarActive, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1rem' }}>M</div>
          <div>
            <div style={{ fontWeight: '700', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Magnus</div>
            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Super Admin Framework</div>
          </div>
        </div>

        {/* Dynamic Sidebar Options Frame */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
          
          <div 
            style={navItemStyle('home', currentPage === 'home_dashboard')}
            onMouseEnter={() => setHoveredNavItem('home')}
            onMouseLeave={() => setHoveredNavItem(null)}
            onClick={() => setCurrentPage('home_dashboard')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <HomeIcon size={16} />
              <span>Home</span>
            </div>
          </div>

          {/* EMPLOYEE SECTION */}
          <div>
            <div 
              style={navItemStyle('emp_parent', currentPage === 'employee_create' || currentPage === 'employee_search')}
              onMouseEnter={() => setHoveredNavItem('emp_parent')}
              onMouseLeave={() => setHoveredNavItem(null)}
              onClick={() => setIsEmployeeDropdownOpen(!isEmployeeDropdownOpen)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Users size={16} />
                <span>Employee</span>
              </div>
              {isEmployeeDropdownOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
            
            {isEmployeeDropdownOpen && (
              <div style={{ padding: '1px 0' }}>
                <div 
                  style={subItemStyle('sub_create', currentPage === 'employee_create')}
                  onMouseEnter={() => setHoveredNavItem('sub_create')}
                  onMouseLeave={() => setHoveredNavItem(null)}
                  onClick={() => setCurrentPage('employee_create')}
                >
                  <PlusCircle size={12} /> Create
                </div>
                <div 
                  style={subItemStyle('sub_search', currentPage === 'employee_search')}
                  onMouseEnter={() => setHoveredNavItem('sub_search')}
                  onMouseLeave={() => setHoveredNavItem(null)}
                  onClick={() => setCurrentPage('employee_search')}
                >
                  <SearchIcon size={12} /> Search
                </div>
              </div>
            )}
          </div>

          {/* MORE OPTIONS SUBSYSTEM */}
          <div>
            <div 
              style={navItemStyle('more_parent', currentPage.startsWith('more_'))}
              onMouseEnter={() => setHoveredNavItem('more_parent')}
              onMouseLeave={() => setHoveredNavItem(null)}
              onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Layers size={16} />
                <span>More</span>
              </div>
              {isMoreDropdownOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
            {isMoreDropdownOpen && (
              <div style={{ padding: '1px 0' }}>
                {[
                  { id: 'more_tabs', label: 'Multiple Tabs' },
                  { id: 'more_menu', label: 'Menu' },
                  { id: 'more_auto', label: 'Autocomplete' },
                  { id: 'more_collapse', label: 'Collapsible Content' },
                  { id: 'more_images', label: 'Images' },
                  { id: 'more_slider', label: 'Slider' },
                  { id: 'more_tooltips', label: 'Tooltips' },
                  { id: 'more_popups', label: 'Popups' },
                  { id: 'more_links', label: 'Links' },
                  { id: 'more_css', label: 'CSS Properties' },
                  { id: 'more_iframes', label: 'iFrames' }
                ].map((item) => (
                  <div
                    key={item.id}
                    style={subItemStyle(item.id, currentPage === item.id)}
                    onMouseEnter={() => setHoveredNavItem(item.id)}
                    onMouseLeave={() => setHoveredNavItem(null)}
                    onClick={() => setCurrentPage(item.id)}
                  >
                    ▪ {item.label}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SETTINGS SECTION */}
          <div>
            <div 
              style={navItemStyle('set_parent', false)}
              onMouseEnter={() => setHoveredNavItem('set_parent')}
              onMouseLeave={() => setHoveredNavItem(null)}
              onClick={() => setIsSettingsDropdownOpen(!isSettingsDropdownOpen)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <SettingsIcon size={16} />
                <span>Settings</span>
              </div>
              {isSettingsDropdownOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </div>
          </div>

        </div>
      </div>
    );
  };

  // --- TOPBAR RENDERER ---
  const renderTopbar = (titleDescriptor) => (
    <div style={{ backgroundColor: '#fff', height: '56px', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: `1px solid ${colors.borderEl}`, flexShrink: 0 }}>
      <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', color: colors.textMain }}>{titleDescriptor}</h2>
      <button 
        style={getInteractiveBtnStyle('logout_action_btn', { backgroundColor: 'transparent', border: `1px solid ${colors.borderEl}`, padding: '6px 12px', color: '#64748b' })}
        onMouseEnter={() => setHoveredBtnId('logout_action_btn')}
        onMouseLeave={() => setHoveredBtnId(null)}
        onMouseDown={() => setSelectedBtnId('logout_action_btn')}
        onMouseUp={() => setSelectedBtnId(null)}
        onClick={() => { setCurrentPage('login'); setEmail(''); setPassword(''); }}
      >
        <LogOut size={14} style={{ marginRight: '6px' }} /> Logout
      </button>
    </div>
  );

  // --- LOGIN MATRIX & AUTHORIZATION RENDERS ---
  if (['login', 'forgot', 'admin'].includes(currentPage)) {
    return (
      <div style={{ minHeight: '100vh', width: '100vw', fontFamily: 'Segoe UI, system-ui, sans-serif', backgroundColor: '#f1f5f9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyIntersection: 'center', padding: '40px 20px', boxSizing: 'border-box', overflowY: 'auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '2rem', color: '#1e3a8a', margin: '0 0 6px 0', fontWeight: '800' }}>JALA ACADEMY</h1>
          <div style={{ backgroundColor: '#fff', borderLeft: `4px solid ${colors.sidebarActive}`, padding: '10px 16px', borderRadius: '6px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', textAlign: 'left' }}>
            <div style={{ fontSize: '0.85rem', color: '#334155' }}><strong>Email :</strong> <span style={{ fontFamily: 'monospace' }}>training@jalaacademy.com</span></div>
            <div style={{ fontSize: '0.85rem', color: '#334155', marginTop: '2px' }}><strong>Password :</strong> <span style={{ fontFamily: 'monospace' }}>jobprogram</span></div>
          </div>
        </header>

        {currentPage === 'login' && (
          <div style={{ backgroundColor: '#fff', width: '100%', maxWidth: '380px', padding: '28px', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h2 style={{ fontSize: '1.35rem', color: colors.textMain, textAlign: 'center', margin: '0 0 16px 0', fontWeight: '700' }}>Sign In</h2>
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: '14px' }}>
                <input type="email" placeholder="Enter User Name / Email" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: `1px solid ${colors.borderEl}`, boxSizing: 'border-box', outline: 'none' }} value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div style={{ marginBottom: '14px', position: 'relative' }}>
                <input type={showPassword ? "text" : "password"} placeholder="Enter Password" required style={{ width: '100%', padding: '10px 36px 10px 10px', borderRadius: '6px', border: `1px solid ${colors.borderEl}`, boxSizing: 'border-box', outline: 'none' }} value={password} onChange={(e) => setPassword(e.target.value)} />
                <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#94a3b8' }} onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <label style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem', color: '#475569', cursor: 'pointer' }}>
                  <input type="checkbox" style={{ marginRight: '6px' }} checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember Me
                </label>
                <button type="submit" 
                  style={getInteractiveBtnStyle('signin_submit_btn', { backgroundColor: colors.sidebarActive, color: '#fff' })}
                  onMouseEnter={() => setHoveredBtnId('signin_submit_btn')}
                  onMouseLeave={() => setHoveredBtnId(null)}
                  onMouseDown={() => setSelectedBtnId('signin_submit_btn')}
                  onMouseUp={() => setSelectedBtnId(null)}
                >Sign In</button>
              </div>
            </form>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '14px', borderTop: `1px solid ${colors.borderEl}`, paddingTop: '10px' }}>
              <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }} onClick={() => setCurrentPage('forgot')}>Forgot Password</button>
              <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }} onClick={() => setCurrentPage('admin')}>Admin Login</button>
            </div>
          </div>
        )}

        {currentPage === 'admin' && (
          <div style={{ backgroundColor: '#fff', width: '100%', maxWidth: '380px', padding: '28px', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}>
            <h2 style={{ fontSize: '1.35rem', color: colors.textMain, textAlign: 'center', margin: '0 0 16px 0', fontWeight: '700' }}>Admin Sign In</h2>
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: '14px' }}><input type="email" placeholder="Admin Identifier ID" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: `1px solid ${colors.borderEl}`, boxSizing: 'border-box' }} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
              <div style={{ marginBottom: '16px' }}><input type="password" placeholder="Admin Password" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: `1px solid ${colors.borderEl}`, boxSizing: 'border-box' }} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
              <button type="submit" style={getInteractiveBtnStyle('admin_v_btn', { width: '100%', backgroundColor: colors.textMain, color: '#fff', marginBottom: '8px' })} onMouseEnter={() => setHoveredBtnId('admin_v_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('admin_v_btn')} onMouseUp={() => setSelectedBtnId(null)}>Verify Admin Credentials</button>
              <button type="button" style={getInteractiveBtnStyle('admin_b_btn', { width: '100%', backgroundColor: '#cbd5e1', color: colors.textMain })} onMouseEnter={() => setHoveredBtnId('admin_b_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('admin_b_btn')} onMouseUp={() => setSelectedBtnId(null)} onClick={() => setCurrentPage('login')}>Back to Main Login</button>
            </form>
          </div>
        )}

        {currentPage === 'forgot' && (
          <div style={{ backgroundColor: '#fff', width: '100%', maxWidth: '380px', padding: '28px', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 14px 0', color: colors.textMain, fontSize: '1.2rem' }}>Reset Password</h3>
            {!emailSent ? (
              <form onSubmit={(e) => { e.preventDefault(); if(forgotEmail) setEmailSent(true); }}>
                <input type="email" placeholder="Enter your registered email" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: `1px solid ${colors.borderEl}`, marginBottom: '14px', boxSizing: 'border-box' }} value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} />
                <button type="submit" style={getInteractiveBtnStyle('get_p_btn', { width: '100%', backgroundColor: colors.sidebarActive, color: '#fff', marginBottom: '8px' })} onMouseEnter={() => setHoveredBtnId('get_p_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('get_p_btn')} onMouseUp={() => setSelectedBtnId(null)}>Get Password</button>
                <button type="button" style={getInteractiveBtnStyle('get_b_btn', { width: '100%', backgroundColor: '#cbd5e1', color: colors.textMain })} onMouseEnter={() => setHoveredBtnId('get_b_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('get_b_btn')} onMouseUp={() => setSelectedBtnId(null)} onClick={() => setCurrentPage('login')}>Back</button>
              </form>
            ) : (
              <div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: colors.accentGreen, margin: '14px 0' }}>
                  <CheckCircle size={36} />
                  <span style={{ fontWeight: '700', fontSize: '1rem' }}>Email Sent Successfully!</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '16px' }}>Recovery link dispatched token metrics to: <strong>{forgotEmail}</strong></p>
                <button type="button" style={getInteractiveBtnStyle('rec_back_btn', { width: '100%', backgroundColor: '#718096', color: '#fff' })} onMouseEnter={() => setHoveredBtnId('rec_back_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('rec_back_btn')} onMouseUp={() => setSelectedBtnId(null)} onClick={() => setCurrentPage('login')}>Back to Login</button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Helper inside workspace to identify selected navigation titles
  const getDynamicTitle = () => {
    if(currentPage === 'home_dashboard') return 'Home Dashboard';
    if(currentPage === 'employee_create') return 'Create New Employee Profile';
    if(currentPage === 'employee_search') return 'Search Employee Records';
    return currentPage.replace('more_', '').toUpperCase() + ' Interface workspace module';
  };

   return (
    <div style={{ display: 'flex', backgroundColor: colors.bgCanvas, height: '100vh', width: '100vw', fontFamily: 'Segoe UI, system-ui, sans-serif', overflow: 'hidden' }}>
      
      {/* Sidebar navigation container stays absolute */}
      {renderSidebar()}
      
      {/* Content node workspace matrix */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
        
        {renderTopbar(getDynamicTitle())}

        {/* Dynamic Frame Inner Frame Body handling independent scrollbar metrics */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px', boxSizing: 'border-box' }}>
          
          {/* HOME PANEL */}
          {currentPage === 'home_dashboard' && (
            <div style={{ maxWidth: '850px', margin: '0 auto', width: '100%' }}>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', padding: '28px', textAlign: 'center', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', border: `1px solid ${colors.borderEl}` }}>
                <h1 style={{ color: '#1e3a8a', fontSize: '2rem', margin: '0 0 8px 0', fontWeight: '800' }}>Welcome to JALA Academy Portal</h1>
                <p style={{ color: '#475569', fontSize: '1rem', margin: '0 0 20px 0' }}>The ultimate project-driven learning framework ecosystem layout.</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', textAlign: 'left' }}>
                  <div style={{ padding: '16px', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, backgroundColor: '#f8fafc' }}>
                    <h3 style={{ margin: '0 0 6px 0', color: '#1e40af', fontSize: '1rem' }}>Automation Testing</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569', lineHeight: '1.4' }}>Learn production core frameworks with real testing parameters, handling edge-cases smoothly inside 7 days.</p>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, backgroundColor: '#f8fafc' }}>
                    <h3 style={{ margin: '0 0 6px 0', color: '#1e40af', fontSize: '1rem' }}>Full Stack Scope</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#475569', lineHeight: '1.4' }}>Develop enterprise dashboard architectures complete with dynamic state components and clean workflows.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CREATE PROFILE FORM INTERFACE PANEL */}
          {currentPage === 'employee_create' && (
            <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
              <div style={{ padding: '12px 18px', borderBottom: `1px solid ${colors.borderEl}`, backgroundColor: '#f8fafc', fontWeight: '600', color: colors.textMain, fontSize: '0.95rem' }}>
                Employee Information
              </div>
              
              <form onSubmit={handleCreateEmployee} style={{ padding: '18px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>First Name *</label>
                    <input type="text" placeholder="First Name" required style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={formFirst} onChange={(e) => setFormFirst(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Last Name *</label>
                    <input type="text" placeholder="Last Name" required style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={formLast} onChange={(e) => setFormLast(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Email Address *</label>
                    <input type="email" placeholder="Email Id" required style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={formEmail} onChange={(e) => setFormEmail(e.target.value)} />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Mobile Number *</label>
                    <input type="tel" placeholder="Mobile No" required style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={formMobile} onChange={(e) => setFormMobile(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Date Of Birth</label>
                    <input type="date" style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', color: '#475569', fontSize: '0.85rem' }} value={formDOB} onChange={(e) => setFormDOB(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Gender Context</label>
                    <div style={{ display: 'flex', gap: '16px', paddingTop: '4px' }}>
                      <label style={{ fontSize: '0.85rem', color: colors.textMain, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <input type="radio" name="gender" value="Male" checked={formGender === 'Male'} onChange={() => setFormGender('Male')} /> Male
                      </label>
                      <label style={{ fontSize: '0.85rem', color: colors.textMain, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <input type="radio" name="gender" value="Female" checked={formGender === 'Female'} onChange={() => setFormGender('Female')} /> Female
                      </label>
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Address</label>
                  <textarea rows="2" placeholder="Enter Residential Address" style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={formAddress} onChange={(e) => setFormAddress(e.target.value)}></textarea>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginBottom: '20px', alignItems: 'center' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Country</label>
                    <select style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', backgroundColor: '#fff', fontSize: '0.85rem' }} value={formCountry} onChange={(e) => { setFormCountry(e.target.value); setFormCity(''); }}>
                      <option value="">Select Country</option>
                      {Object.keys(countryData).map((cname) => (
                        <option key={cname} value={cname}>{cname}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>City</label>
                    <select style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', backgroundColor: '#fff', fontSize: '0.85rem' }} disabled={formOtherCity || !formCountry} value={formCity} onChange={(e) => setFormCity(e.target.value)}>
                      <option value="">Select City</option>
                      {formCountry && countryData[formCountry]?.map((cityName) => (
                        <option key={cityName} value={cityName}>{cityName}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.85rem', color: '#475569', marginBottom: '4px' }}>
                      <input type="checkbox" checked={formOtherCity} onChange={(e) => setFormOtherCity(e.target.checked)} />
                      <span>Other City Location</span>
                    </label>
                    {formOtherCity && (
                      <input type="text" placeholder="Entercity name" style={{ width: '100%', padding: '6px 10px', border: `1px solid ${colors.borderEl}`, borderRadius: '4px', fontSize: '0.8rem' }} value={customOtherCityText} onChange={(e) => setCustomOtherCityText(e.target.value)} />
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: '20px', borderTop: `1px solid ${colors.borderEl}`, paddingTop: '14px' }}>
                  <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '700', color: '#334155', marginBottom: '10px' }}>Skills</label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '10px' }}>
                    {Object.keys(formSkills).map((skillKey) => (
                      <label key={skillKey} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#475569', cursor: 'pointer' }}>
                        <input type="checkbox" checked={formSkills[skillKey]} onChange={(e) => setFormSkills({ ...formSkills, [skillKey]: e.target.checked })} />
                        {skillKey === 'FullStack' ? 'Full Stack Developer' : skillKey === 'QAAutomation' ? 'QA Automation' : skillKey}
                      </label>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', borderTop: `1px solid ${colors.borderEl}`, paddingTop: '14px' }}>
                  <button type="submit" 
                    style={getInteractiveBtnStyle('save_profile_btn', { backgroundColor: colors.accentGreen, color: '#fff' })}
                    onMouseEnter={() => setHoveredBtnId('save_profile_btn')}
                    onMouseLeave={() => setHoveredBtnId(null)}
                    onMouseDown={() => setSelectedBtnId('save_profile_btn')}
                    onMouseUp={() => setSelectedBtnId(null)}
                  >Save</button>
                  <button type="button" 
                    style={getInteractiveBtnStyle('cancel_profile_btn', { backgroundColor: '#64748b', color: '#fff' })}
                    onMouseEnter={() => setHoveredBtnId('cancel_profile_btn')}
                    onMouseLeave={() => setHoveredBtnId(null)}
                    onMouseDown={() => setSelectedBtnId('cancel_profile_btn')}
                    onMouseUp={() => setSelectedBtnId(null)}
                    onClick={() => setCurrentPage('employee_search')}
                  >Cancel</button>
                </div>
              </form>
            </div>
          )}

          {/* SEARCH RECORDS TABULAR PANEL */}
          {currentPage === 'employee_search' && (
            <div style={{ maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
              
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '16px', marginBottom: '16px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', gap: '14px', alignItems: 'end' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Employee Name</label>
                    <input type="text" placeholder="Search by Name..." style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={searchName} onChange={(e) => setSearchName(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', color: '#475569', marginBottom: '4px' }}>Mobile Number</label>
                    <input type="text" placeholder="Search by Phonenumber..." style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} value={searchMobile} onChange={(e) => setSearchMobile(e.target.value)} />
                  </div>
                  <button style={getInteractiveBtnStyle('search_filt_btn', { backgroundColor: '#64748b', color: '#fff', padding: '9px' })} onMouseEnter={() => setHoveredBtnId('search_filt_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('search_filt_btn')} onMouseUp={() => setSelectedBtnId(null)} onClick={() => { setTablePage(1); }}>Search</button>
                </div>
              </div>

              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
                <div style={{ padding: '12px 18px', borderBottom: `1px solid ${colors.borderEl}`, backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button style={getInteractiveBtnStyle('add_emp_search_btn', { backgroundColor: colors.sidebarActive, color: '#fff', padding: '6px 12px', fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId('add_emp_search_btn')} onMouseLeave={() => setHoveredBtnId(null)} onMouseDown={() => setSelectedBtnId('add_emp_search_btn')} onMouseUp={() => setSelectedBtnId(null)} onClick={() => setCurrentPage('employee_create')}>
                    <PlusCircle size={12} style={{ marginRight: '4px' }} /> Add Employee
                  </button>
                </div>

                <div style={{ width: '100%' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem', tableLayout: 'fixed' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f1f5f9', borderBottom: `2px solid ${colors.borderEl}`, color: '#475569' }}>
                        <th style={{ padding: '10px', fontWeight: '600', width: '11%' }}>First Name</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '11%' }}>Last Name</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '12%' }}>Mobile No</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '22%' }}>Email Id</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '8%' }}>Gender</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '10%' }}>Date Of Birth</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '9%' }}>Country</th>
                        <th style={{ padding: '10px', fontWeight: '600', width: '9%' }}>City</th>
                        <th style={{ padding: '10px', fontWeight: '600', textAlign: 'center', width: '9%' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEmployees.length > 0 ? (
                        pagedEmployees.map((emp) => (
                          <tr key={emp.id} style={{ borderBottom: `1px solid ${colors.borderEl}` }}>
                            <td style={{ padding: '10px', color: colors.textMain, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.firstName}</td>
                            <td style={{ padding: '10px', color: colors.textMain, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.lastName}</td>
                            <td style={{ padding: '10px', color: '#475569', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.mobileNo}</td>
                            <td style={{ padding: '10px', color: '#475569', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={emp.email}>{emp.email}</td>
                            <td style={{ padding: '10px', color: colors.textMain }}>{emp.gender}</td>
                            <td style={{ padding: '10px', color: '#64748b' }}>{emp.birthDate}</td>
                            <td style={{ padding: '10px', color: colors.textMain, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.country}</td>
                            <td style={{ padding: '10px', color: colors.textMain, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{emp.city}</td>
                            <td style={{ padding: '10px', textAlign: 'center' }}>
                              <div style={{ display: 'flex', gap: '2px', justifyContent: 'center' }}>
                                <button style={getInteractiveBtnStyle(`edit_${emp.id}`, { padding: '4px 6px', backgroundColor: '#eff6ff', color: '#1d4ed8', fontSize: '0.75rem', border: '1px solid #bfdbfe' })} onMouseEnter={() => setHoveredBtnId(`edit_${emp.id}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => handleEditEmployee(emp)}>
                                  <Edit size={10} />
                                </button>
                                <button style={getInteractiveBtnStyle(`del_${emp.id}`, { padding: '4px 6px', backgroundColor: '#fef2f2', color: '#b91c1c', fontSize: '0.75rem', border: '1px solid #fca5a5' })} onMouseEnter={() => setHoveredBtnId(`del_${emp.id}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => handleDeleteEmployee(emp.id)}>
                                  <Trash2 size={10} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="9" style={{ padding: '20px', textAlign: 'center', color: '#64748b', fontStyle: 'italic' }}>No profiles matched query.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 16px', borderTop: `1px solid ${colors.borderEl}`, backgroundColor: '#fff' }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <button style={getInteractiveBtnStyle('pg_first', { backgroundColor: '#f1f5f9', color: '#0f172a', padding: '6px 10px', fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId('pg_first')} onMouseLeave={() => setHoveredBtnId(null)} onClick={goFirst} disabled={tablePage === 1}>First</button>
                      <button style={getInteractiveBtnStyle('pg_prev', { backgroundColor: '#f1f5f9', color: '#0f172a', padding: '6px 10px', fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId('pg_prev')} onMouseLeave={() => setHoveredBtnId(null)} onClick={goPrev} disabled={tablePage === 1}>Previous</button>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', margin: '0 8px' }}>{tablePage} of {totalPages} Pages</span>
                      <button style={getInteractiveBtnStyle('pg_next', { backgroundColor: '#f1f5f9', color: '#0f172a', padding: '6px 10px', fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId('pg_next')} onMouseLeave={() => setHoveredBtnId(null)} onClick={goNext} disabled={tablePage === totalPages}>Next</button>
                      <button style={getInteractiveBtnStyle('pg_last', { backgroundColor: '#f1f5f9', color: '#0f172a', padding: '6px 10px', fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId('pg_last')} onMouseLeave={() => setHoveredBtnId(null)} onClick={goLast} disabled={tablePage === totalPages}>Last</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FEATURE 1: MULTIPLE TABS */}
          {currentPage === 'more_tabs' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Tabs</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', gap: '8px', borderBottom: `2px solid ${colors.borderEl}`, marginBottom: '14px' }}>
                  {['about', 'courses', 'guarantee'].map((tabId) => (
                    <button
                      key={tabId}
                      style={getInteractiveBtnStyle(`tab_${tabId}`, {
                        padding: '10px 16px',
                        backgroundColor: moreTabsActive === tabId ? colors.sidebarActive : 'transparent',
                        color: moreTabsActive === tabId ? '#fff' : '#475569',
                        borderRadius: '6px 6px 0 0',
                        marginBottom: '-2px'
                      })}
                      onMouseEnter={() => setHoveredBtnId(`tab_${tabId}`)}
                      onMouseLeave={() => setHoveredBtnId(null)}
                      onClick={() => setMoreTabsActive(tabId)}
                    >
                      {tabId === 'about' ? 'About JALA' : tabId === 'courses' ? 'Programs' : 'Job Guarantee'}
                    </button>
                  ))}
                </div>
                <div style={{ padding: '10px', fontSize: '0.9rem', color: '#334155', lineHeight: '1.5' }}>
                  {moreTabsActive === 'about' && <p>JALA Academy offers comprehensive real-time career guidance programs designed to train freshers and professionals into elite programmers inside compressed execution frames.</p>}
                  {moreTabsActive === 'courses' && <p>Explore extensive modules in Full Stack JavaScript engineering, Python Backend Ecosystems, DevOps Orchestration, and Production Core QA Automation Framework testing matrices.</p>}
                  {moreTabsActive === 'guarantee' && <p>Our program delivers full placement pipeline infrastructure support, enabling automated industry mock checks to secure competitive industrial software design roles smoothly.</p>}
                </div>
              </div>
            </div>
          )}

          {/* FEATURE 2: MENU */}
          {currentPage === 'more_menu' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Menu</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px' }}>
                <div style={{ display: 'flex', gap: '8px', borderBottom: `2px solid ${colors.borderEl}`, marginBottom: '16px' }}>
                  <button 
                    style={getInteractiveBtnStyle('menu_t1', { backgroundColor: moreMenuActiveTab === 'single' ? colors.sidebarActive : 'transparent', color: moreMenuActiveTab === 'single' ? '#fff' : '#475569' })}
                    onMouseEnter={() => setHoveredBtnId('menu_t1')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => { setMoreMenuActiveTab('single'); setMenuSelectedText(''); setNestedTestingOption(''); }}
                  >Single Menu</button>
                  <button 
                    style={getInteractiveBtnStyle('menu_t2', { backgroundColor: moreMenuActiveTab === 'multi' ? colors.sidebarActive : 'transparent', color: moreMenuActiveTab === 'multi' ? '#fff' : '#475569' })}
                    onMouseEnter={() => setHoveredBtnId('menu_t2')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => { setMoreMenuActiveTab('multi'); setMenuSelectedText(''); setNestedTestingOption(''); }}
                  >Multiple Tabs Menu</button>
                </div>

                {moreMenuActiveTab === 'single' ? (
                  <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '200px' }}>
                      {['Testing', 'Language', 'Database'].map((opt) => (
                        <div 
                          key={opt}
                          style={{ padding: '10px', backgroundColor: hoveredNavItem === `mopt_${opt}` ? '#f1f5f9' : '#f8fafc', border: `1px solid ${colors.borderEl}`, borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '500', transition: 'all 0.15s' }}
                          onMouseEnter={() => setHoveredNavItem(`mopt_${opt}`)}
                          onMouseLeave={() => setHoveredNavItem(null)}
                          onClick={() => setMenuSelectedText(opt)}
                        >
                          {opt}
                        </div>
                      ))}
                    </div>
                    {menuSelectedText && (
                      <div style={{ padding: '12px', backgroundColor: '#f0fdf4', color: '#166534', borderRadius: '6px', fontSize: '0.9rem', fontWeight: '600', border: '1px solid #bbf7d0' }}>
                        You have selected: {menuSelectedText}
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                      {['Testing', 'Language', 'Database'].map((opt) => (
                        <button 
                          key={opt}
                          style={getInteractiveBtnStyle(`mbt_${opt}`, { backgroundColor: menuSelectedText === opt ? '#475569' : '#f1f5f9', color: menuSelectedText === opt ? '#fff' : '#0f172a' })}
                          onMouseEnter={() => setHoveredBtnId(`mbt_${opt}`)} onMouseLeave={() => setHoveredBtnId(null)}
                          onClick={() => { setMenuSelectedText(opt); setNestedTestingOption(''); }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    
                    {menuSelectedText === 'Testing' && (
                      <div style={{ margin: '10px 0', padding: '12px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', backgroundColor: '#f8fafc' }}>
                         <div style={{ display: 'flex', gap: '8px' }}>
                          {['Selenium', 'Cypress', 'Appium'].map((topt) => (
                            <button key={topt} style={getInteractiveBtnStyle(`nested_${topt}`, { backgroundColor: '#fff', border: `1px solid ${colors.borderEl}`, color: '#334155', fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId(`nested_${topt}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setNestedTestingOption(topt)}>
                              {topt}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {menuSelectedText === 'Language' && (
                      <div style={{ margin: '10px 0', padding: '12px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', backgroundColor: '#f8fafc' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {['Java', 'Python', 'C#'].map((lopt) => (
                            <button key={lopt} style={getInteractiveBtnStyle(`nested_${lopt}`, { backgroundColor: '#fff', border: `1px solid ${colors.borderEl}`, fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId(`nested_${lopt}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setNestedTestingOption(lopt)}>{lopt}</button>
                          ))}
                        </div>
                      </div>
                    )}

                    {menuSelectedText === 'Database' && (
                      <div style={{ margin: '10px 0', padding: '12px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', backgroundColor: '#f8fafc' }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          {['MySQL', 'MongoDB', 'Oracle'].map((dopt) => (
                            <button key={dopt} style={getInteractiveBtnStyle(`nested_${dopt}`, { backgroundColor: '#fff', border: `1px solid ${colors.borderEl}`, fontSize: '0.8rem' })} onMouseEnter={() => setHoveredBtnId(`nested_${dopt}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setNestedTestingOption(dopt)}>{dopt}</button>
                          ))}
                        </div>
                      </div>
                    )}

                    {nestedTestingOption && (
                      <div style={{ marginTop: '12px', padding: '10px', backgroundColor: '#eff6ff', color: '#1e40af', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '600' }}>
                        You have selected : {menuSelectedText} ➜ {nestedTestingOption}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* FEATURE 3: AUTOCOMPLETE */}
          {currentPage === 'more_auto' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Autocomplete</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                
                {/* Single Selection Tab Container */}
                <div style={{ borderRight: `1px solid ${colors.borderEl}`, paddingRight: '20px' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: colors.sidebarActive }}>Single Value Search</h4>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="text" 
                      placeholder="Type programming language..." 
                      style={{ width: '100%', padding: '10px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px' }}
                      value={singleAutoQuery}
                      onChange={(e) => { setSingleAutoQuery(e.target.value); setIsSingleDropdownVisible(true); }}
                      onFocus={() => setIsSingleDropdownVisible(true)}
                    />
                    {isSingleDropdownVisible && (
                      <div style={{ position: 'absolute', width: '100%', top: '44px', left: 0, backgroundColor: '#fff', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', maxHeight: '160px', overflowY: 'auto', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.08)' }}>
                        {languagesList.filter(l => l.toLowerCase().includes(singleAutoQuery.toLowerCase())).map(lang => (
                          <div 
                            key={lang} 
                            style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: hoveredNavItem === `single_${lang}` ? '#f1f5f9' : '#fff' }}
                            onMouseEnter={() => setHoveredNavItem(`single_${lang}`)}
                            onMouseLeave={() => setHoveredNavItem(null)}
                            onClick={() => { setSingleAutoQuery(lang); setIsSingleDropdownVisible(false); }}
                          >
                            {lang}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  {singleAutoQuery && <p style={{ fontSize: '0.8rem', color: '#166534', marginTop: '8px' }}>Selected: <strong>{singleAutoQuery}</strong></p>}
                </div>

                {/* Multiple Selection Tab Container */}
                <div>
                  <h4 style={{ margin: '0 0 10px 0', color: colors.sidebarActive }}>Multiple Value Search</h4>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="text" 
                      placeholder="Search and add..." 
                      style={{ width: '100%', padding: '10px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px' }}
                      value={multiAutoQuery}
                      onChange={(e) => { setMultiAutoQuery(e.target.value); setIsMultiDropdownVisible(true); }}
                      onFocus={() => setIsMultiDropdownVisible(true)}
                    />
                    {isMultiDropdownVisible && (
                      <div style={{ position: 'absolute', width: '100%', top: '44px', left: 0, backgroundColor: '#fff', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', maxHeight: '160px', overflowY: 'auto', zIndex: 10, boxShadow: '0 4px 10px rgba(0,0,0,0.08)' }}>
                        {languagesList.filter(l => l.toLowerCase().includes(multiAutoQuery.toLowerCase()) && !multiSelectedLanguages.includes(l)).map(lang => (
                          <div 
                            key={lang} 
                            style={{ padding: '8px 12px', cursor: 'pointer', backgroundColor: hoveredNavItem === `multi_${lang}` ? '#f1f5f9' : '#fff' }}
                            onMouseEnter={() => setHoveredNavItem(`multi_${lang}`)}
                            onMouseLeave={() => setHoveredNavItem(null)}
                            onClick={() => {
                              setMultiSelectedLanguages([...multiSelectedLanguages, lang]);
                              setMultiAutoQuery('');
                              setIsMultiDropdownVisible(false);
                            }}
                          >
                            + {lang}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '12px' }}>
                    {multiSelectedLanguages.map(lang => (
                      <span key={lang} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '4px 8px', backgroundColor: '#e2e8f0', color: '#1e293b', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '600' }}>
                        {lang}
                        <b style={{ cursor: 'pointer', color: '#ef4444' }} onClick={() => setMultiSelectedLanguages(multiSelectedLanguages.filter(m => m !== lang))}>×</b>
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* FEATURE 4: COLLAPSIBLE CONTENT */}
          {currentPage === 'more_collapse' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Collapsible Content</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px' }}>
                <div style={{ display: 'flex', gap: '8px', borderBottom: `2px solid ${colors.borderEl}`, marginBottom: '14px' }}>
                  <button style={getInteractiveBtnStyle('col_b1', { backgroundColor: moreCollapseActiveTab === 'single' ? colors.sidebarActive : 'transparent', color: moreCollapseActiveTab === 'single' ? '#fff' : '#475569' })} onMouseEnter={() => setHoveredBtnId('col_b1')} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setMoreCollapseActiveTab('single')}>Single Collapse</button>
                  <button style={getInteractiveBtnStyle('col_b2', { backgroundColor: moreCollapseActiveTab === 'multi' ? colors.sidebarActive : 'transparent', color: moreCollapseActiveTab === 'multi' ? '#fff' : '#475569' })} onMouseEnter={() => setHoveredBtnId('col_b2')} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setMoreCollapseActiveTab('multi')}>Multiple Collapse</button>
                </div>

                {moreCollapseActiveTab === 'single' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { key: 'c1', title: 'Entry A', msg: 'Core automation testing builds require pristine clean architecture strategies.' },
                      { key: 'c2', title: 'Entry B', msg: 'Full stack dashboard engineering ensures zero outer screen leaking operations.' },
                      { key: 'c3', title: 'Entry C', msg: 'Ecosystem optimization metrics support clean performance loading states.' }
                    ].map(item => (
                      <div key={item.key} style={{ border: `1px solid ${colors.borderEl}`, borderRadius: '6px', overflow: 'hidden' }}>
                        <div 
                          style={{ padding: '12px', backgroundColor: '#f8fafc', cursor: 'pointer', fontWeight: '600', display: 'flex', justifyContent: 'space-between' }}
                          onClick={() => setSingleCollapseState({ c1: item.key === 'c1' ? !singleCollapseState.c1 : false, c2: item.key === 'c2' ? !singleCollapseState.c2 : false, c3: item.key === 'c3' ? !singleCollapseState.c3 : false })}
                        >
                          <span>{item.title}</span>
                          <span>{singleCollapseState[item.key] ? '▼' : '►'}</span>
                        </div>
                        {singleCollapseState[item.key] && <div style={{ padding: '12px', fontSize: '0.85rem', color: '#475569', backgroundColor: '#fff' }}>{item.msg}</div>}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {[
                      { key: 'c1', title: 'Group A', msg: 'Multiple configurations can remain loaded simultaneously under this specific context block.' },
                      { key: 'c2', title: 'Group B', msg: 'State matrices here do not invalidate sibling nodes upon trigger parameters.' },
                      { key: 'c3', title: 'Group C', msg: 'Perfect UI representation execution mapping built into standard panels cleanly.' }
                    ].map(item => (
                      <div key={item.key} style={{ border: `1px solid ${colors.borderEl}`, borderRadius: '6px', overflow: 'hidden' }}>
                        <div 
                          style={{ padding: '12px', backgroundColor: '#f8fafc', cursor: 'pointer', fontWeight: '600', display: 'flex', justifyContent: 'space-between' }}
                          onClick={() => setMultiCollapseState({ ...multiCollapseState, [item.key]: !multiCollapseState[item.key] })}
                        >
                          <span>{item.title}</span>
                          <span>{multiCollapseState[item.key] ? '▼' : '►'}</span>
                        </div>
                        {multiCollapseState[item.key] && <div style={{ padding: '12px', fontSize: '0.85rem', color: '#475569', backgroundColor: '#fff' }}>{item.msg}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* FEATURE 5: IMAGES */}
          {currentPage === 'more_images' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Uploading/Downloading Image</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px' }}>
                
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', alignItems: 'center', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '6px', marginBottom: '20px' }}>
                  <input 
                    type="file" 
                    accept="image/*" 
                    ref={fileInputRef} 
                    onChange={handleImageFileChange} 
                    style={{ fontSize: '0.8rem' }}
                  />
                  <input 
                    type="text" 
                    placeholder="Provide File Name..." 
                    style={{ padding: '6px 10px', border: `1px solid ${colors.borderEl}`, borderRadius: '4px', fontSize: '0.85rem' }} 
                    value={imageFileName}
                    onChange={(e) => setImageFileName(e.target.value)}
                  />
                  <button 
                    disabled={!tempFile || !imageFileName.trim()}
                    style={getInteractiveBtnStyle('img_u_btn', { 
                      backgroundColor: (tempFile && imageFileName.trim()) ? colors.sidebarActive : '#cbd5e1', 
                      color: '#fff', 
                      padding: '6px 14px',
                      cursor: (tempFile && imageFileName.trim()) ? 'pointer' : 'not-allowed'
                    })}
                    onMouseEnter={() => setHoveredBtnId('img_u_btn')}
                    onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={triggerUploadExecution}
                  >Upload</button>
                </div>

                <div style={{ marginTop: '16px' }}>
                  <h4 style={{ margin: '0 0 10px 0', borderBottom: `1px solid ${colors.borderEl}`, paddingBottom: '6px', fontSize: '0.9rem', color: '#475569' }}>List of Options</h4>
                  
                  {imageList.length === 0 ? (
                    <p style={{ fontStyle: 'italic', color: '#94a3b8', fontSize: '0.85rem' }}>No images uploaded into current context state yet.</p>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
                      {imageList.map((img, idx) => (
                        <div key={idx} style={{ border: `1px solid ${colors.borderEl}`, borderRadius: '6px', padding: '8px', backgroundColor: '#f8fafc', textAlign: 'center', position: 'relative' }}>
                          <img src={img.src} alt={img.name} style={{ maxWidth: '100%', height: '100px', objectFit: 'contain', borderRadius: '4px', marginBottom: '6px' }} />
                          <div style={{ fontSize: '0.75rem', fontWeight: '600', color: colors.textMain, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{img.name}</div>
                          <button
                            style={getInteractiveBtnStyle(`img_del_${idx}`, {
                              backgroundColor: colors.accentRed,
                              color: '#fff',
                              padding: '4px 8px',
                              fontSize: '0.7rem',
                              marginTop: '6px',
                              width: '100%'
                            })}
                            onMouseEnter={() => setHoveredBtnId(`img_del_${idx}`)}
                            onMouseLeave={() => setHoveredBtnId(null)}
                            onClick={() => {
                              setImageList(imageList.filter((_, delIdx) => delIdx !== idx));
                            }}
                          >
                            <Trash2 size={12} style={{ marginRight: '3px', display: 'inline' }} /> Delete
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* FEATURE 6: SLIDER */}
          {currentPage === 'more_slider' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Slider</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '30px', textAlign: 'center' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '16px', maxWidth: '500px', margin: '0 auto' }}>
                  <span style={{ fontWeight: '700', color: '#64748b' }}>1</span>
                  <input 
                    type="range" 
                    min="1" 
                    max="100" 
                    style={{ flex: 1, height: '6px', cursor: 'pointer' }}
                    value={sliderLevel}
                    onChange={(e) => setSliderLevel(e.target.value)}
                  />
                  <span style={{ fontWeight: '700', color: '#64748b' }}>100</span>
                </div>
                <div style={{ marginTop: '20px', fontSize: '1.5rem', fontWeight: '800', color: colors.sidebarActive }}>
                  Current Level: {sliderLevel}
                </div>
              </div>
            </div>
          )}

          {/* FEATURE 7: TOOLTIPS */}
          {currentPage === 'more_tooltips' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Tooltips</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '40px', textAlign: 'center' }}>
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  
                  <button
                    style={getInteractiveBtnStyle('tooltip_trigger_action_btn', { backgroundColor: '#1e293b', color: '#fff', padding: '12px 20px' })}
                    onMouseEnter={() => { setHoveredBtnId('tooltip_trigger_action_btn'); setShowTooltipBubble(true); }}
                    onMouseLeave={() => { setHoveredBtnId(null); setShowTooltipBubble(false); }}
                    onClick={() => alert('Tooltip Interaction Logged Successfully!')}
                  >
                    Check the tooltip before you click
                  </button>

                  {showTooltipBubble && (
                    <div style={{ position: 'absolute', bottom: '125%', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#0f172a', color: '#fff', padding: '8px 12px', borderRadius: '6px', fontSize: '0.8rem', whiteSpace: 'nowrap', zIndex: 100, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                      Thanks for being here!
                      <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderTop: '6px solid #0f172a', borderLeft: '6px solid transparent', borderRight: '6px solid transparent' }}></div>
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}

          {/* FEATURE 8: POPUPS */}
          {currentPage === 'more_popups' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Popups</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
                  
                  <button style={getInteractiveBtnStyle('pop1', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop1')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => window.open('https://www.google.com', '_blank', 'width=800,height=600')}
                  >Popup 1 </button>

                  <button style={getInteractiveBtnStyle('pop2', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop2')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => window.open('https://www.tutorialspoint.com', '_blank', 'width=800,height=600')}
                  >Popup 2 </button>

                  <button style={getInteractiveBtnStyle('pop3', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop3')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => window.open('https://jalaacademy.com', '_blank', 'width=800,height=600')}
                  >Popup 3 </button>

                  <button style={getInteractiveBtnStyle('pop4', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop4')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => window.open('https://jalaacademy.com', '_blank', 'width=800,height=600')}
                  >Popup Duplicate</button>

                  <button style={getInteractiveBtnStyle('pop5', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop5')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => window.open(window.location.href, '_blank')}
                  >Duplicate Tab</button>

                  <button style={getInteractiveBtnStyle('pop6', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop6')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => setShowWindowPopup(true)}
                  >In Window Popup</button>

                  <button style={getInteractiveBtnStyle('pop7', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop7')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => alert('This is a core alert validation box warning context message.')}
                  >Alert Box</button>

                  <button style={getInteractiveBtnStyle('pop8', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop8')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => { const res = window.confirm('Proceed with active target operation state parameters confirmation?'); alert(`User selected: ${res}`); }}
                  >Confirm Box</button>

                  <button style={getInteractiveBtnStyle('pop9', { backgroundColor: '#f1f5f9', color: '#0f172a', border: `1px solid ${colors.borderEl}` })}
                    onMouseEnter={() => setHoveredBtnId('pop9')} onMouseLeave={() => setHoveredBtnId(null)}
                    onClick={() => { const text = window.prompt('Enter customized criteria authorization token:'); alert(`Provided criteria value: ${text}`); }}
                  >Prompt Box</button>

                </div>

                {showWindowPopup && (
                  <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', backgroundColor: 'rgba(15,23,42,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999 }}>
                    <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', maxWidth: '400px', width: '100%', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                      <h4 style={{ margin: '0 0 10px 0' }}>Custom Modal Target</h4>
                      <p style={{ fontSize: '0.85rem', color: '#475569', marginBottom: '16px' }}>This modal represents a custom fully isolated in-window viewport pop frame container component built manually.</p>
                      <button style={getInteractiveBtnStyle('close_window_modal', { backgroundColor: colors.accentRed, color: '#fff', width: '100%' })} onMouseEnter={() => setHoveredBtnId('close_window_modal')} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setShowWindowPopup(false)}>Close Popup</button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* FEATURE 9: LINKS */}
          {currentPage === 'more_links' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>Links</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px' }}>
                <div style={{ display: 'flex', gap: '8px', borderBottom: `2px solid ${colors.borderEl}`, marginBottom: '14px' }}>
                  {['working', 'broken', 'image', 'status'].map(tab => (
                    <button key={tab} style={getInteractiveBtnStyle(`lnk_${tab}`, { backgroundColor: moreLinksActiveTab === tab ? colors.sidebarActive : 'transparent', color: moreLinksActiveTab === tab ? '#fff' : '#475569' })} onMouseEnter={() => setHoveredBtnId(`lnk_${tab}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setMoreLinksActiveTab(tab)}>
                      {tab.toUpperCase()} LINKS
                    </button>
                  ))}
                </div>
                <div style={{ padding: '10px', fontSize: '0.9rem' }}>
                  {moreLinksActiveTab === 'working' && (
                    <div>
                      <p>Link 1</p>
                      <a href="https://jalaacademy.com" target="_blank" rel="noreferrer" style={{ color: colors.sidebarActive, fontWeight: '700' }}>Go to JALA Academy Website ➜</a>
                    </div>
                  )}
                  {moreLinksActiveTab === 'broken' && (
                    <div>
                       <a href="https://jalaacademy.com/error-broken-link-simulation" target="_blank" rel="noreferrer" style={{ color: colors.accentRed, fontWeight: '700' }}>404 Broken Path Link ➜</a>
                    </div>
                  )}
                  {moreLinksActiveTab === 'image' && (
                    <div>
                      <p style={{ marginBottom: '16px', fontWeight: '600' }}>Connect With Us - Click the logos to visit:</p>
                      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '60px', height: '60px', backgroundColor: '#0A66C2', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', color: '#fff', fontWeight: 'bold', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                            in
                          </div>
                          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: colors.sidebarActive }}>LinkedIn</span>
                        </a>
                        <a href="https://www.github.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '60px', height: '60px', backgroundColor: '#333', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', color: '#fff', fontWeight: 'bold', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                            ◐
                          </div>
                          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: colors.sidebarActive }}>GitHub</span>
                        </a>
                        <a href="https://www.jalaacademy.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '60px', height: '60px', backgroundColor: '#FF6B35', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', color: '#fff', fontWeight: 'bold', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                            JA
                          </div>
                          <span style={{ fontSize: '0.85rem', fontWeight: '600', color: colors.sidebarActive }}>Jala Academy</span>
                        </a>
                      </div>
                    </div>
                  )}
                  {moreLinksActiveTab === 'status' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                       <button style={getInteractiveBtnStyle('sc_500', { backgroundColor: '#f1f5f9', color: '#b91c1c' })} onMouseEnter={() => setHoveredBtnId('sc_500')} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => alert('Status Code Status Checked: 404 Internal Server Error.')}>404 Error</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* FEATURE 10: CSS PROPERTIES */}
          {currentPage === 'more_css' && (
            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>CSS Properties</h2>
              <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: `1px solid ${colors.borderEl}`, padding: '20px' }}>
                <div style={{ display: 'flex', gap: '6px', borderBottom: `2px solid ${colors.borderEl}`, marginBottom: '14px' }}>
                  {['links', 'labels', 'alerts', 'buttons', 'progress'].map(tab => (
                    <button key={tab} style={getInteractiveBtnStyle(`css_${tab}`, { backgroundColor: moreCssActiveTab === tab ? colors.sidebarActive : 'transparent', color: moreCssActiveTab === tab ? '#fff' : '#475569' })} onMouseEnter={() => setHoveredBtnId(`css_${tab}`)} onMouseLeave={() => setHoveredBtnId(null)} onClick={() => setMoreCssActiveTab(tab)}>
                      {tab.toUpperCase()}
                    </button>
                  ))}
                </div>

                <div style={{ padding: '10px' }}>
                  {moreCssActiveTab === 'links' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <a href="https://jalaacademy.com" target="_blank" rel="noreferrer" style={{ color: '#2563eb', textDecoration: 'underline' }}>Link 1</a>
                      <a href="https://www.tutorialspoint.com" target="_blank" rel="noreferrer" style={{ color: '#0284c7', textDecoration: 'underline' }}>Link 2</a>
                      <a href="https://www.google.com" target="_blank" rel="noreferrer" style={{ color: '#16a34a', textDecoration: 'underline' }}>Link 3</a>
                    </div>
                  )}

                  {moreCssActiveTab === 'labels' && (
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ padding: '6px 12px', backgroundColor: '#64748b', color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '700' }}>Default</span>
                      <span style={{ padding: '6px 12px', backgroundColor: '#3b82f6', color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '700' }}>Primary</span>
                      <span style={{ padding: '6px 12px', backgroundColor: '#10b981', color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '700' }}>Success</span>
                      <span style={{ padding: '6px 12px', backgroundColor: '#06b6d4', color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '700' }}>Info</span>
                      <span style={{ padding: '6px 12px', backgroundColor: '#f59e0b', color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '700' }}>Warning</span>
                      <span style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '700' }}>Danger</span>
                    </div>
                  )}

                  {moreCssActiveTab === 'alerts' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={{ padding: '12px', backgroundColor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0', borderRadius: '6px', fontSize: '0.85rem' }}><strong>Success!</strong> Indicates a successful or positive action.</div>
                      <div style={{ padding: '12px', backgroundColor: '#f0f9ff', color: '#0369a1', border: '1px solid #bae6fd', borderRadius: '6px', fontSize: '0.85rem' }}><strong>Info!</strong> Indicates a neutral informative change or action.</div>
                      <div style={{ padding: '12px', backgroundColor: '#fffbeb', color: '#92400e', border: '1px solid #fef3c7', borderRadius: '6px', fontSize: '0.85rem' }}><strong>Warning!</strong> Indicates a warning that might need attention.</div>
                      <div style={{ padding: '12px', backgroundColor: '#fef2f2', color: '#991b1b', border: '1px solid #fee2e2', borderRadius: '6px', fontSize: '0.85rem' }}><strong>Danger!</strong> Indicates a dangerous or potentially negative action.</div>
                    </div>
                  )}

                  {moreCssActiveTab === 'buttons' && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {['Default', 'Primary', 'Success', 'Info', 'Warning', 'Danger'].map((btype) => {
                        const bgMap = { Default: '#cbd5e1', Primary: '#3b82f6', Success: '#10b981', Info: '#06b6d4', Warning: '#f59e0b', Danger: '#ef4444' };
                        return (
                          <button 
                            key={btype} 
                            style={getInteractiveBtnStyle(`cssbtn_${btype}`, { backgroundColor: bgMap[btype], color: '#fff' })} 
                            onMouseEnter={() => setHoveredBtnId(`cssbtn_${btype}`)} 
                            onMouseLeave={() => setHoveredBtnId(null)}
                            onClick={() => alert(`Clicked themed button: ${btype}`)}
                          >
                            {btype}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {moreCssActiveTab === 'progress' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '10px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '2px', fontWeight: '600' }}><span>Success</span><span>85%</span></div>
                        <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}><div style={{ width: '85%', height: '100%', backgroundColor: '#10b981', borderRadius: '4px' }}></div></div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '2px', fontWeight: '600' }}><span>Info</span><span>60%</span></div>
                        <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}><div style={{ width: '60%', height: '100%', backgroundColor: '#06b6d4', borderRadius: '4px' }}></div></div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '2px', fontWeight: '600' }}><span>Warning</span><span>45%</span></div>
                        <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}><div style={{ width: '45%', height: '100%', backgroundColor: '#f59e0b', borderRadius: '4px' }}></div></div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '2px', fontWeight: '600' }}><span>Danger</span><span>95%</span></div>
                        <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px' }}><div style={{ width: '95%', height: '100%', backgroundColor: '#ef4444', borderRadius: '4px' }}></div></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* FEATURE 11: IFRAMES */}
          {currentPage === 'more_iframes' && (
            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
              <h2 style={{ fontSize: '1.4rem', color: colors.textMain, marginBottom: '12px' }}>iframes</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* Frame 1: Jala Academy Login Page */}
                <div style={{ border: `2px solid ${colors.borderEl}`, borderRadius: '8px', padding: '20px', backgroundColor: '#fff' }}>
                  <h4 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: '700', color: colors.sidebarActive }}>Frame 1: Jala Academy Login Page</h4>
                  <div style={{ backgroundColor: '#f8fafc', borderRadius: '8px', padding: '30px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '1.8rem', color: '#1e3a8a', margin: '0 0 8px 0', fontWeight: '800' }}>JALA ACADEMY</h2>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>Professional Training & Job Program</p>
                    <div style={{ maxWidth: '350px', margin: '0 auto', backgroundColor: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
                      <form style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px', color: '#475569' }}>Email Address</label>
                          <input type="email" placeholder="training@jalaacademy.com" style={{ width: '100%', padding: '10px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.9rem' }} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px', color: '#475569' }}>Password</label>
                          <input type="password" placeholder="Enter your password" style={{ width: '100%', padding: '10px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.9rem' }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem' }}>
                          <label style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#475569', cursor: 'pointer' }}>
                            <input type="checkbox" style={{ cursor: 'pointer' }} /> Remember Me
                          </label>
                          <a href="#" style={{ color: colors.sidebarActive, textDecoration: 'none', fontWeight: '600' }}>Forgot Password?</a>
                        </div>
                        <button style={{ padding: '10px', backgroundColor: colors.sidebarActive, color: '#fff', border: 'none', borderRadius: '6px', fontWeight: '600', cursor: 'pointer', fontSize: '0.9rem' }}>Sign In</button>
                      </form>
                      <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: `1px solid ${colors.borderEl}`, fontSize: '0.8rem', color: '#64748b' }}>
                        Don't have an account? <a href="#" style={{ color: colors.sidebarActive, fontWeight: '600', textDecoration: 'none' }}>Register here</a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Frame 2: Employee Search Page */}
                <div style={{ border: `2px solid ${colors.borderEl}`, borderRadius: '8px', padding: '20px', backgroundColor: '#fff' }}>
                  <h4 style={{ margin: '0 0 16px 0', fontSize: '1rem', fontWeight: '700', color: colors.sidebarActive }}>Frame 2: Employee Search Page</h4>
                  <div style={{ backgroundColor: '#f8fafc', borderRadius: '8px', padding: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px', color: '#475569' }}>Search by Name</label>
                        <input type="text" placeholder="Enter employee name..." style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '600', marginBottom: '4px', color: '#475569' }}>Search by Mobile</label>
                        <input type="text" placeholder="Enter mobile number..." style={{ width: '100%', padding: '8px', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', boxSizing: 'border-box', fontSize: '0.85rem' }} />
                      </div>
                    </div>
                    <div style={{ maxHeight: '400px', overflowY: 'auto', border: `1px solid ${colors.borderEl}`, borderRadius: '6px', backgroundColor: '#fff' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                        <thead style={{ backgroundColor: colors.sidebarActive, color: '#fff', position: 'sticky', top: 0 }}>
                          <tr>
                            <th style={{ padding: '8px', textAlign: 'left', fontWeight: '600' }}>ID</th>
                            <th style={{ padding: '8px', textAlign: 'left', fontWeight: '600' }}>Name</th>
                            <th style={{ padding: '8px', textAlign: 'left', fontWeight: '600' }}>Mobile</th>
                            <th style={{ padding: '8px', textAlign: 'left', fontWeight: '600' }}>Email</th>
                            <th style={{ padding: '8px', textAlign: 'left', fontWeight: '600' }}>City</th>
                            <th style={{ padding: '8px', textAlign: 'center', fontWeight: '600' }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {employees.slice(0, 5).map((emp, idx) => (
                            <tr key={emp.id} style={{ borderBottom: `1px solid ${colors.borderEl}`, backgroundColor: idx % 2 === 0 ? '#fff' : '#f8fafc' }}>
                              <td style={{ padding: '8px' }}>{emp.id}</td>
                              <td style={{ padding: '8px' }}>{emp.firstName} {emp.lastName}</td>
                              <td style={{ padding: '8px' }}>{emp.mobileNo}</td>
                              <td style={{ padding: '8px', fontSize: '0.75rem' }}>{emp.email}</td>
                              <td style={{ padding: '8px' }}>{emp.city}</td>
                              <td style={{ padding: '8px', textAlign: 'center', display: 'flex', gap: '4px', justifyContent: 'center' }}>
                                <button style={{ padding: '4px 8px', backgroundColor: colors.sidebarActive, color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.7rem' }}>
                                  <Edit size={12} />
                                </button>
                                <button style={{ padding: '4px 8px', backgroundColor: colors.accentRed, color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.7rem' }}>
                                  <Trash2 size={12} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div style={{ marginTop: '12px', textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
                      Showing 5 of {employees.length} employees
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}