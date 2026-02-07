import React from 'react';
import { Mic, Watch, Phone, MoreHorizontal } from 'lucide-react';

const PatientDashboard = () => {
    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            background: '#E7DDDD',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            {/* Top Right Watch Login Area */}
            <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
                <div style={{ background: '#333', padding: '10px', borderRadius: '50%', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                    <Watch color="white" size={24} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>Watch Login</span>
            </div>

            {/* Center AI Voice Bot */}
            <div style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: '#fff',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                position: 'relative',
                animation: 'pulse 2s infinite'
            }}>
                <div style={{
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: '#84DCC6',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <Mic size={60} color="white" />
                </div>

                {/* Visual indicator that it's "Active" */}
                <div style={{ position: 'absolute', bottom: '-40px', color: '#666', fontWeight: 'bold' }}>
                    Listening...
                </div>
            </div>

            {/* Bottom Menu / SOS */}
            <div style={{ position: 'absolute', bottom: '30px', width: '90%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button style={{ background: 'none', border: 'none' }}><MoreHorizontal size={30} color="#666" /></button>

                {/* SOS Button */}
                <button style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    background: '#ff4d4d',
                    border: '4px solid #fff',
                    boxShadow: '0 4px 15px rgba(255, 77, 77, 0.4)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1.2rem'
                }}>
                    SOS
                </button>
            </div>

            {/* Simple CSS animation style injection for this component */}
            <style>{`
                @keyframes pulse {
                    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(132, 220, 198, 0.7); }
                    70% { transform: scale(1.05); box-shadow: 0 0 0 20px rgba(132, 220, 198, 0); }
                    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(132, 220, 198, 0); }
                }
            `}</style>

        </div>
    );
};

export default PatientDashboard;
