
import { useEffect, useMemo, useState } from "react";
import "./App.css";

const consultantCategories = [
  {
    name: "Software Development",
    subcategories: [
      "Web Development",
      "App Development",
      "Full Stack Development",
      "Software Architecture",
    ],
  },
  {
    name: "Data & AI",
    subcategories: [
      "Data Science",
      "Machine Learning",
      "Artificial Intelligence",
      "Data Analytics",
    ],
  },
  {
    name: "Cloud & DevOps",
    subcategories: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "DevOps Engineering",
    ],
  },
  {
    name: "Cybersecurity",
    subcategories: [
      "Network Security",
      "Ethical Hacking",
      "Security Auditing",
    ],
  },
  {
    name: "Engineering",
    subcategories: [
      "Mechanical Engineering",
      "Electrical Engineering",
      "Civil Engineering",
    ],
  },
  {
    name: "IT Consulting",
    subcategories: [
      "IT Strategy",
      "Digital Transformation",
      "Technology Consulting",
    ],
  },
];

const categories = [
  { icon: "⌘", name: "Web Development", color: "lavender", count: "120+ experts" },
  { icon: "▣", name: "Mobile App Development", color: "blue", count: "85+ experts" },
  { icon: "☁", name: "Cloud & DevOps", color: "mint", count: "64+ experts" },
  { icon: "✳", name: "AI & Data Science", color: "pink", count: "92+ experts" },
  { icon: "⬡", name: "Cybersecurity", color: "peach", count: "48+ experts" },
  { icon: "⚙", name: "Software Architecture", color: "lavender", count: "56+ experts" },
];

const newConsultants = [
  { name: "Aarav Mehta", role: "Full Stack Developer", rating: "4.8", reviews: "12", image: "photo-1500648767791-00dcc994a43e", tag: "NEW" },
  { name: "Sneha Sharma", role: "Data Scientist", rating: "4.7", reviews: "8", image: "photo-1534528741775-53994a69daeb", tag: "NEW" },
  { name: "Rohan Verma", role: "DevOps Engineer", rating: "4.9", reviews: "15", image: "photo-1506794778202-cad84cf45f1d", tag: "NEW" },
  { name: "Diya Patel", role: "UI/UX Designer", rating: "4.8", reviews: "10", image: "photo-1531123897727-8f129e1688ce", tag: "NEW" },
];

const featuredConsultants = [
  { name: "Karan Singh", role: "Software Architect", rating: "5.0", reviews: "120", image: "photo-1507003211169-0a1dd7228f2d", tag: "FEATURED" },
  { name: "Isha Kapoor", role: "Cloud Engineer", rating: "4.9", reviews: "95", image: "photo-1544005313-94ddf0286df2", tag: "FEATURED" },
  { name: "Devansh Gupta", role: "Cybersecurity Expert", rating: "5.0", reviews: "80", image: "photo-1506794778202-cad84cf45f1d", tag: "FEATURED" },
  { name: "Riya Nair", role: "Data Analyst", rating: "4.9", reviews: "73", image: "photo-1534528741775-53994a69daeb", tag: "FEATURED" },
];

const consultantPlans = [
  {
    name: "Starter",
    label: "For individuals",
    description: "Build your presence in the technical consulting community.",
    features: ["Basic consultant profile", "Directory listing", "Skills and expertise display", "Standard visibility"],
  },
  {
    name: "Professional",
    label: "For growing experts",
    description: "Showcase your experience and reach more potential clients.",
    features: ["Everything in Starter", "Enhanced profile", "Portfolio showcase", "Priority profile visibility"],
  },
  {
    name: "Premium",
    label: "For established consultants",
    description: "Stand out with enhanced visibility and professional tools.",
    features: ["Everything in Professional", "Premium profile placement", "Featured opportunities", "Enhanced profile highlights"],
  },
  {
    name: "Exclusive Partner",
    label: "For strategic partners",
    description: "A high-visibility partnership option for experienced experts.",
    features: ["Partner profile recognition", "Premium visibility", "Exclusive partner designation", "Priority exposure"],
  },
];

