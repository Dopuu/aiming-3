"use client";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

const FormSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    enquiries: "",
  });
  const [message, setMessage] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const resetFormData = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      contactNumber: "",
      enquiries: "",
    });
    setMessage("");
  };

  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICEID || "";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATEID || "";
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

  const templateParams = {
    first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,
    enquiries: formData.enquiries,
    number: formData.contactNumber,
    to_name: "aiming records",
    message: message,
  };

  const emailValidationRegex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  const numberRegex = /^\d+$/;

  const isNumber = numberRegex.test(formData.contactNumber);

  const isValidEmail = emailValidationRegex.test(formData.email);
  const onSubmit = async (e: any) => {
    e.preventDefault();
    if (
      formData.firstName === "" ||
      formData.lastName === "" ||
      formData.email === "" ||
      formData.contactNumber === "" ||
      formData.enquiries === "" ||
      message === ""
    ) {
      toast.error("Please fill all the required fields", {
        style: {
          border: "1px solid #FD4349",
          padding: "16px",
          color: "#FD4349",
        },
      });
      return;
    }
    if (!isValidEmail) {
      toast.error("Please enter a valid email address", {
        style: {
          border: "1px solid #FD4349",
          padding: "16px",
          color: "#FD4349",
        },
      });
      return;
    }
    if (!isNumber) {
      toast.error("Please enter a Number only", {
        style: {
          border: "1px solid #FD4349",
          padding: "16px",
          color: "#FD4349",
        },
      });
      return;
    }
    emailjs
      .send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        if (response.status === 200) {
          toast.success("Email sent successfully", {
            style: {
              border: "1px solid #34C00D",
              padding: "16px",
              color: "#34C00D",
            },
          });
          resetFormData();
        }
      })
      .catch((err) => {
        toast.error("Something went wrong. Please try again later", {
          style: {
            border: "1px solid #FD4349",
            padding: "16px",
            color: "#FD4349",
          },
        });
        console.log("FAILED...", err);
      });
  };

  const H6 = "mono text-[11px] uppercase tracking-[0.16em] text-ink-soft";

  const inputStyle =
    "border border-[#141412] bg-transparent px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-[#ff3530] placeholder:text-ink-soft/50";
  return (
    <form onSubmit={onSubmit}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className={H6}>
            First Name <span className="text-primary-main font-normal">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            placeholder="Your First Name"
            className={inputStyle}
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className={H6}>
            Last Name <span className="text-primary-main font-normal">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            placeholder="Your Last Name"
            className={inputStyle}
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={H6}>
            Email <span className="text-primary-main font-normal">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className={inputStyle}
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={H6}>Contact Number</label>
          <input
            type="number"
            inputMode="numeric"
            name="contactNumber"
            placeholder="Your Contact Number"
            className={inputStyle}
            value={formData.contactNumber}
            onChange={handleChange}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className={H6}>What&apos;s your enquiry relates to</label>
          <input
            name="enquiries"
            placeholder="eg. Music Distribution"
            className={`${inputStyle} resize-none`}
            value={formData.enquiries}
            onChange={handleChange}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className={H6}>
            Your Enquiry{" "}
            <span className="text-primary-main font-normal">*</span>
          </label>
          <textarea
            name="message"
            placeholder="Enter your enquiries here"
            className={`${inputStyle} resize-none`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
          />
        </div>
        <p className="text-[13px] leading-6 text-ink-soft">
          By proceeding, you agree to Aiming Records&apos;{" "}
          <a href="/privacy-policy" className="underline underline-offset-4 hover:text-[#ff3530]">Privacy Policy</a>{" "}
          and{" "}
          <a href="/terms-of-use" className="underline underline-offset-4 hover:text-[#ff3530]">Terms of Use</a>.
        </p>
        <button
          type="submit"
          className="mt-2 w-full bg-[#ff3530] px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-[#141412]"
        >
          Send message →
        </button>
      </div>
    </form>
  );
};

export default FormSection;
