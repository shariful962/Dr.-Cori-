import React, { useEffect, useRef, useState } from "react";
import { HiMenu } from "react-icons/hi";
import Icons from "../../assets/image";
import { IoChevronDown } from "react-icons/io5";
import { IoNotificationsOutline } from "react-icons/io5";
import { useNavigate } from "react-router";
import { CiEdit } from "react-icons/ci";
import { LuLogOut } from "react-icons/lu";
import { AnimatePresence, motion } from "framer-motion";
import { FaCamera } from "react-icons/fa";

const Header = ({ setSidebarOpen }) => {
  const navigate = useNavigate();
  const [name, setName] = useState("Dr. Cori");
  const [email, setEmail] = useState("cori789@gmail.com");
  const [profileImage, setProfileImage] = useState(Icons.profilePic);
  const [profileToggle, setProfileToggle] = useState(false);
  const [editModal, setEditModal] = useState(false);

  const profileRef = useRef(false);

  // profile modal close when click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileToggle(false);
        setEditModal(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // handle logout function
  const handleLogut = () => {
    // logic here
    navigate("/signin");
  };

  // handle image upload for modal
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="font-Roboto fixed top-0 left-0 md:left-[294px] py-2 right-0 h-[80px] md:h-[90px] bg-white px-4 flex items-center z-40 border-b border-gray-200">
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
        <div className="ml-auto flex items-center gap-2 relative">
          <div
            ref={profileRef}
            className="flex items-center gap-4 ml-auto md:border md:border-[#B0B3B8] rounded-[10px] p-2 relative"
          >
            <div className="relative ">
              <img
                src={profileImage}
                alt="user profile"
                className="h-12 w-12 rounded-full object-cover"
              />

              {/* profile dropdown icon for mobile  */}
              <div className="flex items-center justify-center md:hidden  w-4.5 h-4.5 bg-gray-200 rounded-full absolute bottom-0 -right-1">
                <IoChevronDown
                  size={14}
                  onClick={() => {
                    setProfileToggle(!profileToggle);
                    setEditModal(false);
                  }}
                />
              </div>
            </div>
            {/* profile section  */}
            <div className="hidden md:block">
              <h1 className="text-[1.25rem] font-semibold text-textClr leading-[100%]">
                {name}
              </h1>
              <p className="text-[1rem] text-stroke">{email}</p>
            </div>
            {/* profile dropdown icon for desktop  */}
            <span className="hidden md:block cursor-pointer">
              <IoChevronDown
                size={22}
                onClick={() => {
                  setProfileToggle(!profileToggle);
                  setEditModal(false);
                }}
              />{" "}
            </span>
            {/* profile modal section  */}
            <AnimatePresence>
              {profileToggle && !editModal && (
                <motion.div
                  className="absolute flex items-center justify-center right-0 top-[100%] w-72 md:w-full h-44 bg-white rounded-xl shadow-lg border border-gray-200 p-3 z-50"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="flex flex-col gap-3 justify-center items-center">
                    {/* edit button  */}
                    <button
                      className="w-[200px] flex items-center justify-center gap-x-4 border border-Primary/35 px-4 py-1.5 rounded-md cursor-pointer transition-all text-Primary hover:bg-Primary duration-300 hover:text-white"
                      onClick={() => {
                        setEditModal(true);
                        setProfileToggle(false);
                      }}
                    >
                      <CiEdit size={22} /> Edit Profile
                    </button>
                    {/* logout button  */}
                    <button
                      className="w-[200px] flex items-center justify-center gap-x-4 border border-red-200 px-4 py-1.5 rounded-md cursor-pointer transition-all text-red-500 hover:bg-red-500 duration-300 hover:text-white"
                      onClick={handleLogut}
                    >
                      <LuLogOut size={22} /> Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {/* edit profile modal */}
            <AnimatePresence>
              {editModal && (
                <motion.div
                  className="absolute right-0 top-[100%] w-72 md:w-full bg-white rounded-xl shadow-lg border border-gray-200 p-4 z-60"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="flex flex-col items-center gap-3">
                    {/* profile image  */}
                    <div className="relative">
                      <img
                        src={profileImage}
                        alt="Profile picture"
                        className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
                      />
                      <label
                        htmlFor="imageUpload"
                        className="absolute bottom-0 right-[calc(50%-40px)] bg-white p-2 rounded-full"
                      >
                        <FaCamera size={22} className="text-gray-600" />
                      </label>
                      <input
                        type="file"
                        id="imageUpload"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                      />
                    </div>
                    {/* name input section  */}
                    <div className="w-full">
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="border border-gray-300 px-3 py-2 text-center w-full rounded-md outline-none"
                      />
                    </div>
                    {/* buttons  */}
                    <div className="mt-3 flex gap-3">
                      <button
                        className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 cursor-pointer"
                        onClick={() => setEditModal(false)}
                      >
                        Cancel
                      </button>
                      <button
                        className="px-4 py-2 rounded-lg bg-Primary text-white  cursor-pointer"
                        onClick={() => {
                          // save logic here
                          setEditModal(false);
                        }}
                      >
                        Save
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
