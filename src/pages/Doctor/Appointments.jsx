import React from 'react';

const Appointments = () => {
    return (
        <div>
            <h2 style={{ color: '#fff', marginBottom: '20px' }}>Upcoming Appointments</h2>
            <div style={{ background: '#fff', padding: '20px', borderRadius: '15px' }}>
                <p style={{ color: '#666' }}>No appointments scheduled for today.</p>
            </div>
        </div>
    );
};

export default Appointments;
