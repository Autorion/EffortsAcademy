import { Link } from "react-router-dom";
import AcademyScene from "../components/experience/AcademyScene";
const schemes = [
  {
    title: "Scholarship Scheme",
    desc: "Your child’s entrance test score determines the scholarship amount.",
    benefits: ["Up to 50% fee waiver", "Based on entrance test", "Renewable every year", "Open to all standards"],
  },
  {
    title: "Early Admission Offer",
    desc: "New students may qualify for a tuition discount by registering before the term begins.",
    benefits: ["15% off tuition", "Priority batch selection", "Free study material", "Valid for new admissions"],
  },
  {
    title: "Referral Program",
    desc: "When a friend enrols through your referral, both families can receive a fee discount.",
    benefits: ["10% off for your family", "10% off for the new family", "No limit on referrals", "Instant reward"],
  },
  {
    title: "Merit Based Discount",
    desc: "Students who score above 90% in class exams can apply for a fee reduction.",
    benefits: ["20% merit discount", "Based on exam results", "Applicable every term", "Certificate of merit"],
  },
];

export default function Schemes() {
  return (
    <div className="fees-page">
      <div className="page-lead">
        <h1>Scholarships &amp; fee support</h1>
        <AcademyScene models={["medal", "certificate"]} compact />
      </div>
      <section className="fee-list" aria-label="Fee support options">
        <p>Check current availability and deadlines with the academy.</p>
        {schemes.map(({ title, desc, benefits }) => (
          <details key={title}>
            <summary>
              <span>{title}</span>
              <strong>{benefits[0]}</strong>
            </summary>
            <p>{desc}</p>
            <ul>{benefits.slice(1).map(item => <li key={item}>{item}</li>)}</ul>
            <Link to={`/contact?scheme=${encodeURIComponent(title)}`} aria-label={`Enquire about ${title}`}>
              Check eligibility →
            </Link>
          </details>
        ))}
      </section>
    </div>
  );
}