const clientPlans = [
  {
    name: "Basic",
    label: "For individuals",
    description: "Start exploring technical talent for your project.",
    features: ["Browse consultant profiles", "Explore expertise categories", "Basic project discovery", "Contact information guidance"],
  },
  {
    name: "Growth",
    label: "For growing teams",
    description: "Find specialists as your business needs evolve.",
    features: ["Everything in Basic", "Save shortlisted consultants", "Refined talent discovery", "Project enquiry support"],
  },
  {
    name: "Business",
    label: "For active businesses",
    description: "Discover technical professionals for ongoing work.",
    features: ["Everything in Growth", "Multiple project enquiries", "Advanced consultant discovery", "Business-focused support"],
  },
  {
    name: "Enterprise",
    label: "For larger organisations",
    description: "Discover specialist talent for broader business needs.",
    features: ["Everything in Business", "Organisation-level enquiries", "Dedicated support enquiry", "Enterprise-focused discovery"],
  },
];

function Logo() {
  return (
   <a className="brand" href="#home" aria-label="TechBridge home">
  <span className="brand-mark">T</span>
  <span>Tech<span className="brand-accent">Bridge</span></span>
</a>
  );
}

function ConsultantCard({ person }) {
  return (
    <article className="consultant-card">
      <span className={`member-tag ${person.tag === "NEW" ? "new-tag" : ""}`}>
        {person.tag}
      </span>
      <img
        className="consultant-avatar"
        src={`https://images.unsplash.com/${person.image}?auto=format&fit=crop&w=180&h=180&q=85`}
        alt={`Demo profile portrait of ${person.name}`}
      />
      <div className="consultant-details">
        <h3>{person.name}</h3>
        <p>{person.role}</p>
        <div className="rating"><span>★</span> {person.rating} <small>({person.reviews} reviews)</small></div>
      </div>
      <a className="profile-link" href="#find-consultants">View Profile <span>↗</span></a>
    </article>
  );
}

function ConsultantSection({ title, subtitle, people, featured = false }) {
  return (
    <section className="member-section">
      <div className="section-heading member-heading">
        <div className="heading-icon">{featured ? "★" : "✦"}</div>
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <a href="#find-consultants" className="view-all">View all <span>→</span></a>
      </div>
      <div className="consultant-grid">
        {people.map((person) => <ConsultantCard key={person.name} person={person} />)}
      </div>
    </section>
  );
}


function ConsultantRegistration() {
  const [message, setMessage] = useState("");

  async function handleRegistration(event) {
    event.preventDefault();
    setMessage("Registration backend se connect karna abhi baaki hai.");
  }

  return (
    <section className="registration-section content-wrap" id="consultant-register">
      <div className="center-heading">
        <span className="section-kicker">JOIN TECHBRIDGE</span>
        <h2>Consultant <span>Registration</span></h2>
        <p>Create your professional consultant profile.</p>
      </div>

      <form className="registration-form" onSubmit={handleRegistration}>
        <div className="registration-fields">
          <label>Full Name *
            <input name="name" required placeholder="Your full name" />
          </label>

          <label>Email Address *
            <input name="email" type="email" required placeholder="you@example.com" />
          </label>

          <label>Professional Title *
            <input name="title" required placeholder="e.g. Full Stack Developer" />
          </label>

          <label>Experience (Years) *
            <input name="experience" type="number" min="0" required placeholder="e.g. 5" />
          </label>

          <label>Consultant Category *
            <select name="category" required defaultValue="">
              <option value="" disabled>Select category</option>
              {consultantCategories.map((category) => (
                <option key={category.name}>{category.name}</option>
              ))}
            </select>
          </label>

          <label>Specialisation / Skills *
            <input name="skills" required placeholder="React, Python, AWS..." />
          </label>

          <label>Hourly Budget (INR) *
            <input name="budget" type="number" min="0" required placeholder="e.g. 1500" />
          </label>

          <label>Availability *
            <select name="availability" required defaultValue="">
              <option value="" disabled>Select availability</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Weekends</option>
              <option>Project-based</option>
            </select>
          </label>

          <label>GitHub Profile
            <input name="github" type="url" placeholder="https://github.com/username" />
          </label>

          <label>LinkedIn Profile
            <input name="linkedin" type="url" placeholder="https://linkedin.com/in/username" />
          </label>

          <label className="registration-full">Portfolio URL
            <input name="portfolio" type="url" placeholder="https://yourportfolio.com" />
          </label>

          <label className="registration-full">Professional Bio *
            <textarea name="bio" rows="4" required placeholder="Tell clients about your expertise..." />
          </label>
        </div>

        <button className="contact-submit" type="submit">
          Register as Consultant →
        </button>

        {message && <p className="contact-feedback">{message}</p>}
      </form>
    </section>
  );
}

