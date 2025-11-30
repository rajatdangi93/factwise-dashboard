import React, { useMemo, useCallback, useState, useEffect } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

ModuleRegistry.registerModules([AllCommunityModule]);

const employeeData = {
  "employees": [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Smith",
      "email": "john.smith@company.com",
      "department": "Engineering",
      "position": "Senior Developer",
      "salary": 95000,
      "hireDate": "2021-03-15",
      "age": 32,
      "location": "New York",
      "performanceRating": 4.2,
      "projectsCompleted": 12,
      "isActive": true,
      "skills": ["JavaScript", "React", "Node.js"],
      "manager": "Sarah Johnson"
    },
    {
      "id": 2,
      "firstName": "Emily",
      "lastName": "Davis",
      "email": "emily.davis@company.com",
      "department": "Marketing",
      "position": "Marketing Manager",
      "salary": 78000,
      "hireDate": "2020-07-22",
      "age": 29,
      "location": "Los Angeles",
      "performanceRating": 4.5,
      "projectsCompleted": 8,
      "isActive": true,
      "skills": ["Digital Marketing", "SEO", "Analytics"],
      "manager": "Michael Brown"
    },
    {
      "id": 3,
      "firstName": "Michael",
      "lastName": "Brown",
      "email": "michael.brown@company.com",
      "department": "Marketing",
      "position": "VP Marketing",
      "salary": 125000,
      "hireDate": "2019-01-10",
      "age": 38,
      "location": "Los Angeles",
      "performanceRating": 4.7,
      "projectsCompleted": 15,
      "isActive": true,
      "skills": ["Strategy", "Leadership", "Brand Management"],
      "manager": null
    },
    {
      "id": 4,
      "firstName": "Sarah",
      "lastName": "Johnson",
      "email": "sarah.johnson@company.com",
      "department": "Engineering",
      "position": "Engineering Manager",
      "salary": 115000,
      "hireDate": "2018-11-05",
      "age": 35,
      "location": "New York",
      "performanceRating": 4.6,
      "projectsCompleted": 18,
      "isActive": true,
      "skills": ["Team Leadership", "Architecture", "Python"],
      "manager": "David Wilson"
    },
    {
      "id": 5,
      "firstName": "David",
      "lastName": "Wilson",
      "email": "david.wilson@company.com",
      "department": "Engineering",
      "position": "CTO",
      "salary": 180000,
      "hireDate": "2017-05-12",
      "age": 42,
      "location": "New York",
      "performanceRating": 4.8,
      "projectsCompleted": 25,
      "isActive": true,
      "skills": ["Technical Strategy", "Leadership", "Cloud Architecture"],
      "manager": null
    },
    {
      "id": 6,
      "firstName": "Lisa",
      "lastName": "Garcia",
      "email": "lisa.garcia@company.com",
      "department": "Sales",
      "position": "Sales Representative",
      "salary": 65000,
      "hireDate": "2022-02-28",
      "age": 26,
      "location": "Chicago",
      "performanceRating": 3.9,
      "projectsCompleted": 6,
      "isActive": true,
      "skills": ["CRM", "Negotiation", "Customer Relations"],
      "manager": "Robert Martinez"
    },
    {
      "id": 7,
      "firstName": "Robert",
      "lastName": "Martinez",
      "email": "robert.martinez@company.com",
      "department": "Sales",
      "position": "Sales Manager",
      "salary": 92000,
      "hireDate": "2020-09-14",
      "age": 34,
      "location": "Chicago",
      "performanceRating": 4.3,
      "projectsCompleted": 11,
      "isActive": true,
      "skills": ["Sales Strategy", "Team Management", "B2B Sales"],
      "manager": "Jennifer Lee"
    },
    {
      "id": 8,
      "firstName": "Jennifer",
      "lastName": "Lee",
      "email": "jennifer.lee@company.com",
      "department": "Sales",
      "position": "VP Sales",
      "salary": 135000,
      "hireDate": "2019-06-18",
      "age": 40,
      "location": "Chicago",
      "performanceRating": 4.6,
      "projectsCompleted": 16,
      "isActive": true,
      "skills": ["Strategic Sales", "Leadership", "Market Analysis"],
      "manager": null
    },
    {
      "id": 9,
      "firstName": "James",
      "lastName": "Anderson",
      "email": "james.anderson@company.com",
      "department": "HR",
      "position": "HR Specialist",
      "salary": 58000,
      "hireDate": "2021-08-30",
      "age": 28,
      "location": "Austin",
      "performanceRating": 4.0,
      "projectsCompleted": 7,
      "isActive": true,
      "skills": ["Recruitment", "Employee Relations", "HRIS"],
      "manager": "Karen White"
    },
    {
      "id": 10,
      "firstName": "Karen",
      "lastName": "White",
      "email": "karen.white@company.com",
      "department": "HR",
      "position": "HR Manager",
      "salary": 85000,
      "hireDate": "2019-12-02",
      "age": 36,
      "location": "Austin",
      "performanceRating": 4.4,
      "projectsCompleted": 13,
      "isActive": true,
      "skills": ["HR Strategy", "Policy Development", "Leadership"],
      "manager": null
    },
    {
      "id": 11,
      "firstName": "Alex",
      "lastName": "Thompson",
      "email": "alex.thompson@company.com",
      "department": "Engineering",
      "position": "Junior Developer",
      "salary": 72000,
      "hireDate": "2023-01-16",
      "age": 24,
      "location": "New York",
      "performanceRating": 3.8,
      "projectsCompleted": 4,
      "isActive": true,
      "skills": ["Java", "Spring Boot", "MySQL"],
      "manager": "Sarah Johnson"
    },
    {
      "id": 12,
      "firstName": "Maria",
      "lastName": "Rodriguez",
      "email": "maria.rodriguez@company.com",
      "department": "Finance",
      "position": "Financial Analyst",
      "salary": 68000,
      "hireDate": "2021-11-08",
      "age": 30,
      "location": "Miami",
      "performanceRating": 4.1,
      "projectsCompleted": 9,
      "isActive": true,
      "skills": ["Financial Modeling", "Excel", "SAP"],
      "manager": "Thomas Clark"
    },
    {
      "id": 13,
      "firstName": "Thomas",
      "lastName": "Clark",
      "email": "thomas.clark@company.com",
      "department": "Finance",
      "position": "Finance Manager",
      "salary": 98000,
      "hireDate": "2018-04-25",
      "age": 37,
      "location": "Miami",
      "performanceRating": 4.5,
      "projectsCompleted": 14,
      "isActive": true,
      "skills": ["Financial Planning", "Budget Management", "Leadership"],
      "manager": null
    },
    {
      "id": 14,
      "firstName": "Amanda",
      "lastName": "Taylor",
      "email": "amanda.taylor@company.com",
      "department": "Marketing",
      "position": "Content Specialist",
      "salary": 55000,
      "hireDate": "2022-06-12",
      "age": 25,
      "location": "Los Angeles",
      "performanceRating": 3.7,
      "projectsCompleted": 5,
      "isActive": true,
      "skills": ["Content Writing", "Social Media", "Adobe Creative"],
      "manager": "Michael Brown"
    },
    {
      "id": 15,
      "firstName": "Ryan",
      "lastName": "Miller",
      "email": "ryan.miller@company.com",
      "department": "Engineering",
      "position": "DevOps Engineer",
      "salary": 88000,
      "hireDate": "2020-10-19",
      "age": 31,
      "location": "Seattle",
      "performanceRating": 4.3,
      "projectsCompleted": 10,
      "isActive": true,
      "skills": ["AWS", "Docker", "Kubernetes"],
      "manager": "Sarah Johnson"
    },
    {
      "id": 16,
      "firstName": "Jessica",
      "lastName": "Moore",
      "email": "jessica.moore@company.com",
      "department": "Sales",
      "position": "Account Executive",
      "salary": 75000,
      "hireDate": "2021-04-03",
      "age": 27,
      "location": "Denver",
      "performanceRating": 4.0,
      "projectsCompleted": 8,
      "isActive": false,
      "skills": ["Account Management", "Salesforce", "Presentation"],
      "manager": "Robert Martinez"
    },
    {
      "id": 17,
      "firstName": "Daniel",
      "lastName": "Harris",
      "email": "daniel.harris@company.com",
      "department": "Finance",
      "position": "Senior Accountant",
      "salary": 73000,
      "hireDate": "2019-08-14",
      "age": 33,
      "location": "Miami",
      "performanceRating": 4.2,
      "projectsCompleted": 12,
      "isActive": true,
      "skills": ["Accounting", "Tax Preparation", "QuickBooks"],
      "manager": "Thomas Clark"
    },
    {
      "id": 18,
      "firstName": "Nicole",
      "lastName": "Jackson",
      "email": "nicole.jackson@company.com",
      "department": "HR",
      "position": "Recruiter",
      "salary": 62000,
      "hireDate": "2022-09-05",
      "age": 29,
      "location": "Austin",
      "performanceRating": 3.9,
      "projectsCompleted": 6,
      "isActive": true,
      "skills": ["Talent Acquisition", "LinkedIn Recruiter", "Interviewing"],
      "manager": "Karen White"
    },
    {
      "id": 19,
      "firstName": "Kevin",
      "lastName": "Wright",
      "email": "kevin.wright@company.com",
      "department": "Engineering",
      "position": "QA Engineer",
      "salary": 76000,
      "hireDate": "2020-12-07",
      "age": 30,
      "location": "Seattle",
      "performanceRating": 4.1,
      "projectsCompleted": 11,
      "isActive": true,
      "skills": ["Test Automation", "Selenium", "API Testing"],
      "manager": "Sarah Johnson"
    },
    {
      "id": 20,
      "firstName": "Stephanie",
      "lastName": "Lopez",
      "email": "stephanie.lopez@company.com",
      "department": "Marketing",
      "position": "Digital Marketing Specialist",
      "salary": 64000,
      "hireDate": "2021-12-20",
      "age": 26,
      "location": "Phoenix",
      "performanceRating": 3.8,
      "projectsCompleted": 7,
      "isActive": true,
      "skills": ["Google Ads", "Facebook Ads", "Email Marketing"],
      "manager": "Michael Brown"
    }
  ]
};

