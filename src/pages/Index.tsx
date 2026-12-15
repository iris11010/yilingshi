import "./profile.css";

const articles = [
  {
    title: "A single dose of cannabidiol modulates the relationship between hippocampal glutamate and learning-related prefrontal activation in individuals at Clinical High Risk of Psychosis",
    authors: "Shi, Y., Davies, C., Wilson, R., Appiah-Kusi, E., Lythgoe, D.J., Modinos, G., & Bhattacharyya, S.",
    journal: "Psychiatry Research: Neuroimaging",
    year: "2025",
    volume: "In Press",
    pages: "112095",
    doi: "10.1016/j.pscychresns.2025.112095",
    posterUrl: "/posters/cbd-hippocampal-prefrontal-poster.pdf",
  },
  {
    title: "The effect of cannabinoids on cognition: A Bayesian meta-analysis",
    authors: "Shi, Y. et al.",
    journal: "Nature Mental Health",
    status: "Forthcoming",
    year: "",
    volume: "",
    pages: "",
    doi: "",
  },
  {
    title: "A systematic evidence map of the association between cannabis use and psychosis-related outcomes across the psychosis continuum: An umbrella review of systematic reviews and meta-analyses",
    authors: "Groening, J., Shi, Y. et al.",
    journal: "Psychiatry Research",
    year: "2023",
    volume: "330",
    pages: "115626",
    doi: "10.1016/j.psychres.2023.115626",
  },
  {
    title: "Analysis of the Prediction of Adolescent Depressive Diseases and the Mediating Effect of Exercise Factors Based on Basic Census Data",
    authors: "Li, Q., Shi, Y. et al.",
    journal: "The Journal of Physical Activity & Health",
    year: "2024",
    volume: "3(3)",
    pages: "65",
    doi: "10.18122/ijpah.3.3.65.boisestate",
  },
];

const presentations = [
  {
    title: "Cannabinoid Effects on Cognition in Psychosis",
    event: "Schizophrenia International Research Society",
    location: "Chicago, IL",
    year: "2025",
    type: "Poster Presentation",
  },
  {
    title: "CBD and Hippocampal-Prefrontal Connectivity in Clinical High Risk",
    event: "European College of Neuropsychopharmacology",
    location: "Barcelona, Spain",
    year: "2023",
    type: "Poster Presentation",
  },
  {
    title: "Neuroimaging Mechanisms of Cannabinoid Effects",
    event: "British Association of Psychopharmacology",
    location: "Manchester, UK",
    year: "2023",
    type: "Poster Presentation",
  },
];

const achievements = [
  {
    title: "King's–China Scholarship Council PhD Scholarship",
    organization: "King's College London & China Scholarship Council",
    year: "2021-2025",
    description: "Full doctoral funding for research on cannabinoids and psychosis",
  },
  {
    title: "Early Career Travel Award",
    organization: "Schizophrenia International Research Society",
    year: "2025",
    description: "Supporting presentation at SIRS conference in Chicago",
  },
  {
    title: "Brain Charity Travel Award",
    organization: "The Brain Charity",
    year: "2023, 2025",
    description: "Travel funding for international conference presentations",
  },
];

const posters = import.meta.env.BASE_URL + "posters/";