export default function App() {
  const [skill, setSkill] = useState("");
  const [location, setLocation] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const sections = [
      "home",
      "find-consultants",
      "categories",
      "join",
      "membership",
      "contact",
    ];

    const activeNames = {
      home: "home",
      "find-consultants": "find",
      categories: "categories",
      join: "project",
      membership: "membership",
      contact: "contact",
    };

    const handleScroll = () => {
      let current = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= 80) {
          current = id;
        }
      });

      setActiveLink(activeNames[current]);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [contactMessage, setContactMessage] = useState("");

  const searchMessage = useMemo(() => {
    if (!skill && !location) return "";
    return `Search selected: ${skill || "All skills"}${location ? ` · ${location}` : ""}`;
  }, [skill, location]);

  function handleSearch(event) {
    event.preventDefault();
    document.getElementById("find-consultants")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="website" id="home">
     <header className="site-header">
  <div className="nav-inner">
    <Logo />

    <button
      className="menu-toggle"
      onClick={() => setMobileMenu(!mobileMenu)}
      aria-label="Toggle navigation"
      aria-expanded={mobileMenu}>
      {mobileMenu ? "✕" : "☰"}
    </button>

    <nav className={mobileMenu ? "main-nav nav-open" : "main-nav"}>
      <a className={activeLink === "home" ? "active" : ""} href="#home" onClick={() => setMobileMenu(false)}>Home</a>
      <a
  className={activeLink === "find" ? "active" : ""}
  href="#find-consultants"
  onClick={() => {
    setActiveLink("find");
    setMobileMenu(false);
  }}
>
  Find Consultants
</a>
      <a className={activeLink === "categories" ? "active" : ""} href="#categories" onClick={() => setMobileMenu(false)}>Consultant Categories</a>
      <a className={activeLink === "membership" ? "active" : ""} href="#membership" onClick={() => setMobileMenu(false)}>Membership Plans</a>
      <a className={activeLink === "project" ? "active" : ""} href="#join" onClick={() => setMobileMenu(false)}>Post a Project</a>
      <a className={activeLink === "contact" ? "active" : ""} href="#contact" onClick={() => setMobileMenu(false)}>Contact Us</a>
    </nav>

    <div className="nav-actions">
      <a className="login-link" href="#login">Login</a>
      <a className="register-btn" href="#join">Register <span>↗</span></a>
    </div>
  </div>
</header>

      <main>
        <section className="hero">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> CONNECT · COLLABORATE · GROW</div>
              <h1>Find the Right <span>Technical Expert</span> for Your Next Project</h1>
              <p className="hero-description">
                Get expert guidance in technology planning, consulting, and software development.
                Connect with professionals who turn complex challenges into real progress.
              </p>
              <div className="hero-buttons">
                <a href="#find-consultants" className="button button-primary">⌕ &nbsp; Find a Technical Consultant <span>→</span></a>
                <a href="#categories" className="button button-outline">▦ &nbsp; Explore Categories</a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars">
                  <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=70" alt="" />
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=70" alt="" />
                  <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=70" alt="" />
                </div>
                <p><strong>Expertise that moves you forward</strong><br /><span>Find the right people for the right work.</span></p>
              </div>
            </div>
            <div className="hero-visual">
              <img
                className="hero-photo"
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=90"
                alt="Technology professionals collaborating around a laptop"
              />
              <div className="photo-shade" />
              <div className="floating-card code-card"><span>〈 / 〉</span><small>Build better</small></div>
              <div className="floating-card cloud-card"><span>☁</span><small>Cloud ready</small></div>
              <div className="floating-note"><span className="note-icon">✦</span><div><strong>Ideas to impact</strong><small>Expert-led solutions</small></div></div>
            </div>
          </div>
          <form className="search-panel" onSubmit={handleSearch} id="find-consultants">
            <label className="search-field">
              <span className="search-icon">⌕</span>
              <select value={skill} onChange={(e) => setSkill(e.target.value)} aria-label="Select expertise">
                <option value="">Search by skills or category...</option>
                <option>Web Development</option>
                <option>Python</option>
                <option>Java</option>
                <option>Cloud & DevOps</option>
                <option>AI & Data Science</option>
                <option>Cybersecurity</option>
                <option>Software Architecture</option>
              </select>
            </label>
            <label className="search-field location-field">
              <span className="search-icon">⌖</span>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location (Optional)" aria-label="Location" />
            </label>
            <button className="search-button" type="submit">⌕ &nbsp; Search <span>→</span></button>
            {searchMessage && <span className="search-feedback">{searchMessage}</span>}
          </form>
        </section>

        <section className="categories-section content-wrap" id="categories">
          <div className="center-heading">
            <span className="section-kicker">EXPLORE EXPERTISE</span>
            <h2>Consultant <span>Categories</span></h2>
            <p>Browse through specialised technical expertise</p>
          </div>
          <div className="category-hierarchy">
     {consultantCategories.map((category) => (
    <div className="hierarchy-card" key={category.name}>
      <h3>{category.name}</h3>

      <ul>
        {category.subcategories.map((sub) => (
          <li key={sub}>{sub}</li>
        ))}
      </ul>
    </div>
  ))}
   </div>
          <div className="category-grid">
            {categories.map((category) => (
              <a href="#find-consultants" className={`category-card ${category.color}`} key={category.name}>
                <span className="category-symbol">{category.icon}</span>
                <h3>{category.name}</h3>
                <p>{category.count}</p>
                <span className="category-arrow">↗</span>
              </a>
            ))}
          </div>
        </section>

        <div className="content-wrap directory-sections">
          <ConsultantSection title="New Consultants" subtitle="Meet our newest technical experts (last 30 days)" people={newConsultants} />
          <ConsultantSection title="Featured Consultants" subtitle="Experienced professionals highlighted on our platform" people={featuredConsultants} featured />
          <p className="demo-disclaimer">Profile cards shown are illustrative demo content, not verified member listings.</p>
        </div>

        <section className="join-banner content-wrap" id="join">
          <div className="join-decoration">✦</div>
          <div className="join-copy">
            <span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>Ready to get started?</h2>
            <p>Join a growing community of skilled consultants and ambitious businesses.</p>
          </div>
          <div className="join-actions">
            <a href="#membership" className="button button-primary">♙ &nbsp; Join as a Consultant <span>→</span></a>
            <a href="#post-project" className="button button-outline">▣ &nbsp; Post a Project</a>
          </div>
        </section>


<section className="plans-section content-wrap" id="membership">
  <div className="center-heading">
    <span className="section-kicker">FLEXIBLE MEMBERSHIP</span>
    <h2>Membership <span>Plans</span></h2>
    <p>Choose the membership that matches your goals.</p>
  </div>

  <div className="plan-group">
    <div className="plan-group-heading">
      <div>
        <span className="section-kicker">GROW YOUR EXPERTISE</span>
        <h2>Plans for Consultants</h2>
      </div>
      <p>Build your profile and connect with potential clients.</p>
    </div>

    <div className="plans-grid">
      {consultantPlans.map((plan, index) => (
        <article className={`plan-card ${index === 2 ? "plan-highlight" : ""}`} key={plan.name}>
          {index === 2 && <span className="plan-badge">POPULAR</span>}
          <span className="plan-label">{plan.label}</span>
          <h3>{plan.name}</h3>
          <p className="plan-description">{plan.description}</p>
          <div className="plan-price">To Be Announced</div>
          <span className="plan-price-note">Pricing to be confirmed</span>
          <div className="plan-divider" />
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}><span>✓</span>{feature}</li>
            ))}
          </ul>
          <a href="#contact" className="plan-button">Enquire Now <span>→</span></a>
        </article>
      ))}
    </div>
  </div>

  <div className="plan-group">
    <div className="plan-group-heading">
      <div>
        <span className="section-kicker">FIND THE RIGHT TALENT</span>
        <h2>Plans for Clients</h2>
      </div>
      <p>Discover the right technical professionals for your projects.</p>
    </div>

    <div className="plans-grid">
      {clientPlans.map((plan) => (
        <article className="plan-card" key={plan.name}>
          <span className="plan-label">{plan.label}</span>
          <h3>{plan.name}</h3>
          <p className="plan-description">{plan.description}</p>
          <div className="plan-price">To Be Announced</div>
          <span className="plan-price-note">Pricing to be confirmed</span>
          <div className="plan-divider" />
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}><span>✓</span>{feature}</li>
            ))}
          </ul>
          <a href="#contact" className="plan-button">Enquire Now <span>→</span></a>
        </article>
      ))}
    </div>
  </div>

  <p className="plans-note">
    Consultant featured placement is available at $50/month as specified in the project brief.
    Other membership pricing and benefits are subject to confirmation.
  </p>
