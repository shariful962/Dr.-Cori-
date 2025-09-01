import React, { useState } from "react";
import { HiMenu } from "react-icons/hi";
import Icons from "../../assets/image";
import { useNavigate } from "react-router";




const Header = ({ setSidebarOpen }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("Dr. Cori");
  const [email, setEmail] = useState("cori789@gmail.com");
  const [profileImage, setProfileImage] = useState(Icons.profilePic);





  

  // // handle logout function
  // const handleLogut = () => {
  //   // logic here
  //   navigate("/signin");
  // };



  return (
    <div className="border-b border-gray-300 bg-White font-Poppins fixed top-0 left-0 md:left-64 py-2 right-0 h-[90px] px-4 flex items-center z-40">
      <div className="flex items-center justify-between w-full">
        {/* Hamburger icon on mobile only */}
        <div
          className="md:hidden mr-4 flex items-center justify-center bg-Primary text-bg w-10 h-10 rounded-full"
          onClick={() => setSidebarOpen(true)}
          aria-label="Toggle Sidebar"
        >
          <HiMenu size={22} className="text-white" />
        </div>

        {/* Right Side: Profile Info */}
        <div
          
          className="ml-auto flex items-center gap-2 relative"
        >
          <div
            className="flex items-center gap-4 ml-auto p-2 relative"
            
          >
            <div className="relative ">
              <img
                src={profileImage}
                alt="user profile"
                className="h-12 w-12 rounded-full object-cover"
              />
            </div>
            {/* profile section  */}
            <div className="hidden md:block">
              <h1 className="text-[1.25rem] font-semibold text-textClr leading-[100%]">
                {name}
              </h1>
              <p className="text-[1rem] text-stroke">{email}</p>
            </div>
          
           
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
