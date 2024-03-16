import React from "react";
import logo from "../../image/cosmetics-logo.png";
import Pic1 from "../../image/pic1.jpg";
import Pic2 from "../../image/pic2.jpg";
import Pic3 from "../../image/pic3.jpg";
import "./Home.css";
import { TiTick } from "react-icons/ti";

import OwlCarousel from "react-owl-carousel";
import Reivew from "./Reivew";
import OrderForm from "./OrderForm";

const Home = () => {
  const options = {
    // navText: ['<',   '>'],
    className: "owl-theme",
    loop: true,
    // marginLeft: 30,
    nav: true,
    dots: false,
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 1,
      },
      600: {
        items: 3,
      },
      1000: {
        items: 1,
      },
    },
  };
  return (
    <div className="home_page">
      <div className="d-flex justify-content-center">
        <img src={logo} style={{ width: "100px", height: "100px" }} alt="" />
      </div>
      <div
        className="py-3 d-flex justify-content-center mt-3"
        style={{
          backgroundColor: "#701d68",
          color: "white",
        }}
      >
        <h4>
          "স্মা'র্ট 'নেস ফিরিয়ে আনুন খুব অল্প সময়ে এবং ন্যা'চারাল উপায়ে"
        </h4>
      </div>
      <div>
        <div className="container mt-4 ">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-12">
              <iframe
                style={{ borderRadius: "20px", width: "100%", height: "315px" }}
                src="https://www.youtube.com/embed/lnTWVAyMHg0?si=FjRd29uogoCBByHD"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12 product-crousel ">
              <OwlCarousel {...options} className="all-crousel">
                <div>
                  <img style={{ width: "100%" }} src={Pic1} alt="" />
                </div>

                <div>
                  <img style={{ width: "100%" }} src={Pic2} alt="" />
                </div>

                <div>
                  <img style={{ width: "100%" }} src={Pic3} alt="" />
                </div>
              </OwlCarousel>
            </div>
          </div>
          <div className="d-flex justify-content-center order-button">
            <button
              style={{
                backgroundColor: "#701d68",
                border: "none",
                padding: "5px 25px",
                fontSize: "20px",
                fontWeight: "700",
                color: "white",
                borderRadius: "5px",
              }}
            >
              অর্ডার করুন
            </button>
          </div>
          <div className="row mt-4 ">
            <div className="col-lg-6 col-md-6 col-sm-12 product-crousel">
              <img src={Pic1} style={{ width: "100%" }} alt="" />
            </div>
            <div
              className="col-lg-6 col-md-6 col-sm-12 "
              style={{
                marginTop: "60px",
              }}
            >
              <h4 className="fw-bold mb-2">আমাদের থেকে নেকলেসটি কেন কিনবেন?</h4>
              <hr />
              <ul>
                <li>
                  {" "}
                  <TiTick
                    style={{
                      width: "24px",
                      height: "24px",
                      color: "#701d68",
                    }}
                  />
                  এটি অরিজিনাল Bluefin ব্র্যান্ডের নেকলেস।
                </li>
                <li>
                  {" "}
                  <TiTick
                    style={{
                      width: "24px",
                      height: "24px",
                      color: "#701d68",
                    }}
                  />
                  আমরা নিজেরা নেকলেসটির প্রোডাকশন করি।
                </li>
                <li>
                  {" "}
                  <TiTick
                    style={{
                      width: "24px",
                      height: "24px",
                      color: "#701d68",
                    }}
                  />
                  এটি অথেনটিক 24k গোল্ড প্লেটেড নেকলেস।
                </li>
                <li>
                  {" "}
                  <TiTick
                    style={{
                      width: "24px",
                      height: "24px",
                      color: "#701d68",
                    }}
                  />
                  নেকলেসের সাথে থাকছে Bluefin Authenticity Card
                </li>
                <li>
                  {" "}
                  <TiTick
                    style={{
                      width: "24px",
                      height: "24px",
                      color: "#701d68",
                    }}
                  />
                  প্রিমিয়াম Bluefin Box প্যাকেজিং।
                </li>
              </ul>
            </div>
          </div>
          {/* Customer Review */}
          <div className="mt-4">
            <h4 className="fw-bold mb-4">আমাদের কাস্টমার রিভিউ</h4>
            <hr />
            <Reivew />
          </div>
          <div className="mt-4">
            <h4 className="fw-bold mb-4">অর্ডার ফর্ম | Order Form</h4>
            <hr />
            <OrderForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