const StatusCellRenderer = (props) => {
  const isActive = props.value;
  return (
    <span style={{
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: '500',
      backgroundColor: isActive ? '#d1fae5' : '#fee2e2',
      color: isActive ? '#065f46' : '#991b1b'
    }}>
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
};

const SkillsCellRenderer = (props) => {
  const skills = props.value || [];
  return (
    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', padding: '4px 0' }}>
      {skills.slice(0, 2).map((skill, idx) => (
        <span key={idx} style={{
          padding: '2px 8px',
          borderRadius: '4px',
          fontSize: '11px',
          backgroundColor: '#e0e7ff',
          color: '#3730a3'
        }}>
          {skill}
        </span>
      ))}
      {skills.length > 2 && (
        <span style={{ fontSize: '11px', color: '#6b7280' }}>
          +{skills.length - 2}
        </span>
      )}
    </div>
  );
};

const RatingCellRenderer = (props) => {
  const rating = props.value;
  const percentage = (rating / 5) * 100;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div style={{
        width: '60px',
        height: '6px',
        backgroundColor: '#e5e7eb',
        borderRadius: '3px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          backgroundColor: rating >= 4.5 ? '#10b981' : rating >= 4.0 ? '#3b82f6' : '#f59e0b',
          transition: 'width 0.3s ease'
        }} />
      </div>
      <span style={{ fontSize: '13px', fontWeight: '500' }}>{rating}</span>
    </div>
  );
};

