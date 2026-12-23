import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import AcademyScene from "../components/experience/AcademyScene";
import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";

interface FormData {
  fullName: string;
  standard: string;
  parentName: string;
  phone: string;
  email: string;
  address: string;
}

const initialForm: FormData = {
  fullName: "",
  standard: "",
  parentName: "",
  phone: "",
  email: "",
  address: "",
};

const Register = () => {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    emailjs.init("WZarobATiaJQ8-7pa");
  }, []);

  const validate = (): boolean => {
    const e: Partial<FormData> = {};

    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.standard) e.standard = "Please select a standard";
    if (!form.parentName.trim()) e.parentName = "Parent name is required";
    if (!/^[6-9]\d{9}$/.test(form.phone))
      e.phone = "Enter a valid 10-digit phone number";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.address.trim()) e.address = "Address is required";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    setSubmitError("");

    try {
      await emailjs.send(
        "service_zrqrd6n", // Service ID
        "template_rr59uu9", // Template ID
        {
          full_name: form.fullName,
          standard: form.standard,
          parent_name: form.parentName,
          phone: form.phone,
          email: form.email,
          address: form.address,
          to_email: "info@effortsacademy.com",
        },
        "WZarobATiaJQ8-7pa" // Public Key
      );

      setSubmitted(true);
      setForm(initialForm);
    } catch (error) {
      console.error("Error sending registration email:", error);
      setSubmitError("Failed to submit registration. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const [step, setStep] = useState(0);
  const [consent, setConsent] = useState(false);
  const formHeading = useRef<HTMLHeadingElement>(null);
  const fields: {key:keyof FormData;label:string;placeholder?:string;type?:string}[] = [
    {key:'fullName',label:'Student full name',placeholder:'Enter student’s full name'}, {key:'standard',label:'Standard'},
    {key:'parentName',label:'Parent or guardian',placeholder:'Enter parent’s full name'}, {key:'phone',label:'Phone number',placeholder:'10-digit mobile number',type:'tel'}, {key:'email',label:'Email address',placeholder:'you@example.com',type:'email'}, {key:'address',label:'Address',placeholder:'Enter full address'}
  ];
  const move = (next: number) => {
    setStep(next);
    setSubmitError("");
    requestAnimationFrame(() => {
      formHeading.current?.focus({preventScroll: true});
      formHeading.current?.closest(".ea-x-panel")?.scrollIntoView({block: "nearest", behavior: "instant"});
    });
  };
  const renderField = (f:typeof fields[number]) => <div className="ea-x-field" key={f.key}><label htmlFor={`ea-reg-${f.key}`}>{f.label} *</label>{f.key==='standard'?<select id={`ea-reg-${f.key}`} value={form.standard} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?`ea-reg-error-${f.key}`:undefined} onChange={e=>setForm({...form,standard:e.target.value})}><option value="">Choose class</option>{Array.from({length:10},(_,i)=><option key={i} value={String(i+1)}>Standard {i+1}</option>)}</select>:f.key==='address'?<textarea id={`ea-reg-${f.key}`} value={form.address} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?`ea-reg-error-${f.key}`:undefined} onChange={e=>setForm({...form,address:e.target.value})} placeholder={f.placeholder}/>:<input id={`ea-reg-${f.key}`} type={f.type||'text'} value={form[f.key]} aria-invalid={!!errors[f.key]} aria-describedby={errors[f.key]?`ea-reg-error-${f.key}`:undefined} onChange={e=>setForm({...form,[f.key]:e.target.value})} placeholder={f.placeholder} autoComplete={f.key==='email'?'email':f.key==='phone'?'tel':f.key==='parentName'?'name':'off'}/>}{errors[f.key]&&<p id={`ea-reg-error-${f.key}`} className="ea-x-error" role="alert">{errors[f.key]}</p>}</div>;
  return <div className="ea-x-page ea-register-page"><section className="ea-x-wrap ea-x-formlayout ea-register-layout">
  <div className="ea-x-panel">{submitted?<div className="ea-x-success" role="status"><CheckCircle2 size={54}/><h2>Enquiry received</h2><p>We’ll contact you about the next steps. Admission is confirmed separately.</p><button className="ea-x-btn mt-5" type="button" onClick={()=>{setSubmitted(false);setStep(0);setConsent(false);setErrors({});}}>Enquire for another student</button></div>:<form noValidate onSubmit={e => {
    e.preventDefault();
    if (loading) return;
    if (step === 0) {
      if (validate()) move(1);
      return;
    }
    if (consent) void handleSubmit(e);
  }}>
    <h1 ref={formHeading} tabIndex={-1}>{step === 0 ? 'Admission enquiry' : 'Review details'}</h1>
    {step === 0 ? fields.map(renderField) : <><dl className="ea-x-review">{fields.map(f=><div key={f.key}><dt>{f.label}</dt><dd>{form[f.key]}</dd></div>)}</dl><label className="flex gap-3 items-start text-sm"><input type="checkbox" className="mt-1" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I am the parent or guardian, or have their permission to share these details. I agree to be contacted about this enquiry.</span></label></>}{submitError&&<p role="alert" className="ea-x-error mt-3">{submitError}</p>}<p className="ea-x-privacy">We’ll email your details to the academy.</p><div className="ea-x-actions">{step>0&&<button type="button" className="ea-x-btn secondary" disabled={loading} onClick={()=>move(step-1)}>Back</button>}<button className="ea-x-btn" type="submit" disabled={loading||(step===1&&!consent)}>{loading?'Submitting…':step===1?'Submit':'Review details'} <ArrowRight size={17}/></button></div></form>}</div><aside className="ea-x-aside"><h2>After you enquire</h2>
  <p>We’ll contact you about your child’s class and available batches. Admission is confirmed separately.</p>
  <AcademyScene models={['clipboard','cap']} compact/>
  <Link className="ea-x-btn secondary mt-3" to="/contact">Ask about fees or timings</Link>
  </aside></section></div>;
};
export default Register;
