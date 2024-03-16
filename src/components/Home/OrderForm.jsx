import React from "react";
import { FiPlus } from "react-icons/fi";
import { HiOutlineMinusSm } from "react-icons/hi";

import Pic2 from "../../image/pic2.jpg";
const OrderForm = () => {
  return (
    <div
      style={{
        // backgroundColor: "rgb(112, 29, 104)",
        padding: "15px",
        borderRadius: "10px",
        // color: "white",
      }}
    >
      <h5
        style={{
          borderBottom: "1px dotted #701d68",
          paddingBottom: "15px",
        }}
      >
        অর্ডারটি কনফার্ম করতে আপনার নাম, ঠিকানা, মোবাইল নাম্বার, লিখে অর্ডার
        বাটনে ক্লিক করুন
      </h5>

      <form>
        <div className="row">
          <div className="col-lg-6 col-md-6 col-sm-12">
            <label htmlFor="" className="mb-1">
              আপনার নাম *
            </label>
            <br />
            <input
              style={{
                width: "100%",
                height: "40px",
                borderRadius: "5px",
                borderColor: "rgb(255, 153, 0)",
              }}
              type="text"
              name=""
              id=""
            />
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12">
            <label htmlFor="" className="mb-1">
              মোবাইল নাম্বার *{" "}
            </label>
            <br />
            <input
              style={{
                width: "100%",
                height: "40px",
                borderRadius: "5px",
                borderColor: "rgb(255, 153, 0)",
              }}
              type="text"
              name=""
              id=""
            />
          </div>
        </div>
        <div className="mt-lg-3">
          <label htmlFor="" className="mb-1">
            সম্পূর্ণ ঠিকানা *
          </label>
          <br />
          <input
            style={{
              width: "100%",
              height: "40px",
              borderRadius: "5px",
              borderColor: "rgb(255, 153, 0)",
            }}
            type="text"
            name=""
            id=""
          />
        </div>
      </form>
      <div className="mt-5">
        <div className="d-flex ">
          <h5
            className="py-2"
            style={{
              borderBottom: "1px solid #701d68",
            }}
          >
            আপনার প্রডাক্ট
          </h5>
        </div>

        <div className="d-flex gap-3 mt-3">
          <div>
            <img
              style={{
                width: "150px",
                height: "150px",
                border: "1px solid rgb(198, 198, 198)",
                borderRadius: "5px",
              }}
              src={Pic2}
              alt=""
            />
          </div>
          <div className="mt-lg-5">
            <p>Heart Premium Necklace</p>
            <div className="d-flex gap-2 ">
              <HiOutlineMinusSm className="mt-1" />
              <div>
                <input
                  style={{
                    width: "40px",
                    height: "25px",
                  }}
                  type="text"
                  name=""
                  id=""
                  defaultValue={1}
                />
              </div>

              <FiPlus className="mt-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;
