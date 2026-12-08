
"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const zohoFormRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSubmitted(false);
    setLoading(true);

    const visibleForm = event.currentTarget;
    const formData = new FormData(visibleForm);

    const firstName = String(formData.get("firstName") || "");
    const lastName = String(formData.get("lastName") || "");
    const company = String(formData.get("company") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const message = String(formData.get("message") || "");

    const zohoForm = zohoFormRef.current;

    if (!zohoForm) {
      setError("Unable to connect to Zoho CRM. Please try again.");
      setLoading(false);
      return;
    }

    try {
      const setZohoField = (name: string, value: string) => {
        const field = zohoForm.elements.namedItem(name);

        if (
          field instanceof HTMLInputElement ||
          field instanceof HTMLTextAreaElement ||
          field instanceof HTMLSelectElement
        ) {
          field.value = value;
        }
      };

      setZohoField("First Name", firstName);
      setZohoField("Last Name", lastName);
      setZohoField("Company", company);
      setZohoField("Email", email);
      setZohoField("Phone", phone);
      setZohoField("Description", message);

      // TEMPORARILY: Submit only to Zoho CRM
      // Web3Forms is not called during this test.
      zohoForm.requestSubmit();

      setSubmitted(true);
      visibleForm.reset();
    } catch {
      setError("Unable to submit your enquiry to Zoho. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="contact section-padding" id="contact">
      <div className="contact-heading">
        <span className="eyebrow">LET'S CONNECT / 03</span>

        <h2>
          HAVE A GOOD
          <br />
          <span>IDEA?</span> LET'S TALK.
        </h2>

        <p>
          Have a project in mind? Tell us about it.
          We'd love to hear what you're dreaming up.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-details">
          <span className="contact-small">START SOMETHING GREAT</span>

          <a
            href="mailto:hello@novacreative.studio"
            className="contact-email"
          >
            hello@novacreative.studio <ArrowUpRight size={18} />
          </a>

          <p className="contact-description">
            From bold ideas to meaningful digital experiences,
            let's create something extraordinary together.
          </p>

          <div className="contact-note">
            <span className="status-dot" />
            AVAILABLE FOR NEW PROJECTS
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="firstName">FIRST NAME</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="Enter your first name"
            minLength={2}
            required
          />

          <label htmlFor="lastName">LAST NAME</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Enter your last name"
            minLength={1}
            required
          />

          <label htmlFor="company">COMPANY</label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Your company name"
            required
          />

          <label htmlFor="email">EMAIL ADDRESS</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="phone">PHONE NUMBER</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            required
          />

          <label htmlFor="message">
            TELL US ABOUT YOUR PROJECT
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="A little about your idea..."
            rows={4}
            minLength={10}
            required
          />

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          {submitted && (
            <p className="form-success" role="status">
              <CheckCircle2 size={18} />
              Form submitted for Zoho testing. Please verify in CRM.
            </p>
          )}

          <button
            type="submit"
            className="button-primary submit-button"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message"}
            <Send size={17} />
          </button>
        </form>
      </div>

      {/* Hidden Zoho CRM submission form */}
      <iframe
        name="zohoSubmissionFrame"
        title="Zoho CRM submission"
        style={{ display: "none" }}
      />

      <form
        id="webform1288859000000583047"
        ref={zohoFormRef}
        name="WebToLeads1288859000000583047"
        action="https://crm.zoho.in/crm/WebToLeadForm"
        method="POST"
        acceptCharset="UTF-8"
        target="zohoSubmissionFrame"
        style={{ display: "none" }}
      >
        <input
          type="hidden"
          name="xnQsjsdp"
          value="ea8c1a4fc05cc1840cbf77ce9373eab1cb4cde7f55b9dbe983faeee4f119eb4f"
        />

        <input type="hidden" name="zc_gad" value="" />

        <input
          type="hidden"
          name="xmIwtLD"
          value="de3e41177ed53ce89f7bdf1b92f82f54105d7808ba4524a4ef50a6b5706a642f4e703902bd9f2384a5cdb804fbb6ddb2"
        />

        <input
          type="hidden"
          name="actionType"
          value="TGVhZHM="
        />

        <input
          type="hidden"
          name="returnURL"
          value="null"
        />

        <input
          type="hidden"
          name="Lead Source"
          value="Website"
        />

        <input type="hidden" name="First Name" />
        <input type="hidden" name="Last Name" />
        <input type="hidden" name="Company" />
        <input type="hidden" name="Email" />
        <input type="hidden" name="Phone" />

        <textarea name="Description" />

        <input
          type="hidden"
          name="aG9uZXlwb3Q"
          value=""
        />
      </form>
    </section>
  );
}
