import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { User, Users, Calendar, Mic, Activity, LogOut } from 'lucide-react';
// We will create these sub-components next
import PatientList from './PatientList';
import Appointments from './Appointments';
import AIMode from './AIMode';

// Dummy implementation for now to avoid import errors before they exist
const DummyComponent = ({ title }) => <div style={{ padding: '20px' }}><h2>{title}</h2></div>;

const DoctorDashboard = () => {
    const navigate = useNavigate();
    const [status, setStatus] = useState('Available');

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden', background: '#F5F5F5' }}>

            {/* Sidebar */}
            <div style={{
                width: '250px',
                background: '#fff',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
                boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
                zIndex: 10
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#C1AE8F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User color="white" />
                    </div>
                    <div>
                        <h4 style={{ margin: 0 }}>Dr. Smith</h4>
                        <span style={{ fontSize: '0.8rem', color: 'green' }}>{status}</span>
                    </div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                    <NavItem icon={Users} label="My Patients" onClick={() => navigate('/doctor/dashboard')} active />
                    <NavItem icon={Calendar} label="Appointments" onClick={() => navigate('/doctor/appointments')} />
                    <NavItem icon={Mic} label="AI Insights" onClick={() => navigate('/doctor/ai-mode')} highlight />
                </nav>

                <button style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#666', background: 'none', border: 'none', padding: '10px' }} onClick={() => navigate('/')}>
                    <LogOut size={20} /> Logout
                </button>
            </div>

            {/* Main Content Area */}
            <div style={{ flex: 1, overflowY: 'auto', background: '#C1AE8F', padding: '30px', position: 'relative' }}>
                <Routes>
                    <Route path="/" element={<DummyComponent title="Redirecting..." />} /> {/* Helper redirect */}
                    <Route path="dashboard" element={<PatientList />} />
                    <Route path="appointments" element={<Appointments />} />
                    <Route path="ai-mode" element={<AIMode />} />
                </Routes>
            </div>

        </div>
    );
};

const NavItem = ({ icon: Icon, label, onClick, active, highlight }) => (
    <button
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            borderRadius: '10px',
            background: highlight ? '#84DCC6' : (active ? '#f0f0f0' : 'transparent'),
            color: highlight ? '#fff' : '#333',
            border: 'none',
            fontSize: '1rem',
            textAlign: 'left',
            fontWeight: highlight ? 'bold' : 'normal',
            boxShadow: highlight ? '0 4px 10px rgba(132, 220, 198, 0.4)' : 'none'
        }}
    >
        <Icon size={20} />
        {label}
    </button>
);

export default DoctorDashboard;
