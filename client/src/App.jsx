import React, { useState } from "react";
import Navbar from "./components/Navbar";
import UrlShortener from "./components/UrlShortener";
import UrlList from "./components/UrlList";
import { Toaster } from "react-hot-toast";

function App() {
  const [newUrl, setNewUrl] = useState(null);

  const handleUrlShortened = (urlData) => {
    setNewUrl(urlData);
  };

  return (
    <>
      <Toaster position="bottom-right" reverseOrder={false} />
      <div className="min-h-screen bg-gray-800">
        <Navbar />
        <main className="pb-8">
          <UrlShortener onUrlShortened={handleUrlShortened} />
          <UrlList newUrl={newUrl} />
        </main>
      </div>
    </>
  );
}

export default App;
