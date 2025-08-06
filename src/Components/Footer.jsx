import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center w-full h-[300px] mt-20">
      <p className="text-7xl">&copy; 2025 My React App. All rights reserved.</p>
      <div className="mt-2">
        <a href="/privacy" className="mx-2 hover:text-gray-400 text-4xl">Privacy Policy</a>|
        <a href="/terms" className="mx-2 hover:text-gray-400">Terms</a>
      </div>
    </footer>
  );
}

export default Footer;
