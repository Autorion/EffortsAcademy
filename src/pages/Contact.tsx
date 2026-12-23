import { useSearchParams } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ArrowUpRight, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [searchParams] = useSearchParams();
  const requestedScheme = searchParams.get("scheme");
  const schemeSubject = requestedScheme && ["Scholarship Scheme", "Early Admission Offer", "Referral Program", "Merit Based Discount"].includes(requestedScheme)
    ? `Enquiry: ${requestedScheme}` : "";
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: schemeSubject,
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await emailjs.send(
        "service_zrqrd6n", // Service ID
        "template_i09zsfq", // Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "Milindkothavade71@gmail.com",
        },
        "WZarobATiaJQ8-7pa" // Public Key
      );

      setSent(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Error sending email:", err);
      setError("Failed to send message. Please try again later.");
    }

    setLoading(false);
  };

  const address='Efforts Academy, 361, Shaniwar Peth, opposite New Metro Station, near Omkareshwar Temple, Pune – 411030, Maharashtra, India';
  const search=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  const directions=`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
  // Neighbourhood landmark only, NOT verified academy entrance. Replace with verified coordinates when available.
  const landmark='18.5198889,73.8489278';
  const satellite=`https://www.google.com/maps/@?api=1&map_action=map&center=${landmark}&zoom=17&basemap=satellite`;
  const [mapLoaded,setMapLoaded]=useState(false);
  return <div className="ea-x-page ea-contact-page"><section className="ea-x-wrap ea-x-formlayout">
  <div className="ea-x-panel">{sent?<div role="status" className="ea-x-success"><CheckCircle2 size={54}/><h2>Message sent</h2><p>We’ll reply to the email address you provided.</p><button className="ea-x-btn mt-5" type="button" onClick={()=>setSent(false)}>Send another message</button></div>:<form onSubmit={e=>{if(loading){e.preventDefault();return;}void handleSubmit(e);}}><h1>Contact us</h1>{error&&<p role="alert" className="ea-x-error">{error}</p>}<div className="ea-x-fieldgrid"><div className="ea-x-field"><label htmlFor="ea-con-name">Your name *</label><input required id="ea-con-name" name="name" value={formData.name} onChange={handleChange} autoComplete="name" placeholder="Full name"/></div><div className="ea-x-field"><label htmlFor="ea-con-email">Email address *</label><input required type="email" id="ea-con-email" name="email" value={formData.email} onChange={handleChange} autoComplete="email" placeholder="you@example.com"/></div></div><div className="ea-x-field"><label htmlFor="ea-con-subject">Subject</label><input id="ea-con-subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="e.g. Class 8 batch timings"/></div><div className="ea-x-field"><label htmlFor="ea-con-message">Your message *</label><textarea required id="ea-con-message" name="message" value={formData.message} onChange={handleChange} placeholder="Which class are you asking about?"/></div><button className="ea-x-btn w-full" disabled={loading} type="submit">{loading?'Sending…':'Send message'} <Send size={17}/></button><p className="ea-x-privacy">Sent to Efforts Academy by email.</p></form>}</div>
  <div><h2>Call, email or visit</h2>
  <div className="ea-x-contactlist">{[{icon:Phone,title:'Phone',text:'+91 98236 18142',href:'tel:+919823618142'},{icon:Mail,title:'Email',text:'milindkothavade71@gmail.com',href:'mailto:milindkothavade71@gmail.com'},{icon:MapPin,title:'Visit us',text:address,href:search}].map(c=><a key={c.title} className="ea-x-contactitem" href={c.href} target={c.title==='Visit us'?'_blank':undefined} rel={c.title==='Visit us'?'noopener noreferrer':undefined}><c.icon size={24}/><div><strong>{c.title}</strong><span>{c.text}</span></div></a>)}<div className="ea-x-contactitem"><Clock size={24}/><div><strong>Academy hours</strong><span>Mon–Sat, 8 am–8 pm</span></div></div></div></div>
  </section>
  <section className="ea-x-wrap"><div className="ea-x-map"><div className="ea-x-map-head"><div><h2>Shaniwar Peth, Pune</h2></div><div className="ea-x-actions"><a className="ea-x-btn secondary" href={search} target="_blank" rel="noopener noreferrer">Map <ArrowUpRight size={16}/></a><a className="ea-x-btn secondary" href={satellite} target="_blank" rel="noopener noreferrer">Satellite view <ArrowUpRight size={16}/></a><a className="ea-x-btn" href={directions} target="_blank" rel="noopener noreferrer">Directions <ArrowUpRight size={16}/></a></div></div>{mapLoaded?<iframe title="OpenStreetMap neighbourhood around Shaniwar Peth, Pune" src="https://www.openstreetmap.org/export/embed.html?bbox=73.8445%2C18.5165%2C73.8534%2C18.5234&layer=mapnik" loading="lazy"/>:<div className="ea-x-map-placeholder"><div><button type="button" className="ea-x-btn mt-3" onClick={()=>setMapLoaded(true)}>Show map</button></div></div>}<p className="ea-x-map-note">The map shows the neighbourhood. Please call us to confirm the entrance before your visit.</p></div></section></div>;
};
export default Contact;
