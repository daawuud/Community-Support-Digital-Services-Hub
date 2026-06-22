"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const serviceTypes = [
  "Government & Community Support",
  "Education, Training & Tutoring",
  "Translation & Language Services",
  "Digital & Technology Services",
  "Website Services",
  "Other"
];

const requestTypes = [
  "Request support",
  "Book appointment",
  "Request consultation"
];

const contactMethods = [
  "Email",
  "Phone",
  "WhatsApp",
  "Video meeting"
];

export default function ServiceRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form className="requestForm" onSubmit={handleSubmit}>
      <div className="formGrid">
        <label>
          Request type
          <select name="requestType" required defaultValue="">
            <option value="" disabled>
              Select request type
            </option>
            {requestTypes.map((requestType) => (
              <option key={requestType} value={requestType}>
                {requestType}
              </option>
            ))}
          </select>
        </label>
        <label>
          Full name
          <input name="fullName" required type="text" />
        </label>
        <label>
          Email
          <input name="email" required type="email" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" />
        </label>
        <label>
          Service type
          <select name="serviceType" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {serviceTypes.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
        <label>
          Preferred contact method
          <select name="preferredContactMethod" required defaultValue="">
            <option value="" disabled>
              Select contact method
            </option>
            {contactMethods.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </label>
        <label>
          Preferred appointment date
          <input name="preferredDate" type="date" />
        </label>
      </div>

      <label>
        How can we help?
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Briefly describe the support you need, preferred time, language needs, and whether you prefer online or in-person help."
        />
      </label>

      <button className="formButton" type="submit">
        <Send size={18} aria-hidden="true" />
        Send Request
      </button>

      {submitted ? (
        <p className="formSuccess">
          Thank you. Your request has been received. We will review your message and follow up using your preferred contact method.
        </p>
      ) : null}
    </form>
  );
}
