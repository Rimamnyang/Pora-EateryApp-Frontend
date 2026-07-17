import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend endpoint for contact messages in this project's API spec -
    // this is a front-end-only confirmation for now.
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">Get in touch</p>
      <h1 className="mt-2 text-4xl font-semibold">Contact us</h1>
      <p className="mt-4 text-muted">
        Questions about an order, or want to leave feedback? Send us a message
        below or reach out directly.
      </p>

      <div className="mt-6 space-y-1 text-sm text-muted">
        <p>Email: hello@poraeatery.com</p>
        <p>Phone: +234 9072867178</p>
      </div>

      {submitted ? (
        <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6 text-primary">
          Thanks — your message has been noted. We'll get back to you soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="name">Name</label>
            <input id="name" required className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
            <input id="email" type="email" required className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="message">Message</label>
            <textarea id="message" required rows={4} className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary" />
          </div>
          <button type="submit" className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-light">
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
