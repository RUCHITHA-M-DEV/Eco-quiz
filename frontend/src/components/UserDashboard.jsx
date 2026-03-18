import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserDashboard.css';

const UserDashboard = () => {
    const [progress, setProgress] = useState([]);

    useEffect(() => {
        const fetchProgress = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await axios.get('http://localhost:5000/progress', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setProgress(res.data);
            } catch (err) {
                console.error('Failed to fetch progress:', err);
            }
        };

        fetchProgress();
    }, []);

    return (
        <div className="dashboard-container">
            <h2>User Dashboard</h2>
            {progress.length === 0 ? (
                <p>No quiz progress found.</p>
            ) : (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Correct</th>
                            <th>Wrong</th>
                            <th>Progress (%)</th>
                            <th>Accuracy (%)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {progress.map((item, index) => (
                            <tr key={index}>
                                <td>{item.category}</td>
                                <td>{item.correctAnswers}</td>
                                <td>{item.wrongAnswers}</td>
                                <td>{item.progressPercent}</td>
                                <td>{item.accuracyPercent}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default UserDashboard;
