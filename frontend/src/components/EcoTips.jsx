import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EcoTips.css';

const ecoSections = [
  {
    title: '💡 Daily Habits',
    tips: [
      'Turn off lights, fans, and electronics when not in use.',
      'Use natural light during the day whenever possible.',
      'Unplug chargers and devices — they consume standby power.',
      'Switch to energy-efficient LED or CFL bulbs.'
    ]
  },
  {
    title: '♻️ Waste Reduction',
    tips: [
      'Say no to single-use plastics — carry your own cup, straw, and cutlery.',
      'Compost kitchen waste like vegetable peels, tea leaves, and eggshells.',
      'Donate old clothes, books, and gadgets instead of throwing them away.',
      'Buy second-hand or upcycled products to reduce demand for new resources.'
    ]
  },
  {
    title: '💧 Water Saving',
    tips: [
      'Turn off the tap while brushing your teeth or washing dishes.',
      'Use a broom instead of a hose to clean outdoor areas.',
      'Install low-flow showerheads and dual-flush toilets.',
      'Water your plants early in the morning or evening to reduce evaporation.'
    ]
  },
  {
    title: '🚲 Eco-Friendly Transportation',
    tips: [
      'Walk or bike for short distances — it’s good for health and the planet.',
      'Use public transportation or carpool to reduce emissions.',
      'If buying a vehicle, consider electric or hybrid models.',
      'Combine errands into one trip to reduce fuel use.'
    ]
  },
  {
    title: '🏡 Sustainable Living',
    tips: [
      'Grow herbs or vegetables in your balcony or backyard.',
      'Use natural cleaning products like vinegar and baking soda.',
      'Install solar panels if feasible to generate your own electricity.',
      'Insulate your home to reduce heating and cooling needs.'
    ]
  },
  {
    title: '🌏 Conscious Consumption',
    tips: [
      'Buy from eco-conscious brands that prioritize sustainability.',
      'Choose products with minimal or recyclable packaging.',
      'Eat more plant-based meals — meat production has a high carbon footprint.',
      'Carry your own shopping bags and avoid plastic-wrapped produce.'
    ]
  }
];

const EcoTips = () => {
  const [expandedSection, setExpandedSection] = useState(null);
  const [dailyTip, setDailyTip] = useState('');

  useEffect(() => {
    const allTips = ecoSections.flatMap(section => section.tips);
    const randomTip = allTips[Math.floor(Math.random() * allTips.length)];
    setDailyTip(randomTip);
  }, []);

  const toggleSection = (index) => {
    setExpandedSection(expandedSection === index ? null : index);
  };

  return (
    
      <div className="eco-tips-container">
        <h1>🌿 Eco-Friendly Tips</h1>

        <div className="tip-of-the-day">
          <strong>🌟 Tip of the Day:</strong> {dailyTip}
        </div>

        {ecoSections.map((section, index) => (
          <div key={index} className="eco-section">
            <h2 onClick={() => toggleSection(index)} className="accordion-title">
              {section.title} {expandedSection === index ? '▾' : '▸'}
            </h2>
            {expandedSection === index && (
              <ul>
                {section.tips.map((tip, tipIndex) => (
                  <li key={tipIndex}>{tip}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div className="eco-nav-links">
          <p>Ready to take the next step?</p>
          <Link to="/register" className="eco-btn">Register</Link>
          <Link to="/login" className="eco-btn">Login</Link>
        </div>
      </div>
    
  );
};

export default EcoTips;