export default function Index() {
  return (
    <main className="profile" id="top">
      <header id="contact">
        <h1>Yiling Shi <span lang="zh">石依灵</span></h1>
        <div>
          <strong>Postdoctoral Researcher</strong><br />
          <a href="https://www.suat-sz.edu.cn/en/">Shenzhen University of Advanced Technology</a>
          <p><a href="mailto:yiling.shi@kcl.ac.uk">yiling.shi@kcl.ac.uk</a> · <a href="https://www.linkedin.com/in/yiling-%E4%BE%9D%E7%81%B5-shi-%E7%9F%B3-b09857245/">LinkedIn</a></p>
        </div>
      </header>
      <nav aria-label="Navigation">
        <a href="#highlights">Current Highlights</a>
        <a href="#research">Research</a>
        <a href="#publications">Publications</a>
        <a href={posters}>Posters</a>
        <a href="#about">Short bio</a>
        <a href="#teaching">Teaching</a>
      </nav>
      <article>
        <section id="highlights">
          <h2>Current Highlights</h2>
          <p><time dateTime="2026-12"><strong>December 2026</strong></time> — <em>Nature Mental Health</em> has accepted our paper on cannabinoids and cognitive performance. It will be published soon.</p>
          <p><time dateTime="2026-05"><strong>May 2026</strong></time> — King’s College London formally awarded me a PhD in Psychiatry.</p>
        </section>
        <section id="research">
          <h2>Research</h2>
          <p>My research at Shenzhen University of Advanced Technology focuses on improving cognitive function. I use neuroimaging, computational modelling and meta-analysis to study cognition.</p>
          <p>At King’s College London, I studied how cannabinoids affect learning and memory, and how these effects relate to psychosis.</p>
          <ul id="projects" aria-label="Research projects">
            <li id="pupil-age">Pupil-Age — a study of how pupil responses vary with age.</li>
            <li id="pbf-emotion">PBF-Emotion — a study of whether pupil biofeedback can help people regulate their emotions.</li>
            <li><a href="https://sites.google.com/view/cantrips/about?pli=1&amp;authuser=0">CANTRIPS</a> — a longitudinal study of cannabis use, cognition and psychotic symptoms.</li>
          </ul>
          <details id="skills">
            <summary>Methods and skills</summary>
            <p><strong>Bayesian meta-analysis</strong><br />
              I used hierarchical Bayesian models to combine evidence from 62 randomised trials of THC and CBD.
            </p>
            <p><strong>Machine learning</strong><br />
              I used XGBoost to explore which factors might explain differences in cognitive outcomes across studies.
              I used cross-validation to assess predictive performance and SHAP to interpret individual predictions.
            </p>
            <p><strong>Neuroimaging</strong><br />
              I combined fMRI and magnetic resonance spectroscopy (¹H-MRS) with behavioural data.
              My imaging tools include FSL (FEAT and MELODIC) and XBAM.{" "}
              <a href={posters + "Yiling_Shi_FSL.jpg"}>FSL certificate</a>
            </p>
            <p><strong>Research computing</strong><br />
              I use Python, R and MATLAB for data analysis and build reproducible workflows for high-performance computing.
            </p>
            <p><strong>Clinical research</strong><br />
              My work on CANTRIPS included ethics applications, clinical interviews, study coordination and online task design with Gorilla.{" "}
              <a href={posters + "GCP%20Certificate_Yiling%20Shi_2.jpg"}>Good Clinical Practice certificate</a>
            </p>
          </details>
        </section>
        <section id="publications">
          <h2>Publications</h2>
          {articles.filter(a => a.status === "Forthcoming").map(a => (
            <div className="paper" key={a.title} style={{ gridTemplateColumns: "1fr" }}>
              <div><strong>{a.status}</strong> — {a.title}
                <small>{a.authors} <em>{a.journal}</em>.</small>
              </div>
            </div>
          ))}
          {articles.filter(a => a.doi && !a.status).sort((a,b) => Number(b.year) - Number(a.year)).map(a => (
            <div className="paper" key={a.doi}>
              <span>{a.year}</span>
              <div><a href={"https://doi.org/" + a.doi}>{a.title}</a>
                <small>{a.authors} <em>{a.journal}</em>.</small>
              </div>
            </div>
          ))}
          <details>
            <summary>Conference presentations</summary>
            <ul>{presentations.map(p => <li key={p.title}>{p.title}. {p.type}, {p.event}, {p.location}, {p.year}.</li>)}</ul>
          </details>
        </section>
        <section id="about">
          <h2>Short bio</h2>
          <p>I’m a postdoctoral researcher at Shenzhen University of Advanced Technology. I earned my PhD in Psychiatry and MSc in Psychiatric Research (Distinction) at King’s College London. I studied medicine at Central South University.</p>
          <details>
            <summary>Awards and funding</summary>
            <ul>{achievements.map(a => <li key={a.title}>{a.title}, {a.organization} ({a.year})</li>)}</ul>
          </details>
        </section>
        <section id="teaching">
          <h2>Teaching and clinical experience</h2>
          <p>At King’s College London, I taught research methods and supervised MSc dissertations. My clinical training at Second Xiangya Hospital included psychiatry and general medical care.</p>
        </section>
        <a href="#top">Back to top ↑</a>
      </article>
    </main>
  );
}
