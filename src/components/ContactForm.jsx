import { useState } from "react";

const SERVICE = "service_jfpzp9a";
const TEMPLATE = "template_1d74zxa";
const PUBLIC_KEY = "tj4zchgaAjf2dL760"; // EmailJS public key, meant to be used in the browser

const field =
  "mt-2 block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-base text-gray-900 focus:border-primary";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    // People never see this field. If it is filled in, a bot did it.
    if (form.elements.website.value) return setStatus("sent");
    if (!form.elements.message.value.trim()) return form.elements.message.focus();
    setStatus("sending");
    try {
      // Only fetched when someone sends a message, to keep the first load small.
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.sendForm(SERVICE, TEMPLATE, form, { publicKey: PUBLIC_KEY });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm font-medium text-gray-900">
        Your name
        <input type="text" name="name" autoComplete="name" required className={field} />
      </label>
      <label className="block text-sm font-medium text-gray-900">
        Email address
        <input type="email" name="email" autoComplete="email" required className={field} />
      </label>
      <label className="block text-sm font-medium text-gray-900">
        Your message
        <textarea name="message" rows="4" required minLength={10} className={field} />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className={`text-sm font-medium ${status === "error" ? "text-red-700" : "text-green-700"}`}>
        {status === "sent" && "Thank you, your message has been sent."}
        {status === "error" && "Your message could not be sent. Please try again, or write to me on WhatsApp."}
      </p>
    </form>
  );
}
