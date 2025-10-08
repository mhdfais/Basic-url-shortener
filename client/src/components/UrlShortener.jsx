import React, { useState } from 'react';
import { FaLink, FaCopy, FaExternalLinkAlt, FaCheck, FaSpinner } from 'react-icons/fa';
import { shortenUrl } from '../services/api';
import toast from 'react-hot-toast';

const UrlShortener = ({ onUrlShortened }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortenedData, setShortenedData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShortenedData(null);
    
    if (!originalUrl.trim()) {
      toast.error('please enter a url')
      return;
    }

    setLoading(true);

    try {
      const response = await shortenUrl(originalUrl);
      setShortenedData(response.data);
      onUrlShortened(response.data);
      setOriginalUrl('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to shorten URL. Please try again.')
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (shortenedData?.shortUrl) {
      navigator.clipboard.writeText(shortenedData.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenUrl = () => {
    if (shortenedData?.shortUrl) {
      window.open(shortenedData.shortUrl, '_blank');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-white">
      <div className="bg-gray-900 rounded-xl shadow-lg p-6 sm:p-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <FaLink className="text-blue-600 text-2xl" />
          </div>
          <div className=''>
            <h2 className="text-2xl sm:text-3xl font-bold">Shorten Your URL</h2>
            <p className="text-sm mt-1 text-gray-400">Transform long URLs into short, shareable links</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="url-input" className="block text-sm font-medium  mb-2">
              Enter your long URL
            </label>
            <input
              id="url-input"
              type="url"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="https://example.com/url123"
              className="w-full px-4 py-3 border-2 border-gray-500 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition duration-200 outline-none"
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center space-x-2 disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
          >
            {loading ? (
              <>
                <FaSpinner className="animate-spin" />
                <span>Shortening...</span>
              </>
            ) : (
              <>
                <FaLink />
                <span>Shorten URL</span>
              </>
            )}
          </button>
        </form>

        {shortenedData && (
          <div className="mt-6 p-6 border-2 border-gray-500 rounded-xl animate-slide-up">
         
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-2 bg-green-500 rounded-full">
                <FaCheck className="text-white text-sm" />
              </div>
              <h3 className="text-lg font-semibold text-white">URL Shortened Successfully!</h3>
            </div>

            <div className="bg- rounded-lg p-4 mb-4 border border-green-200">
              <div className="flex items-center justify-between space-x-4">
                <div className="flex-1 min-w-0">
                  <span className="block text-xs font-medium text-gray-500 mb-1">Short URL</span>
                  <a
                    href={shortenedData.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-semibold text-lg truncate block"
                  >
                    {shortenedData.shortUrl}
                  </a>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopy}
                    className="p-3 rounded-lg transition duration-200 group"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <FaCheck className="text-green-600" />
                    ) : (
                      <FaCopy className="text-gray-600 group-hover:text-gray-700" />
                    )}
                  </button>
                  <button
                    onClick={handleOpenUrl}
                    className="p-3 rounded-lg transition duration-200 group"
                    title="Open in new tab"
                  >
                    <FaExternalLinkAlt className="text-gray-600 group-hover:text-gray-700" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg p-3 border border-green-200">
                <span className="text-xs font-medium text-gray-500 block mb-1">Total Visits</span>
                <span className="text-2xl font-bold text-white">{shortenedData.visits}</span>
              </div>
              <div className="rounded-lg p-3 border border-green-200">
                <span className="text-xs font-medium text-gray-500 block mb-1">Created</span>
                <span className="text-sm font-semibold text-white">
                  {new Date(shortenedData.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UrlShortener;