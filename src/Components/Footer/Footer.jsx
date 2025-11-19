import React from "react";
import ContainerLayout from "../../Layout/ContainerLayout";
import { HashLoader } from "react-spinners";
import logo from "../../assets/logo.png";


const Footer = () => {

  return (
    <div className="bg-[#000000]">
      <ContainerLayout>
        <footer className="footer footer-horizontal footer-center text-primary-content pt-4 md:pt-10">
          <aside>
            <div className="flex justify-center items-center">
              <img src={logo} alt="logo"
              className="w-10 h-10 md:w-12 md:h-12 sm:hidden lg:block ml-3"
            />
            <span className="font-bold  md:text-3xl ml-5">HERO.IO</span>
            </div>
            <hr className="w-full border border-gray-200 my-2" />
            <p className="pb-2 mt-1 md:pb-5 md:mt-3 font-medium">
              Copyright © {new Date().getFullYear()} - All right reserved by HERO.IO
            </p>
          </aside>
        </footer>
      </ContainerLayout>
    </div>
  );
};

export default Footer;
