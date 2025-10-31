import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PhoneLogin: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const navigate = useNavigate();

  const handleStartChat = () => {
    if (phoneNumber.trim()) {
      navigate(`/chat/${encodeURIComponent(phoneNumber)}`);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-whatsapp-green to-whatsapp-dark p-5">
      <div className="bg-white p-10 rounded-2xl shadow-2xl max-w-md w-full text-center">
        <h1 className="text-whatsapp-green mb-2.5 text-4xl font-bold">MyDigiCard</h1>
        <p className="text-gray-600 mb-7 text-lg">Create your digital business card with our AI assistant</p>
        
        <ul className="text-left my-5 text-gray-600 list-none">
          <li className="my-2 pl-5 relative before:content-['✓'] before:absolute before:left-0 before:text-whatsapp-green before:font-bold">
            Interactive chatbot experience
          </li>
          <li className="my-2 pl-5 relative before:content-['✓'] before:absolute before:left-0 before:text-whatsapp-green before:font-bold">
            Personalized digital business card
          </li>
          <li className="my-2 pl-5 relative before:content-['✓'] before:absolute before:left-0 before:text-whatsapp-green before:font-bold">
            Easy sharing with a custom link
          </li>
          <li className="my-2 pl-5 relative before:content-['✓'] before:absolute before:left-0 before:text-whatsapp-green before:font-bold">
            Professional presentation
          </li>
        </ul>

        <input
          type="tel"
          placeholder="Enter your phone number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleStartChat()}
          className="w-full p-4 border-2 border-gray-200 rounded-lg text-base mb-5 outline-none transition-colors duration-300 focus:border-whatsapp-green"
        />
        
        <button 
          onClick={handleStartChat}
          disabled={!phoneNumber.trim()}
          className={`
            w-full p-4 text-white border-none rounded-lg text-lg font-bold cursor-pointer transition-colors duration-300
            ${phoneNumber.trim() 
              ? 'bg-whatsapp-green hover:bg-whatsapp-dark' 
              : 'bg-gray-300 cursor-not-allowed'
            }
          `}
        >
          Start Creating My Card 🚀
        </button>
      </div>
    </div>
  );
};

export default PhoneLogin;