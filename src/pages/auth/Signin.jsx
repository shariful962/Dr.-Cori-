import React, { useState } from "react";
import Icons from "../../assets/image";
import { MdOutlineMail } from "react-icons/md";
import { IoEyeOutline } from "react-icons/io5";
import { FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router";
import { FaApple } from "react-icons/fa";


const Signin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // handle change for all inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) return;
    console.log(formData);
    setTimeout(() => navigate("/dashboard"), 1000);
  };

  return (
    <div className="w-full flex h-screen  md:flex-row font-Poppins">
      {/* left content */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center items-center bg-White px-4">
        {/* form section area  */}
        <div className="w-full  max-w-[538px] flex flex-col">
          <form onSubmit={handleSubmit} className="w-full">
            <div className="hidden md:flex items-center justify-center mb-12">
              <img src={Icons.signinLogo} alt="" className="w-[150px]" />
            </div>
            <h1 className="authTitle text-center ">Sign in</h1>
            {/* Email input */}
            <div className="flex flex-col w-full gap-2 mb-4 md:mb-5.5">
              <label htmlFor="email" className="label-control">
                Email
              </label>
              <div className="relative">
                <MdOutlineMail
                  size={22}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AAAAAA]"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="form-control"
                />
              </div>
            </div>
            {/* Password input */}
            <div className="flex flex-col w-full gap-2">
              <label htmlFor="password" className="label-control">
                Password
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AAAAAA] cursor-pointer"
                >
                  {showPass ? (
                    <IoEyeOutline size={22} />
                  ) : (
                    <FaRegEyeSlash size={22} />
                  )}
                </button>
                <input
                  id="password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Password"
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between mt-1 text-sm mb-5">
                {/* Remember Me Checkbox */}
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="w-4 h-4 accent-[#3093FC]"
                  />
                  Remember Me
                </label>

                {/* Forgot Password Link */}
                <button
                  type="button"
                  onClick={() => navigate("/forgotpass")}
                  className="text-[#3093FC] text-sm hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
            </div>
            {/* sign in button  */}
            <button
              type="submit"
              disabled={!formData.email || !formData.password}
              className={`w-full ${
                !formData.email || !formData.password
                  ? " bg-Primary/50 cursor-not-allowed"
                  : "bg-Primary cursor-pointer"
              }  auth_btn`}
            >
              Sign in
            </button>
          </form>
          {/* or section  */}
          <div className="flex items-center justify-center gap-x-4 my-4 md:my-6">
            <div className="h-[2px] w-[150px]  bg-gray-200"></div>
            <div>or</div>
            <div className="h-[2px] w-[150px]  bg-gray-200"></div>
          </div>
          {/* sign in with google button  */}
          <button className="signin_google flex items-center justify-center gap-x-4">
            <img src={Icons.googleIco} alt="goole icon with bg-color" />
            <p className="text-textClr  font-medium">Sign in with Google</p>
          </button>
          <button className="signin_google flex items-center justify-center gap-x-4 mt-4">
            <div className="w-9 h-9 bg-[#E5EDF2] flex items-center justify-center rounded-full"> <span><FaApple size={22}/></span></div>
            
            <p className="text-textClr font-medium">Sign in with Apple</p>
          </button>
        </div>
      </div>
           {/* right content  */}
      <div className="w-1/2 md:w-[55%] hidden lg:flex items-center justify-center bg-bgClr h-screen">
        <img
          src={Icons.signinBg}
          alt="Login side"
          className="max-w-full max-h-full object-contain"
        />
      </div>
    </div>
  );
};

export default Signin;
