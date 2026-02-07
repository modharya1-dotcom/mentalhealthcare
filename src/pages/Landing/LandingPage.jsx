import React from 'react';
import { useNavigate } from 'react-router-dom';
import HumanParticles from '../../components/HumanParticles';
import { User, LogIn, UserPlus } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#E7DDDD' }}>

            {/* Particle Background */}
            <HumanParticles />

            {/* Main Content Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
                pointerEvents: 'none' // Allow clicking through to particles if interactive
            }}>

                {/* Central visual or Text could go here */}
                <h1 style={{
                    fontSize: '3rem',
                    color: '#333',
                    marginBottom: '2rem',
                    textAlign: 'center',
                    pointerEvents: 'auto'
                }}>
                    Alzheimer's Care Companion
                </h1>

                {/* Auth Buttons Container */}
                <div style={{
                    display: 'flex',
                    gap: '20px',
                    marginTop: '40px',
                    pointerEvents: 'auto'
                }}>

                    <button
                        onClick={() => navigate('/login')}
                        style={{
                            padding: '15px 30px',
                            fontSize: '1.2rem',
                            borderRadius: '30px',
                            border: 'none',
                            background: '#84DCC6',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                            transition: 'transform 0.2s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <LogIn size={20} />
                        Sign In
                    </button>

                    <button
                        onClick={() => navigate('/role-selection')}
                        style={{
                            padding: '15px 30px',
                            fontSize: '1.2rem',
                            borderRadius: '30px',
                            border: 'none',
                            background: '#fff',
                            color: '#333',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                            transition: 'transform 0.2s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <UserPlus size={20} />
                        Sign Up
                    </button>

                </div>

            </div>
        </div>
    );
};

export default LandingPage;
