import { Link } from "react-router-dom";
import { ArrowRight, PieChart, PencilLine, MessageCircle } from "lucide-react";
import AcademyScene from "../components/experience/AcademyScene";
import { programmes } from "../data/servicesContent";

const steps = [
  { icon: PieChart, title: "See it", copy: "Shade half a circle together." },
  { icon: PencilLine, title: "Try it", copy: "Split the circle into quarters." },
  { icon: MessageCircle, title: "Explain it", copy: "Why do two quarters make a half?" },
];

export default function About() {
  const moments = programmes.flatMap(p => p.achievements)
    .filter(a => ["primary-project", "middle-performance"].includes(a.id));
  return (
    <div className="ea-x-page about">
      <div className="page-lead">
        <h1>About Efforts Academy</h1>
        <AcademyScene models={["bulb"]} compact />
      </div>
      <section className="ea-x-wrap ea-x-story">
        <div>
          <h2>Room for every <em>“why?”</em></h2>
          <p>In our small batches for Classes 1–10, there’s time to ask questions and work through tricky steps together.</p>
          <Link to="/gallery">See student work <ArrowRight size={16} /></Link>
        </div>
        <div className="ea-x-photos">
          {moments.map(a => (
            <figure key={a.id}>
              <img src={`${import.meta.env.BASE_URL}services-media/${a.image}`} alt={a.achievement} />
              <figcaption>{a.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="ea-x-wrap">
        <div className="lesson">
          <h2>Inside a maths lesson</h2>
          <ol>
            {steps.map(({ icon: Icon, title, copy }) => (
              <li key={title}>
                <span aria-hidden="true"><Icon size={19} /></span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <Link className="ea-x-btn" to="/services">Explore programmes <ArrowRight size={17}/></Link>
      </section>
    </div>
  );
}
