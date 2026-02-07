import React from 'react';
import { Video, Activity, Heart, User } from 'lucide-react';

const FamilyDashboard = () => {
    return (
        <div style={{ width: '100vw', height: '100vh', background: '#f5f5f5', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <div style={{ background: '#FF9F9F', padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff' }}>
                <h2>Family Dashboard</h2>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.2)', padding: '5px 15px', borderRadius: '15px' }}>Patient: John Doe</div>
                </div>
            </div>

            <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>

                {/* Patient Info Card */}
                <div style={{ flex: '1 1 300px', background: '#fff', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#333' }}>
                        <User size={20} /> Patient Info
                    </h3>
                    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: '10px', background: '#eee' }}></div>
                        <div>
                            <h4>John Doe</h4>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>Age: 72</p>
                            <p style={{ color: '#666', fontSize: '0.9rem' }}>Diagnosis: Early Stage</p>
                        </div>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        <h5>Current Status</h5>
                        <div style={{ background: '#e6fffa', color: '#00b386', padding: '10px', borderRadius: '10px', marginTop: '5px' }}>
                            Stable - Resting
                        </div>
                    </div>
                </div>

                {/* Live Feed / Episodes */}
                <div style={{ flex: '1 1 400px', background: '#fff', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#333' }}>
                        <Video size={20} /> Recent Episodes
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{ aspectRatio: '16/9', background: '#333', borderRadius: '10px', position: 'relative', cursor: 'pointer' }}>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(255,255,255,0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                        <div style={{ width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '10px solid white' }}></div>
                                    </div>
                                </div>
                                <span style={{ position: 'absolute', bottom: '5px', right: '5px', color: 'white', fontSize: '0.7rem', background: 'black', padding: '2px 4px', borderRadius: '4px' }}>10:3{i} AM</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* AI Insights Shared with Family */}
                <div style={{ flex: '1 1 300px', background: '#fff', borderRadius: '20px', padding: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', color: '#333' }}>
                        <Activity size={20} /> Today's Highlights
                    </h3>
                    <ul style={{ paddingLeft: '20px', color: '#555', lineHeight: '1.6' }}>
                        <li>Morning routine completed successfully.</li>
                        <li>Engaged in 15 mins of conversation.</li>
                        <li>Mood: Positive</li>
                    </ul>
                </div>

            </div>
        </div>
    );
};

export default FamilyDashboard;
