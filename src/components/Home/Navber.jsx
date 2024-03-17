import React from "react";
import logo from "../../image/cosmetics-logo.png";
const Navber = () => {
  return (
    <div className="home_page">
      <div className="d-flex justify-content-center mt-2">
        <img src={logo} style={{ width: "100px", height: "100px" }} alt="" />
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
