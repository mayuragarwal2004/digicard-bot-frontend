import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

interface DigiCardData {
  id: string;
  name?: string;
  businessName?: string;
  businessAddress?: string;
  companyStartDate?: string;
  websiteUrl?: string;
  additionalPhone?: string;
  companyDescription?: string;
  businessNature?: string;
  specialities?: string;
  products?: string;
  user: {
    phoneNumber: string;
  };
}

const DigiCardView: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const [cardData, setCardData] = useState<DigiCardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCardData = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/digicard/${userId}`);
        setCardData(response.data);
      } catch (err) {
        setError('Digital card not found or error loading data');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchCardData();
    }
  }, [userId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xl">
        <div>Loading digital card... 🎴</div>
      </div>
    );
  }

  if (error || !cardData) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white text-center px-5">
        <h2 className="mb-5 text-3xl font-bold">Card Not Found 😔</h2>
        <p className="text-lg opacity-80 mb-2">Sorry, we couldn't find this digital business card.</p>
        <p className="text-lg opacity-80">Please check the link and try again.</p>
      </div>
    );
  }

  const formatPhoneForWhatsApp = (phone: string) => {
    return phone.replace(/[^\d]/g, '');
  };

  return (
    <div className="min-h-screen max-h-[calc(100vh-4rem)] bg-gradient-to-br from-blue-500 to-purple-600 p-5 flex justify-center items-start overflow-x-scroll">
      <div className="bg-white rounded-2xl p-10 max-w-lg w-full shadow-2xl text-center relative my-5 box-border md:p-7 md:my-2.5">
        {/* Card Header */}
        <div className="bg-gradient-to-br from-whatsapp-green to-whatsapp-dark -mx-10 -mt-10 mb-7 px-10 py-7 text-white relative rounded-t-2xl">
          <h1 className="m-0 mb-1 text-3xl font-bold">{cardData.name || 'Business Professional'}</h1>
          <h2 className="m-0 text-xl opacity-90 font-light">{cardData.businessName || 'Business Name'}</h2>
          
          {/* Arrow decoration */}
          <div className="absolute -bottom-2.5 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-2.5 border-l-transparent border-r-transparent border-t-whatsapp-dark"></div>
        </div>

        {/* Info Section */}
        <div className="my-6 text-left">
          {cardData.businessAddress && (
            <div className="flex items-center my-4 p-2.5 bg-gray-50 rounded-lg border-l-4 border-whatsapp-green">
              <span className="text-xl mr-3 min-w-[25px]">📍</span>
              <div className="flex-1">
                <strong className="block text-sm text-gray-600 mb-1">Address</strong>
                <span className="text-base text-gray-800 leading-relaxed">{cardData.businessAddress}</span>
              </div>
            </div>
          )}

          <div className="flex items-center my-4 p-2.5 bg-gray-50 rounded-lg border-l-4 border-whatsapp-green">
            <span className="text-xl mr-3 min-w-[25px]">📱</span>
            <div className="flex-1">
              <strong className="block text-sm text-gray-600 mb-1">Phone</strong>
              <span className="text-base text-gray-800 leading-relaxed">{cardData.user.phoneNumber}</span>
            </div>
          </div>

          {cardData.additionalPhone && (
            <div className="flex items-center my-4 p-2.5 bg-gray-50 rounded-lg border-l-4 border-whatsapp-green">
              <span className="text-xl mr-3 min-w-[25px]">☎️</span>
              <div className="flex-1">
                <strong className="block text-sm text-gray-600 mb-1">Additional Phone</strong>
                <span className="text-base text-gray-800 leading-relaxed">{cardData.additionalPhone}</span>
              </div>
            </div>
          )}

          {cardData.websiteUrl && (
            <div className="flex items-center my-4 p-2.5 bg-gray-50 rounded-lg border-l-4 border-whatsapp-green">
              <span className="text-xl mr-3 min-w-[25px]">🌐</span>
              <div className="flex-1">
                <strong className="block text-sm text-gray-600 mb-1">Website</strong>
                <span className="text-base text-gray-800 leading-relaxed">
                  <a 
                    href={cardData.websiteUrl.startsWith('http') ? cardData.websiteUrl : `https://${cardData.websiteUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-whatsapp-green no-underline hover:underline"
                  >
                    {cardData.websiteUrl}
                  </a>
                </span>
              </div>
            </div>
          )}

          {cardData.businessNature && (
            <div className="flex items-center my-4 p-2.5 bg-gray-50 rounded-lg border-l-4 border-whatsapp-green">
              <span className="text-xl mr-3 min-w-[25px]">🏢</span>
              <div className="flex-1">
                <strong className="block text-sm text-gray-600 mb-1">Business Type</strong>
                <span className="text-base text-gray-800 leading-relaxed">{cardData.businessNature}</span>
              </div>
            </div>
          )}

          {cardData.companyStartDate && (
            <div className="flex items-center my-4 p-2.5 bg-gray-50 rounded-lg border-l-4 border-whatsapp-green">
              <span className="text-xl mr-3 min-w-[25px]">📅</span>
              <div className="flex-1">
                <strong className="block text-sm text-gray-600 mb-1">Established</strong>
                <span className="text-base text-gray-800 leading-relaxed">{cardData.companyStartDate}</span>
              </div>
            </div>
          )}
        </div>

        {/* Description Sections */}
        {cardData.companyDescription && (
          <div className="bg-gray-50 p-5 rounded-lg my-5 border-l-4 border-whatsapp-green text-left">
            <h3 className="m-0 mb-2.5 text-whatsapp-green text-lg font-semibold">About Our Business</h3>
            <p className="m-0 leading-relaxed text-gray-700">{cardData.companyDescription}</p>
          </div>
        )}

        {cardData.specialities && (
          <div className="bg-gray-50 p-5 rounded-lg my-5 border-l-4 border-whatsapp-green text-left">
            <h3 className="m-0 mb-2.5 text-whatsapp-green text-lg font-semibold">Our Specialties</h3>
            <p className="m-0 leading-relaxed text-gray-700">{cardData.specialities}</p>
          </div>
        )}

        {cardData.products && (
          <div className="bg-gray-50 p-5 rounded-lg my-5 border-l-4 border-whatsapp-green text-left">
            <h3 className="m-0 mb-2.5 text-whatsapp-green text-lg font-semibold">Products & Services</h3>
            <p className="m-0 leading-relaxed text-gray-700">{cardData.products}</p>
          </div>
        )}

        {/* Contact Buttons */}
        <div className="flex gap-2.5 mt-7 flex-wrap justify-center">
          <a 
            href={`https://wa.me/${formatPhoneForWhatsApp(cardData.user.phoneNumber)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 bg-whatsapp-green text-white no-underline rounded-full font-medium transition-all duration-300 hover:bg-whatsapp-dark hover:-translate-y-0.5"
          >
            💬 WhatsApp
          </a>
          
          <a 
            href={`tel:${cardData.user.phoneNumber}`}
            className="flex items-center gap-2 px-5 py-3 bg-whatsapp-green text-white no-underline rounded-full font-medium transition-all duration-300 hover:bg-whatsapp-dark hover:-translate-y-0.5"
          >
            📞 Call
          </a>
          
          {cardData.websiteUrl && (
            <a 
              href={cardData.websiteUrl.startsWith('http') ? cardData.websiteUrl : `https://${cardData.websiteUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 bg-whatsapp-green text-white no-underline rounded-full font-medium transition-all duration-300 hover:bg-whatsapp-dark hover:-translate-y-0.5"
            >
              🌐 Visit Website
            </a>
          )}
        </div>

        {/* Powered By */}
        <div className="mt-7 pt-5 border-t border-gray-200 text-gray-600 text-sm">
          Powered by <strong className="text-whatsapp-green">MyDigiCard</strong> 🚀
        </div>
      </div>
    </div>
  );
};

export default DigiCardView;