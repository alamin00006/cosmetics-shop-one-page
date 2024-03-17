import React from "react";
import { IoCallOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <div
      className="text-center mt-4"
      style={{
        backgroundColor: "#701d68",
        padding: "25px 0",
        color: "white",
      }}
    >
      <h4>যে কোন প্রয়োজনে কল করুন</h4>
      <div className="d-flex justify-content-center justify-items-center gap-3">
        {" "}
        <IoCallOutline style={{ width: "30px", height: "30px" }} />
        <p
          style={{
            fontSize: "20px",
          }}
        >
          01749718743
        </p>
      </div>
    </div>
  );
};

export default Footer;
