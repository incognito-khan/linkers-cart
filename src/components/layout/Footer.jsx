import {
    FaInstagram,
    FaFacebookF,
    FaPinterestP,
    FaLinkedinIn,
    FaTwitter,
  } from 'react-icons/fa';
  import { MdHeadsetMic } from 'react-icons/md';
  
  export default function Footer() {
    return (
      <footer className="bg-white px-6 md:px-16 py-12">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row justify-between gap-10">
          {/* Left Column */}
          <div className="flex-1 min-w-[350px]">
            <div className="flex items-start gap-4">
              <MdHeadsetMic className="text-[#7765FF] text-5xl" />
              <div>
                <p className="text-base text-gray-600">Got questions? Call us 24/7!</p>
                <p className="text-lg font-bold">
                  (800) 345–8588, (800) 333–8888
                </p>
              </div>
            </div>
            <p className="mt-4 text-base text-gray-800">
              561 Wellington Road, Street 32, San Francisco
            </p>
            <p className="text-sm text-gray-800 mt-1">support@example.com</p>
  
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <SocialIcon icon={<FaTwitter />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaFacebookF />} />
              <SocialIcon icon={<FaPinterestP />} />
              <SocialIcon icon={<FaLinkedinIn />} />
            </div>
          </div>
  
          {/* Links Columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-base flex-[2]">
            <div>
              <h4 className="text-black text-xl font-semibold mb-3">Find In Fast</h4>
              <ul className="space-y-5 text-gray-700">
                <li>Fashion</li>
                <li>Electronics</li>
                <li>Furniture</li>
                <li>Mom & Baby</li>
                <li>Health & Beauty</li>
                <li>Car & Motorbike</li>
              </ul>
            </div>
            <div>
              <h4 className="text-black text-xl  font-semibold mb-3">Information</h4>
              <ul className="space-y-5 text-gray-700">
                <li>About Us</li>
                <li>Contact Us</li>
                <li>All Collections</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
            <div>
              <h4 className="text-black text-xl  font-semibold mb-3">Extras</h4>
              <ul className="space-y-5 text-gray-700">
                <li>Contact Us</li>
                <li>Wishlist</li>
                <li>Shopping Cart</li>
                <li>Returns</li>
                <li>About Us</li>
                <li>FAQs</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    );
  }
  
  // SocialIcon component for circle icons
  const SocialIcon = ({ icon }) => (
    <div className="w-10 h-10 bg-gray-100 hover:bg-[#7765FF] hover:text-white rounded-full flex items-center justify-center text-black cursor-pointer transition">
      {icon}
    </div>
  );
  