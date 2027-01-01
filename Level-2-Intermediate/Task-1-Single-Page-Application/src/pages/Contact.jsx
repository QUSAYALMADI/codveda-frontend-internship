import { useState } from "react";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setSubmitted(false);
  }

  function validate() {
    const nextErrors = {};

    if (formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (formData.message.trim().length < 10) {
      nextErrors.message = "Your message should be at least 10 characters.";
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setFormData(initialForm);
    }
  }

  return (
    <section className="page-section section-container">
      <div className="page-intro">
        <span className="eyebrow">LET'S TALK</span>
        <h1>Have a question? <span>Say hello.</span></h1>
        <p>Send a note and our demo team will be happy to hear from you.</p>
      </div>

      <div className="contact-layout">
        <aside className="contact-aside">
          <span className="contact-aside-icon">✉</span>
          <h2>We'd love to hear your ideas.</h2>
          <p>Questions about courses, learning paths, or getting started? Write to us.</p>
          <div className="contact-detail"><span>Email</span><b>hello@codekids.example</b></div>
          <div className="contact-detail"><span>Availability</span><b>Monday – Friday</b></div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2>Send us a message</h2>
          <div className="form-field">
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" value={formData.name} onChange={updateField} placeholder="Enter your name" aria-invalid={Boolean(errors.name)} />
            {errors.name && <small className="field-error">{errors.name}</small>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" value={formData.email} onChange={updateField} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} />
            {errors.email && <small className="field-error">{errors.email}</small>}
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" value={formData.message} onChange={updateField} placeholder="Tell us what is on your mind..." rows="5" aria-invalid={Boolean(errors.message)} />
            {errors.message && <small className="field-error">{errors.message}</small>}
          </div>
          <button className="button" type="submit">Send message <span aria-hidden="true">→</span></button>
          {submitted && <p className="form-success" role="status">Thanks! Your message passed validation. This demo does not send it to a server.</p>}
        </form>
      </div>
    </section>
  );
}