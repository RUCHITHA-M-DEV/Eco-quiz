import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css'


const Dashboard = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchCategories = async () => {
      const res = await axios.get('http://localhost:5000/categories', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setCategories(res.data);
    };

    fetchCategories();
  }, [token, navigate]);

  const handlecategoryClick = (category) => {
    navigate(`/quiz/${category}`);
  };

  return (
    <div className='dashboard'>
      <h1 className='title'>Quiz Categories</h1>
      <div className='category-grid'>
        {categories.map((category) => (
          <div className='category-card' key={category} onClick={() => handlecategoryClick(category)}>
            <h2 className='category-name'>{category}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
