import { useState, useEffect } from 'react';
import { FaEye, FaExternalLinkAlt, FaCopy, FaLink, FaClock, FaCheck } from 'react-icons/fa';
import { getAllUrls } from '../services/api';

const UrlList = ({ newUrl }) => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    fetchUrls();
  }, []);

  useEffect(() => {
    if (newUrl) {
      setUrls((prevUrls) => {
        const exists = prevUrls.some((url) => url.shortCode === newUrl.shortCode);
        if (!exists) {
          return [newUrl, ...prevUrls];
        }
        return prevUrls;
      });
    }
  }, [newUrl]);

  const fetchUrls = async () => {
    try {
      const response = await getAllUrls();
      setUrls(response.data);
    } catch (error) {
      console.error('Failed to fetch URLs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (shortUrl, shortCode) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedId(shortCode);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <p className="text-gray-600">Loading URLs...</p>
          </div>
        </div>
      </div>
    );
  }

  if (urls.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center">
            <FaLink className="mx-auto text-gray-400 text-5xl mb-4" />
            <p className="text-gray-600 text-lg">No shortened URLs yet.</p>
            <p className="text-gray-500 text-sm mt-2">Create your first one above!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-8 text-white">
      <div className="bg-gray-900 rounded-xl shadow-lg p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">Recent URLs</h3>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-400 rounded-full text-sm font-semibold">
            {urls.length} {urls.length === 1 ? 'URL' : 'URLs'}
          </span>
        </div>

        <div className="space-y-4">
          {urls.map((url, index) => (
            <div
              key={url.shortCode}
              className="border-2 border-gray-200 rounded-lg p-4 hover:border-yellow-300 hover:shadow-md transition duration-200 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
        
                <div className="flex-1 min-w-0 space-y-2">
          
                  <div className="flex items-start space-x-2">
                    <FaLink className="text-gray-400 mt-1 flex-shrink-0" />
                    <p className="text-sm text-gray-200 break-all">{url.originalUrl}</p>
                  </div>

        
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-semibold text-lg block truncate"
                  >
                    {url.shortUrl}
                  </a>

       
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <FaClock />
                    <span>Created: {new Date(url.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 sm:ml-4">
                
                  <div className="flex items-center space-x-2 px-3 py-2 bg-yellow-100 rounded-lg">
                    <FaEye className="text-yellow-400" />
                    <span className="font-semibold text-yellow-400">{url.visits}</span>
                  </div>

                  <button
                    onClick={() => handleCopy(url.shortUrl, url.shortCode)}
                    className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition duration-200 group"
                    title="Copy to clipboard"
                  >
                    {copiedId === url.shortCode ? (
                      <FaCheck className="text-green-600" />
                    ) : (
                      <FaCopy className="text-gray-600 group-hover:text-gray-800" />
                    )}
                  </button>

               
                  <a
                    href={url.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition duration-200 group"
                    title="Open in new tab"
                  >
                    <FaExternalLinkAlt className="text-gray-600 group-hover:text-gray-800" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UrlList;