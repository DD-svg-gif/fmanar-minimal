import { trackEvent } from '@/lib/analytics';
import { useState } from "react";

const COUNTRIES = [
  "Italy", "United States", "United Kingdom", "France", "Germany", "Spain",
  "Switzerland", "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait",
  "China", "Japan", "Singapore", "Australia", "Canada", "Other",
];

const TOPICS = [
  "Product inquiry",
  "Whole-home furniture",
  "Furniture procurement",
  "Trade / Interior designer",
  "Press",
  "General question",
  "Showroom visit",
];

type FormState = {
  name: string;
  lastName: string;
  email: string;
  telephone: string;
  postalCode: string;
  country: string;
  topic: string;
  message: string;
  accepted: boolean;
};

const initial: FormState = {
  name: "", lastName: "", email: "", telephone: "",
  postalCode: "", country: "", topic: "", message: "", accepted: false,
};

export function RequestInfo() {
  const [f, setF] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const upd = <K extends keyof FormState>(k: K, v: FormState[K]) =>
    setF((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (!f.accepted) {
      setErrorMsg("Please accept the privacy policy.");
      return;
    }

    if (!f.name || !f.lastName || !f.email || !f.telephone || !f.postalCode || !f.country || !f.topic || !f.message) {
      setErrorMsg("Please complete all required fields.");
      return;
    }

    if (status === "sending") return;
    setStatus("sending");
    try {
      const response = await fetch("/api/public/request-info", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          name: f.name + " " + f.lastName, email: f.email,
          telephone: f.telephone, postalCode: f.postalCode,
          country: f.country, topic: f.topic, message: f.message,
          accepted: f.accepted,
          company: (new FormData(e.currentTarget).get("company") as string) || "",
        }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) {
        throw new Error("Email service did not accept the inquiry");
      }
      trackEvent('inquiry_submit_success');
      setStatus("sent");
      setF(initial);
    } catch {
      trackEvent('inquiry_submit_error');
      setStatus("error");
      setErrorMsg("We could not confirm your submission. Your details have been kept. Please try again, or email fmnhome2015@gmail.com.");
    }
  };

  const fieldBase =
    "w-full bg-[#f3ede3] px-5 py-4 text-sm text-[#1a1a1a] placeholder:text-[#8a7f70] outline-none focus:ring-1 focus:ring-[--gold] transition";

  return (
    <section id="request-info" className="border-t border-border/40 bg-white px-6 py-24 md:px-16 lg:px-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold text-[#1a1a1a] md:text-5xl">
            Request info
          </h2>
        </div>

        <form data-clarity-mask="true" onSubmit={handleSubmit} className="space-y-4">
          <div hidden aria-hidden="true"><label>Company<input name="company" type="text" tabIndex={-1} autoComplete="off" /></label></div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input 
              name="name" 
              className={fieldBase} 
              placeholder="Name*" 
              value={f.name}
              onChange={(e) => upd("name", e.target.value)} 
              maxLength={100} 
              required 
            />
            <input 
              name="lastName" 
              className={fieldBase} 
              placeholder="Last Name*" 
              value={f.lastName}
              onChange={(e) => upd("lastName", e.target.value)} 
              maxLength={100} 
              required 
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input 
              name="email" 
              type="email" 
              className={fieldBase} 
              placeholder="Email*" 
              value={f.email}
              onChange={(e) => upd("email", e.target.value)} 
              maxLength={255} 
              required 
            />
            <input 
              name="telephone" 
              className={fieldBase} 
              placeholder="Telephone*" 
              value={f.telephone}
              onChange={(e) => upd("telephone", e.target.value)} 
              maxLength={50} 
              required 
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input 
              name="postalCode" 
              className={fieldBase} 
              placeholder="Postal Code*" 
              value={f.postalCode}
              onChange={(e) => upd("postalCode", e.target.value)} 
              maxLength={20} 
              required 
            />
            <select 
              name="country" 
              className={`${fieldBase} appearance-none`} 
              value={f.country}
              onChange={(e) => upd("country", e.target.value)} 
              required
            >
              <option value="" disabled>Select a country*</option>
              {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <select 
            name="topic" 
            className={`${fieldBase} appearance-none`} 
            value={f.topic}
            onChange={(e) => upd("topic", e.target.value)} 
            required
          >
            <option value="" disabled>Select a topic*</option>
            {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>

          <textarea 
            name="message" 
            className={`${fieldBase} min-h-[200px] resize-y`} 
            placeholder="Message*"
            value={f.message} 
            onChange={(e) => upd("message", e.target.value)}
            maxLength={2000} 
            required 
          />

          <label className="flex items-start gap-3 pt-2 text-sm text-[#1a1a1a] cursor-pointer">
            <input 
              type="checkbox" 
              required
              checked={f.accepted}
              onChange={(e) => upd("accepted", e.target.checked)}
              className="mt-1 h-4 w-4 accent-[--gold]" 
            />
            <span>
              I have read and I accept the{" "}
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">privacy policy</a>. *
            </span>
          </label>

          {errorMsg && <p className="text-sm text-red-600 font-medium">{errorMsg}</p>}
          {status === "sent" && (
            <p className="text-sm text-[--gold] font-medium">Thank you — your inquiry has been submitted. Our team will contact you by email.</p>
          )}

          <div className="pt-4">
            <button 
              type="submit"
              disabled={status === "sending"} 
              className="inline-block border-b border-[#1a1a1a] pb-1 text-base font-medium text-[#1a1a1a] transition hover:text-[--gold] hover:border-[--gold]"
            >
              {status === "sending" ? "Sending…" : "Submit inquiry"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