const EmployeeDashboard = () => {
  const [filteredData, setFilteredData] = useState(employeeData.employees);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartments, setSelectedDepartments] = useState([]);
  const [salaryRange, setSalaryRange] = useState([50000, 200000]);
  const [minRating, setMinRating] = useState(0);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);

  const departments = useMemo(() => 
    [...new Set(employeeData.employees.map(e => e.department))].sort(),
    []
  );

  useEffect(() => {
    let filtered = [...employeeData.employees];

    if (searchTerm) {
      filtered = filtered.filter(emp =>
        emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedDepartments.length > 0) {
      filtered = filtered.filter(emp =>
        selectedDepartments.includes(emp.department)
      );
    }

    filtered = filtered.filter(emp =>
      emp.salary >= salaryRange[0] && emp.salary <= salaryRange[1]
    );

    filtered = filtered.filter(emp => emp.performanceRating >= minRating);

    setFilteredData(filtered);
  }, [searchTerm, selectedDepartments, salaryRange, minRating]);

  const toggleDepartment = (dept) => {
    setSelectedDepartments(prev =>
      prev.includes(dept)
        ? prev.filter(d => d !== dept)
        : [...prev, dept]
    );
  };

  const stats = useMemo(() => ({
    total: filteredData.length,
    active: filteredData.filter(e => e.isActive).length,
    departments: new Set(filteredData.map(e => e.department)).size,
    avgRating: filteredData.length > 0
      ? (filteredData.reduce((acc, e) => acc + e.performanceRating, 0) / filteredData.length).toFixed(1)
      : 0,
    avgSalary: filteredData.length > 0
      ? Math.round(filteredData.reduce((acc, e) => acc + e.salary, 0) / filteredData.length)
      : 0,
    totalProjects: filteredData.reduce((acc, e) => acc + e.projectsCompleted, 0)
  }), [filteredData]);

  const handleRefresh = useCallback(() => {
    setSearchTerm('');
    setSelectedDepartments([]);
    setSalaryRange([50000, 200000]);
    setMinRating(0);
    if (window.gridApi) {
      window.gridApi.setFilterModel(null);
    }
  }, []);

  const columnDefs = useMemo(() => [
    {
      headerCheckboxSelection: true,
      checkboxSelection: true,
      width: 50,
      pinned: 'left'
    },
    {
      field: 'id',
      headerName: 'ID',
      width: 80,
      filter: 'agNumberColumnFilter',
      pinned: 'left',
      cellStyle: { fontWeight: '600' }
    },
    {
      field: 'firstName',
      headerName: 'First Name',
      width: 130,
      filter: 'agTextColumnFilter',
      editable: true
    },
    {
      field: 'lastName',
      headerName: 'Last Name',
      width: 130,
      filter: 'agTextColumnFilter',
      editable: true
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 230,
      filter: 'agTextColumnFilter',
      cellStyle: { color: '#2563eb' }
    },
    {
      field: 'department',
      headerName: 'Department',
      width: 140,
      filter: 'agSetColumnFilter',
      cellStyle: (params) => {
        const colors = {
          'Engineering': { backgroundColor: '#dbeafe', color: '#1e40af', fontWeight: '500' },
          'Marketing': { backgroundColor: '#fce7f3', color: '#9f1239', fontWeight: '500' },
          'Sales': { backgroundColor: '#d1fae5', color: '#065f46', fontWeight: '500' },
          'HR': { backgroundColor: '#fef3c7', color: '#92400e', fontWeight: '500' },
          'Finance': { backgroundColor: '#e0e7ff', color: '#3730a3', fontWeight: '500' }
        };
        return { ...colors[params.value], padding: '4px 8px', borderRadius: '4px' };
      }
    },
    {
      field: 'position',
      headerName: 'Position',
      width: 180,
      filter: 'agTextColumnFilter'
    },
    {
      field: 'salary',
      headerName: 'Salary',
      width: 120,
      filter: 'agNumberColumnFilter',
      editable: true,
      valueFormatter: (params) => {
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          minimumFractionDigits: 0
        }).format(params.value);
      },
      cellStyle: { fontWeight: '600', color: '#059669' }
    },
    {
      field: 'hireDate',
      headerName: 'Hire Date',
      width: 130,
      filter: 'agDateColumnFilter',
      valueFormatter: (params) => {
        return new Date(params.value).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        });
      }
    },
    {
      field: 'age',
      headerName: 'Age',
      width: 90,
      filter: 'agNumberColumnFilter'
    },
    {
      field: 'location',
      headerName: 'Location',
      width: 130,
      filter: 'agSetColumnFilter'
    },
    {
      field: 'performanceRating',
      headerName: 'Performance',
      width: 150,
      filter: 'agNumberColumnFilter',
      cellRenderer: RatingCellRenderer
    },
    {
      field: 'projectsCompleted',
      headerName: 'Projects',
      width: 110,
      filter: 'agNumberColumnFilter',
      cellStyle: { fontWeight: '600' }
    },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 110,
      filter: 'agSetColumnFilter',
      cellRenderer: StatusCellRenderer
    },
    {
      field: 'skills',
      headerName: 'Skills',
      width: 200,
      filter: false,
      sortable: false,
      cellRenderer: SkillsCellRenderer
    },
    {
      field: 'manager',
      headerName: 'Manager',
      width: 150,
      filter: 'agTextColumnFilter',
      valueFormatter: (params) => params.value || 'N/A'
    },
    {
      headerName: 'Actions',
      width: 100,
      pinned: 'right',
      cellRenderer: (params) => (
        <button
          onClick={() => {
            setSelectedEmployee(params.data);
            setShowModal(true);
          }}
          style={{
            padding: '6px 12px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: '500'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
        >
          View
        </button>
      )
    }
  ], []);

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
    floatingFilter: true,
    minWidth: 80
  }), []);

  const gridOptions = useMemo(() => ({
    animateRows: true,
    pagination: true,
    paginationPageSize: 20,
    paginationPageSizeSelector: [10, 20, 50, 100],
    enableCellTextSelection: true,
    rowSelection: 'multiple',
    suppressRowClickSelection: true
  }), []);

  const onSelectionChanged = useCallback(() => {
    if (window.gridApi) {
      const selectedNodes = window.gridApi.getSelectedRows();
      setSelectedRows(selectedNodes);
    }
  }, []);

  const onExportCSV = useCallback(() => {
    if (window.gridApi) {
      window.gridApi.exportDataAsCsv({
        fileName: 'employee_data.csv'
      });
    }
  }, []);

  const onGridReady = useCallback((params) => {
    window.gridApi = params.api;
  }, []);

  const onCellValueChanged = useCallback((params) => {
    console.log('Cell updated:', params.data);
  }, []);

  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      backgroundColor: darkMode ? '#1f2937' : '#f3f4f6'
    }}>
      {/* Top Header */}
      <div style={{
        background: darkMode 
          ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '32px',
        color: 'white',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{
              margin: 0,
              fontSize: '32px',
              fontWeight: '800',
              letterSpacing: '-0.5px'
            }}>
              🏢 Employee Dashboard
            </h1>
            <p style={{
              margin: '8px 0 0 0',
              fontSize: '16px',
              opacity: 0.9
            }}>
              Comprehensive workforce analytics and management
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                padding: '12px 24px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.3)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
            >
              {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
            </button>
            <button
              onClick={() => setShowAnalytics(!showAnalytics)}
              style={{
                padding: '12px 24px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '8px',
                color: 'white',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.3)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
            >
              📊 {showAnalytics ? 'Hide' : 'Show'} Analytics
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '32px' }}>
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '32px'
        }}>
          {[
            { icon: '👥', label: 'Total Employees', value: stats.total, color: '#3b82f6' },
            { icon: '✅', label: 'Active', value: stats.active, color: '#10b981' },
            { icon: '🏢', label: 'Departments', value: stats.departments, color: '#8b5cf6' },
            { icon: '⭐', label: 'Avg Rating', value: stats.avgRating, color: '#f59e0b' },
            { icon: '💰', label: 'Avg Salary', value: `$${(stats.avgSalary/1000).toFixed(0)}K`, color: '#ec4899' },
            { icon: '🎯', label: 'Total Projects', value: stats.totalProjects, color: '#06b6d4' }
          ].map((stat, idx) => (
            <div key={idx} style={{
              backgroundColor: darkMode ? '#1f2937' : 'white',
              padding: '24px',
              borderRadius: '12px',
              boxShadow: darkMode 
                ? '0 4px 6px -1px rgb(0 0 0 / 0.3)'
                : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              transition: 'transform 0.2s',
              cursor: 'pointer',
              border: darkMode ? '1px solid #374151' : 'none'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                fontSize: '32px',
                marginBottom: '8px'
              }}>
                {stat.icon}
              </div>
              <div style={{
                fontSize: '14px',
                color: darkMode ? '#9ca3af' : '#6b7280',
                marginBottom: '4px'
              }}>
                {stat.label}
              </div>
              <div style={{
                fontSize: '28px',
                fontWeight: '800',
                color: stat.color
              }}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Filters Panel */}
        <div style={{
          backgroundColor: darkMode ? '#1f2937' : 'white',
          padding: '24px',
          borderRadius: '12px',
      marginBottom: '24px',
      boxShadow: darkMode 
        ? '0 4px 6px -1px rgb(0 0 0 / 0.3)'
        : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      border: darkMode ? '1px solid #374151' : 'none'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '18px',
          fontWeight: '700',
          color: darkMode ? '#f9fafb' : '#111827'
        }}>
          🔍 Advanced Filters
        </h3>
        <button
          onClick={handleRefresh}
          style={{
            padding: '8px 16px',
            backgroundColor: darkMode ? '#374151' : '#f3f4f6',
            border: 'none',
            borderRadius: '6px',
            color: darkMode ? '#f9fafb' : '#111827',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '13px'
          }}
        >
          🔄 Reset All
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search employees..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '14px 18px',
          fontSize: '15px',
          border: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
          borderRadius: '8px',
          backgroundColor: darkMode ? '#111827' : '#f9fafb',
          color: darkMode ? '#f9fafb' : '#111827',
          marginBottom: '20px',
          outline: 'none'
        }}
      />

      {/* Department Chips */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{
          fontSize: '14px',
          fontWeight: '600',
          marginBottom: '12px',
          color: darkMode ? '#d1d5db' : '#374151'
        }}>
          Departments
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {departments.map(dept => (
            <button
              key={dept}
              onClick={() => toggleDepartment(dept)}
              style={{
                padding: '10px 20px',
                borderRadius: '20px',
                border: 'none',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                backgroundColor: selectedDepartments.includes(dept)
                  ? '#3b82f6'
                  : darkMode ? '#374151' : '#e5e7eb',
                color: selectedDepartments.includes(dept)
                  ? 'white'
                  : darkMode ? '#d1d5db' : '#374151',
                transition: 'all 0.2s'
              }}
            >
              {dept} {selectedDepartments.includes(dept) && '✓'}
            </button>
          ))}
        </div>
      </div>

      {/* Salary Range */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <span style={{
            fontSize: '14px',
            fontWeight: '600',
            color: darkMode ? '#d1d5db' : '#374151'
          }}>
            💰 Salary Range
          </span>
          <span style={{
            fontSize: '14px',
            fontWeight: '600',
            color: '#3b82f6'
          }}>
            ${salaryRange[0].toLocaleString()} - ${salaryRange[1].toLocaleString()}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            type="range"
            min="50000"
            max="200000"
            step="5000"
            value={salaryRange[0]}
            onChange={(e) => setSalaryRange([parseInt(e.target.value), salaryRange[1]])}
            style={{ flex: 1 }}
          />
          <input
            type="range"
            min="50000"
            max="200000"
            step="5000"
            value={salaryRange[1]}
            onChange={(e) => setSalaryRange([salaryRange[0], parseInt(e.target.value)])}
            style={{ flex: 1 }}
          />
        </div>
      </div>

      {/* Performance Rating */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '12px'
        }}>
          <span style={{
            fontSize: '14px',
            fontWeight: '600',
            color: darkMode ? '#d1d5db' : '#374151'
          }}>
            ⭐ Min Performance
          </span>
          <span style={{
            fontSize: '14px',
            fontWeight: '600',
            color: '#f59e0b'
          }}>
            {minRating.toFixed(1)} / 5.0
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={minRating}
          onChange={(e) => setMinRating(parseFloat(e.target.value))}
          style={{ width: '100%' }}
        />
      </div>
    </div>

    {/* Analytics Panel */}
    {showAnalytics && (
      <div style={{
        backgroundColor: darkMode ? '#1f2937' : 'white',
        padding: '24px',
        borderRadius: '12px',
        marginBottom: '24px',
        boxShadow: darkMode 
          ? '0 4px 6px -1px rgb(0 0 0 / 0.3)'
          : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        border: darkMode ? '1px solid #374151' : 'none'
      }}>
        <h3 style={{
          margin: '0 0 20px 0',
          fontSize: '18px',
          fontWeight: '700',
          color: darkMode ? '#f9fafb' : '#111827'
        }}>
          📈 Department Analytics
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px'
        }}>
          {departments.map(dept => {
            const deptEmployees = filteredData.filter(e => e.department === dept);
            const avgSalary = deptEmployees.length > 0
              ? Math.round(deptEmployees.reduce((acc, e) => acc + e.salary, 0) / deptEmployees.length)
              : 0;
            const avgRating = deptEmployees.length > 0
              ? (deptEmployees.reduce((acc, e) => acc + e.performanceRating, 0) / deptEmployees.length).toFixed(1)
              : 0;

            return (
              <div key={dept} style={{
                padding: '20px',
                backgroundColor: darkMode ? '#111827' : '#f9fafb',
                borderRadius: '8px',
                border: darkMode ? '1px solid #374151' : '1px solid #e5e7eb'
              }}>
                <div style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  marginBottom: '16px',
                  color: darkMode ? '#f9fafb' : '#111827'
                }}>
                  {dept}
                </div>
                <div style={{
                  fontSize: '14px',
                  color: darkMode ? '#9ca3af' : '#6b7280',
                  marginBottom: '8px'
                }}>
                  👥 Employees: <strong style={{ color: darkMode ? '#f9fafb' : '#111827' }}>{deptEmployees.length}</strong>
                </div>
                <div style={{
                  fontSize: '14px',
                  color: darkMode ? '#9ca3af' : '#6b7280',
                  marginBottom: '8px'
                }}>
                  💰 Avg Salary: <strong style={{ color: darkMode ? '#f9fafb' : '#111827' }}>${(avgSalary/1000).toFixed(0)}K</strong>
                </div>
                <div style={{
                  fontSize: '14px',
                  color: darkMode ? '#9ca3af' : '#6b7280'
                }}>
                  ⭐ Avg Rating: <strong style={{ color: darkMode ? '#f9fafb' : '#111827' }}>{avgRating}</strong>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )}

    {/* Selected Rows Banner */}
    {selectedRows.length > 0 && (
      <div style={{
        backgroundColor: '#dbeafe',
        padding: '16px 20px',
        borderRadius: '8px',
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{
          fontSize: '15px',
          fontWeight: '600',
          color: '#1e40af'
        }}>
          {selectedRows.length} employee(s) selected
        </span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{
            padding: '8px 16px',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
            Export Selected
          </button>
          <button 
            onClick={() => {
              setSelectedRows([]);
              if (window.gridApi) window.gridApi.deselectAll();
            }}
            style={{
              padding: '8px 16px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Clear
          </button>
        </div>
      </div>
    )}

    {/* Data Grid */}
    <div style={{
      backgroundColor: darkMode ? '#1f2937' : 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: darkMode 
        ? '0 4px 6px -1px rgb(0 0 0 / 0.3)'
        : '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      border: darkMode ? '1px solid #374151' : 'none'
    }}>
      <div style={{
        padding: '20px 24px',
        borderBottom: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '16px',
          fontWeight: '700',
          color: darkMode ? '#f9fafb' : '#111827'
        }}>
          📋 Employee Data ({filteredData.length} records)
        </h3>
        <button
          onClick={onExportCSV}
          style={{
            padding: '10px 20px',
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#059669'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#10b981'}
        >
          📥 Export CSV
        </button>
      </div>
      <div
        className="ag-theme-quartz"
        style={{
          height: '600px',
          width: '100%'
        }}
      >
        <AgGridReact
          rowData={filteredData}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          {...gridOptions}
          onGridReady={onGridReady}
          onSelectionChanged={onSelectionChanged}
          onCellValueChanged={onCellValueChanged}
          rowHeight={50}
          headerHeight={50}
        />
      </div>
    </div>
  </div>

  {/* Employee Detail Modal */}
  {showModal && selectedEmployee && (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}
    onClick={() => setShowModal(false)}
    >
      <div style={{
        backgroundColor: darkMode ? '#1f2937' : 'white',
        borderRadius: '16px',
        padding: '32px',
        maxWidth: '600px',
        width: '100%',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.3)'
      }}
      onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'start',
          marginBottom: '24px'
        }}>
          <div>
            <h2 style={{
              margin: 0,
              fontSize: '28px',
              fontWeight: '800',
              color: darkMode ? '#f9fafb' : '#111827'
            }}>
              {selectedEmployee.firstName} {selectedEmployee.lastName}
            </h2>
            <p style={{
              margin: '4px 0 0 0',
              fontSize: '16px',
              color: darkMode ? '#9ca3af' : '#6b7280'
            }}>
              {selectedEmployee.position}
            </p>
          </div>
          <button
            onClick={() => setShowModal(false)}
            style={{
              padding: '8px 12px',
              backgroundColor: darkMode ? '#374151' : '#f3f4f6',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '18px'
            }}
          >
            ✕
          </button>
        </div>

        <div style={{
          display: 'grid',
          gap: '16px'
        }}>
          {[
            { label: '📧 Email', value: selectedEmployee.email },
            { label: '🏢 Department', value: selectedEmployee.department },
            { label: '📍 Location', value: selectedEmployee.location },
            { label: '💰 Salary', value: `$${selectedEmployee.salary.toLocaleString()}` },
            { label: '🎂 Age', value: selectedEmployee.age },
            { label: '📅 Hire Date', value: new Date(selectedEmployee.hireDate).toLocaleDateString() },
            { label: '⭐ Performance', value: selectedEmployee.performanceRating },
            { label: '🎯 Projects', value: selectedEmployee.projectsCompleted },
            { label: '👤 Manager', value: selectedEmployee.manager || 'N/A' },
            { label: '📊 Status', value: selectedEmployee.isActive ? 'Active' : 'Inactive' }
          ].map((item, idx) => (
            <div key={idx} style={{
              padding: '16px',
              backgroundColor: darkMode ? '#111827' : '#f9fafb',
              borderRadius: '8px'
            }}>
              <div style={{
                fontSize: '13px',
                color: darkMode ? '#9ca3af' : '#6b7280',
                marginBottom: '4px'
              }}>
                {item.label}
              </div>
              <div style={{
                fontSize: '16px',
                fontWeight: '600',
                color: darkMode ? '#f9fafb' : '#111827'
              }}>
                {item.value}
              </div>
            </div>
          ))}

          <div style={{
            padding: '16px',
            backgroundColor: darkMode ? '#111827' : '#f9fafb',
            borderRadius: '8px'
          }}>
            <div style={{
              fontSize: '13px',
              color: darkMode ? '#9ca3af' : '#6b7280',
              marginBottom: '8px'
            }}>
              💼 Skills
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {selectedEmployee.skills.map((skill, idx) => (
                <span key={idx} style={{
                  padding: '6px 12px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: '600'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
  );
};
export default EmployeeDashboard;