</section>

<section className="contact-section content-wrap" id="contact">
  <div className="contact-intro">
    <span className="section-kicker">WE'RE HERE TO HELP</span>
    <h2>Let's start a <span>conversation.</span></h2>
    <p>Have a question about consultants, projects or partnerships? Send us a message.</p>
    <div className="contact-detail">
      <span>✦</span>
      <div><strong>TechBridge Support</strong><small>For consultant and client enquiries</small></div>
    </div>
  </div>

  <form className="contact-form" onSubmit={(event) => {
    event.preventDefault();
    setContactMessage("Thank you! Your form has been completed. Submission is currently a demo and is not sent to a server.");
  }}>
    <div className="contact-fields">
      <label>
        Full Name *
        <input type="text" name="name" placeholder="Enter your name" required />
      </label>
      <label>
        Email Address *
        <input type="email" name="email" placeholder="you@example.com" required />
      </label>
      <label>
        Subject *
        <input type="text" name="subject" placeholder="How can we help?" required />
      </label>
      <label>
        Enquiry Type *
        <select name="enquiryType" required defaultValue="">
          <option value="" disabled>Select enquiry type</option>
          <option>Consultant support</option>
          <option>Client support</option>
          <option>Billing</option>
          <option>Partnership</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        Company Name
        <input type="text" name="company" placeholder="Your company (optional)" />
      </label>
      <label>
        I am a *
        <select name="userType" required defaultValue="">
          <option value="" disabled>Select one</option>
          <option>Consultant</option>
          <option>Client</option>
          <option>Other</option>
        </select>
      </label>
      <label className="contact-full">
        Message *
        <textarea name="message" rows="5" placeholder="Write your message here..." required />
      </label>
    </div>
    <button className="contact-submit" type="submit">Send Enquiry <span>→</span></button>
    {contactMessage && <p className="contact-feedback" role="status">{contactMessage}</p>}
  </form>
