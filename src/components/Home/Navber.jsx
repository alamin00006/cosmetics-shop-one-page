import React from "react";
import logo from "../../image/pic3.png";
import { Link } from "react-router-dom";
const Navber = () => {
  return (
    <div className="home_page">
      <div className="d-flex justify-content-center mt-2">
        <Link to="https://www.facebook.com/NigarFashionWorld" target="_blank">
          <img src={logo} style={{ width: "100px", height: "100px" }} alt="" />
        </Link>
      </div>
      <div
        className="py-3 d-flex justify-content-center mt-3"
        style={{
          backgroundColor: "#701d68",
          color: "white",
        }}
      >
        <h4 className="px-3">
          "স্মা'র্ট 'নেস ফিরিয়ে আনুন খুব অল্প সময়ে এবং ন্যা'চারাল উপায়ে"
        </h4>
      </div>
    </div>
  );
};

export default Navber;
