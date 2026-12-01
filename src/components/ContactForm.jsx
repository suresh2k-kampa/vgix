import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

export default function ContactForm({ compact = false }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', interest: 'IT Staffing Requirements', message: '' })
  const update = e => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = e => { e.preventDefault(); setSent(true) }

  if (sent) return <div className="form-success"><CheckCircle2 size={34}/><h3>Thanks for reaching out.</h3><p>Your message has been captured in this demo. Connect a backend or form service to receive submissions.</p><button className="text-button" onClick={() => setSent(false)}>Send another message</button></div>

  return <form className={`contact-form ${compact ? 'compact' : ''}`} onSubmit={submit}>
    <div className="form-grid">
      <label>Full Name<input name="name" value={form.name} onChange={update} placeholder="Your name" required /></label>
      <label>Business Email<input type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" required /></label>
      <label>Company Name<input name="company" value={form.company} onChange={update} placeholder="Company name" /></label>
      <label>Contact Number<input type="tel" name="phone" value={form.phone} onChange={update} placeholder="Your contact number" /></label>
      <label>Service Required<select name="interest" value={form.interest} onChange={update}><option>IT Staffing Requirements</option><option>Technology Consulting</option><option>IT Training</option><option>Business Partnerships</option><option>Job and Career Enquiries</option><option>General Enquiries</option></select></label>
      <label className="full-field">Requirement Description<textarea name="message" value={form.message} onChange={update} rows="4" placeholder="Tell us a little about your requirements..." required /></label>
    </div>
    <button className="btn btn-primary" type="submit">Send enquiry <ArrowRight size={17}/></button>
    <p className="form-note">By submitting, you agree to be contacted about your enquiry.</p>
  </form>
}