</section>
 <ConsultantRegistration />
      </main>

    <footer className="site-footer">
        <div className="footer-main content-wrap">
          <div className="footer-brand">
            <Logo />
            <p>Your trusted platform to discover technical consultants and move your business forward with expert support.</p>
            <div className="social-links"><a href="#contact" aria-label="LinkedIn">in</a><a href="#contact" aria-label="Twitter">𝕏</a><a href="#contact" aria-label="YouTube">▶</a></div>
          </div>
          <div className="footer-column"><h3>Explore</h3><a href="#home">Home</a><a href="#find-consultants">Find Consultants</a><a href="#categories">Consultant Categories</a><a href="#membership">Membership Plans</a><a href="#post-project">Post a Project</a></div>
          <div className="footer-column"><h3>Support</h3><a href="#contact">Contact Us</a><a href="#contact">FAQs</a><a href="#contact">Privacy Policy</a><a href="#contact">Terms of Service</a></div>
          <div className="footer-column newsletter"><h3>Stay Connected</h3><p>Get platform updates and useful insights.</p><form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit" aria-label="Subscribe">→</button></form></div>
        </div>
        <div className="footer-bottom content-wrap"><span>© 2026 TechBridge. All rights reserved.</span><span>Build · Connect · Grow <b>✦</b></span></div>
      </footer>
    </div>
  );
}
