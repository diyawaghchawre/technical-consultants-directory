
import { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router-dom";
import "./App.css";


const consultantCategories = [
  {
    name: "Software Development",
    subcategories: [
      {
        name: "Web Development",
        specialisations: ["WordPress Development", "React Development", "Node.js Development"],
      },
      {
        name: "App Development",
        specialisations: ["Android Development", "iOS Development", "Flutter Development"],
      },
      {
        name: "Full Stack Development",
        specialisations: ["MERN Stack Development", "MEAN Stack Development", "Python Full Stack Development"],
      },
      {
        name: "Software Architecture",
        specialisations: ["Microservices Architecture", "Enterprise Architecture", "API Architecture"],
      },
    ],
  },
  {
    name: "Data & AI",
    subcategories: [
      {
        name: "Data Science",
        specialisations: ["Data Analysis", "Predictive Modelling", "Data Visualisation"],
      },
      {
        name: "Machine Learning",
        specialisations: ["Supervised Learning", "Deep Learning", "Natural Language Processing"],
      },
      {
        name: "Artificial Intelligence",
        specialisations: ["Generative AI", "AI Chatbots", "Computer Vision"],
      },
      {
        name: "Data Analytics",
        specialisations: ["Business Intelligence", "Power BI", "Tableau Analytics"],
      },
    ],
  },
  {
    name: "Cloud & DevOps",
    subcategories: [
      {
        name: "AWS",
        specialisations: ["AWS Solutions Architecture", "AWS Cloud Migration", "AWS Security"],
      },
      {
        name: "Microsoft Azure",
        specialisations: ["Azure Administration", "Azure DevOps", "Azure Cloud Security"],
      },
      {
        name: "Google Cloud",
        specialisations: ["Google Cloud Architecture", "Google Kubernetes Engine", "Cloud Data Engineering"],
      },
      {
        name: "DevOps Engineering",
        specialisations: ["CI/CD Pipelines", "Docker & Kubernetes", "Infrastructure Automation"],
      },
    ],
  },
  {
    name: "Cybersecurity",
    subcategories: [
      {
        name: "Network Security",
        specialisations: ["Firewall Management", "Network Monitoring", "VPN Security"],
      },
      {
        name: "Ethical Hacking",
        specialisations: ["Penetration Testing", "Web Application Testing", "Vulnerability Assessment"],
      },
      {
        name: "Security Auditing",
        specialisations: ["Security Compliance", "Risk Assessment", "Security Governance"],
      },
    ],
  },
  {
    name: "Engineering",
    subcategories: [
      {
        name: "Mechanical Engineering",
        specialisations: ["CAD Design", "Product Design", "Thermal Engineering"],
      },
      {
        name: "Electrical Engineering",
        specialisations: ["Power Systems", "Control Systems", "Electrical Design"],
      },
      {
        name: "Civil Engineering",
        specialisations: ["Structural Engineering", "Construction Planning", "Transportation Engineering"],
      },
    ],
  },
  {
    name: "IT Consulting",
    subcategories: [
      {
        name: "IT Strategy",
        specialisations: ["IT Roadmap Planning", "Technology Assessment", "IT Governance"],
      },
      {
        name: "Digital Transformation",
        specialisations: ["Business Process Automation", "Cloud Transformation", "Legacy Modernisation"],
      },
      {
        name: "Technology Consulting",
        specialisations: ["Technology Advisory", "System Integration", "Technical Project Management"],
      },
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
function ConsultantProfileRoute() {
 const slug = window.location.pathname.split("/").filter(Boolean).pop() || "";

  const allConsultants = [
    ...newConsultants,
    ...featuredConsultants
  ];

  const person = allConsultants.find((consultant) =>
    consultant.name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") === slug
  );

  return <ConsultantProfilePage person={person} />;
}

function ConsultantProfilePage({ person }) {
  if (!person) {
    return (
      <section className="content-wrap">
        <h2>Consultant not found</h2>
        <a href="/">Back to Home</a>
      </section>
    );
  }

  return (
    <section className="consultant-profile-page content-wrap">
      <img
        src={`https://images.unsplash.com/${person.image}?auto=format&fit=crop&w=300&h=300&q=85`}
        alt={person.name}
      />

      <h1>{person.name}</h1>
      <h3>{person.role}</h3>
      <p>Rating: ★ {person.rating} ({person.reviews} reviews)</p>
      <p>Consultant Category: {person.tag}</p>

      <a href="/">Back to Consultants</a>
    </section>
  );
}

function ConsultantCard({ person }) {
  const [showProfile, setShowProfile] = useState(false);

  const profileSlug = person.name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const profileUrl = `${window.location.origin}/consultant/${profileSlug}`;

  function copyProfileLink() {
    navigator.clipboard.writeText(profileUrl);
    alert("Consultant profile URL copied!");
  }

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
        <div className="rating">
          <span>★</span> {person.rating}
          <small>({person.reviews} reviews)</small>
        </div>
      </div>

      <button
        className="profile-link"
        type="button"
        onClick={() => setShowProfile(!showProfile)}
      >
        {showProfile ? "Close Profile" : "View Profile"} ↗
      </button>

      {showProfile && (
        <div className="consultant-expanded-profile">
          <h4>Consultant Profile</h4>
          <p><strong>Name:</strong> {person.name}</p>
          <p><strong>Professional Title:</strong> {person.role}</p>
          <p><strong>Skills:</strong> {person.skills || "Not provided in demo profile"}</p>
          <p><strong>Location:</strong> {person.location || "Not provided in demo profile"}</p>
          <p><strong>Experience:</strong> {person.experience || "Not provided in demo profile"}</p>
          <p><strong>Rating:</strong> {person.rating} / 5</p>
          <p><strong>Reviews:</strong> {person.reviews}</p>

          <p><strong>Profile URL:</strong></p>
          <a href={profileUrl} target="_blank" rel="noreferrer">
            {profileUrl}
          </a>

          <button
            type="button"
            className="contact-submit"
            onClick={copyProfileLink}
          >
            Copy Profile URL
          </button>
        </div>
      )}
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

  
function handleRegistration(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const consultantData = Object.fromEntries(formData.entries());

  localStorage.setItem(
    "techbridgeConsultantProfile",
    JSON.stringify(consultantData)
  );
  window.dispatchEvent(new Event("consultantProfileUpdated"));
  setMessage("Consultant profile submitted successfully! (Frontend Demo)");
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
            <input name="full_name" required placeholder="Your full name" />
          </label>

          <label>Email Address *
            <input name="email" type="email" required placeholder="you@example.com" />
          </label>

          <label>Professional Title *
            <input name="title" required placeholder="e.g. Full Stack Developer" />
          </label>

          <label>Location *
            <input name="location" required placeholder="City, Country" />
          </label>

          <label>Technical Skills *
            <input name="skills" required placeholder="React, Python, AWS..." />
          </label>

          <label>Programming Languages *
            <input name="programming_languages" required placeholder="JavaScript, Python, Java..." />
          </label>

          <label>Spoken Languages *
            <input name="spoken_languages" required placeholder="English, Hindi..." />
          </label>

          <label>Experience (Years) *
            <input name="experience" type="number" min="0" required />
          </label>

          <label>Consultant Category *
            <select name="category" required defaultValue="">
              <option value="" disabled>Select category</option>
              {consultantCategories.map((category) => (
                <option key={category.name}>{category.name}</option>
              ))}
            </select>
          </label>

          <label>Hourly Rate (USD) *
            <input name="hourly_rate" type="number" min="1" required placeholder="e.g. 50" />
          </label>

          <label>30-Minute Consultation Fee (USD) *
            <input name="fee_30" type="number" min="0" required />
          </label>

          <label>60-Minute Consultation Fee (USD) *
            <input name="fee_60" type="number" min="0" required />
          </label>

          <label>Working Days *
            <input name="working_days" required placeholder="Monday to Friday" />
          </label>

          <label>Working Hours Start *
            <input name="start_time" type="time" required />
          </label>

          <label>Working Hours End *
            <input name="end_time" type="time" required />
          </label>

          <label>Timezone *
            <input name="timezone" required placeholder="e.g. Asia/Kolkata" />
          </label>

          <label>Availability *
            <select name="availability" required defaultValue="">
              <option value="" disabled>Select availability</option>
              <option>Available</option>
              <option>Busy</option>
              <option>Not Available</option>
            </select>
          </label>

          <label>GitHub Profile
            <input
              name="github"
              type="url"
              pattern="https://github\.com/.+"
              title="Enter a URL starting with https://github.com/"
              placeholder="https://github.com/username"
            />
          </label>

          <label>LinkedIn Profile
            <input
              name="linkedin"
              type="url"
              pattern="https://(www\.)?linkedin\.com/in/.+"
              title="Enter a LinkedIn URL starting with https://linkedin.com/in/"
              placeholder="https://linkedin.com/in/username"
            />
          </label>

     <label className="registration-full">Portfolio URL
   <input
    name="portfolio"
    type="url"
    pattern="https://.+"
    title="Enter a valid portfolio URL starting with https://"
    placeholder="https://yourportfolio.com"
  />
</label>

          <label className="registration-full">Professional Summary *
            <textarea name="summary" rows="4" required placeholder="Describe your expertise and experience..." />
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
  function ClientRegistration() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    company_name: "",
    company_website: "",
    phone: "",
    country: "",
    company_size: "",
    help_required: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Client registration submitted successfully! (Frontend Demo)");
  };

  return (
    <section className="registration-section content-wrap portfolio-management-section">
  
      <div className="center-heading">
        <span className="section-kicker">JOIN TECHBRIDGE</span>
        <h2>Client <span>Registration</span></h2>
        <p>Create your TechBridge client account.</p>
      </div>

      <form className="registration-form" onSubmit={handleSubmit}>
        <div className="registration-fields">

          <label>Full Name *
            <input name="full_name" value={form.full_name} onChange={handleChange} required />
          </label>

          <label>Work Email *
            <input name="email" type="email" value={form.email} onChange={handleChange} required />
          </label>

          <label>Password *
            <input name="password" type="password" minLength="8" value={form.password} onChange={handleChange} required />
          </label>

          <label>Company Name *
            <input name="company_name" value={form.company_name} onChange={handleChange} required />
          </label>

          <label>Company Website
            <input name="company_website" type="url" value={form.company_website} onChange={handleChange} />
          </label>

          <label>Phone Number
            <input name="phone" value={form.phone} onChange={handleChange} />
          </label>

          <label>Country
            <input name="country" value={form.country} onChange={handleChange} />
          </label>

          <label>Company Size
            <select name="company_size" value={form.company_size} onChange={handleChange}>
              <option value="">Select company size</option>
              <option value="1-10">1-10 employees</option>
              <option value="11-50">11-50 employees</option>
              <option value="51-200">51-200 employees</option>
              <option value="201-500">201-500 employees</option>
              <option value="500+">500+ employees</option>
            </select>
          </label>

          <label className="registration-full">What Help Do You Need?
            <textarea name="help_required" rows="4" value={form.help_required} onChange={handleChange} />
          </label>

        </div>

        <button className="contact-submit" type="submit">
          Create Client Account →
        </button>

        {message && <p className="contact-feedback">{message}</p>}
      </form>
    </section>
  );
}


function LoginSection() {
  const [role, setRole] = useState("consultant");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

 
function handleLogin(event) {
  event.preventDefault();

  if (!email.trim() || !password.trim()) {
    setMessage("Please enter email and password.");
    return;
  }

  localStorage.setItem("techbridgeUserRole", role);
  window.dispatchEvent(new Event("techbridgeLogin"));
  setMessage("Login successful!");
}


  return (
    <section className="registration-section content-wrap" id="login">
      <div className="center-heading">
        <span className="section-kicker">WELCOME BACK</span>
        <h2>User <span>Login</span></h2>
        <p>Login to access your TechBridge dashboard.</p>
      </div>

      <form className="registration-form" onSubmit={handleLogin}>
        <label>
          Login As
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="consultant">Consultant</option>
            <option value="client">Client</option>
          </select>
        </label>

        <label>
          Email Address
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </label>

        <button className="contact-submit" type="submit">
          Login →
        </button>

        {message && <p className="contact-feedback">{message}</p>}
      </form>
    </section>
  );
}


function ClientDashboard() {
  const projects = [
    {
      name: "Website Development",
      consultant: "Aarav Sharma",
      status: "In Progress",
    },
    {
      name: "Cloud Migration",
      consultant: "Priya Mehta",
      status: "Pending",
    },
  ];

  return (
    <section className="registration-section content-wrap" id="client-dashboard">
      <div className="center-heading">
        <span className="section-kicker">CLIENT AREA</span>
        <h2>Client <span>Dashboard</span></h2>
        <p>Manage your projects, consultations and membership.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>My Projects</h3>
          <h2>{projects.length}</h2>
          <p>Projects created</p>
        </div>

        <div className="dashboard-card">
          <h3>My Bookings</h3>
          <h2>0</h2>
          <p>Upcoming consultations</p>
        </div>

        <div className="dashboard-card">
          <h3>Membership Plan</h3>
          <h2>Free</h2>
          <p>Current client plan</p>
        </div>
      </div>

      <div className="dashboard-projects">
        <h3>My Projects</h3>

        {projects.map((project, index) => (
          <div className="dashboard-project" key={index}>
            <div>
              <h4>{project.name}</h4>
              <p>Consultant: {project.consultant}</p>
            </div>
            <span>{project.status}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ConsultantDashboard() {
  const profileFields = [
    { label: "Full name", key: "full_name" },
    { label: "Professional title", key: "title" },
    { label: "Technical skills", key: "skills" },
    { label: "Programming languages", key: "programming_languages" },
    { label: "Location", key: "location" },
    { label: "Experience", key: "experience" },
    { label: "Professional summary", key: "summary" },
    { label: "GitHub or LinkedIn profile", key: "social" },
  ];

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("techbridgeConsultantProfile")) || {};
    } catch {
      return {};
    }
  });

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [message, setMessage] = useState("");

  useEffect(() => {
    function updateProfile() {
      try {
        const saved = JSON.parse(
          localStorage.getItem("techbridgeConsultantProfile")
        ) || {};
        setProfile(saved);
        setDraft(saved);
      } catch {
        setProfile({});
        setDraft({});
      }
    }

    window.addEventListener("consultantProfileUpdated", updateProfile);
    return () => {
      window.removeEventListener("consultantProfileUpdated", updateProfile);
    };
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setDraft((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSave(event) {
    event.preventDefault();

    localStorage.setItem(
      "techbridgeConsultantProfile",
      JSON.stringify(draft)
    );

    setProfile(draft);
    setEditing(false);
    setMessage("Profile updated successfully!");

    window.dispatchEvent(new Event("consultantProfileUpdated"));
  }

  const isCompleted = (key) => {
    if (key === "social") {
      return Boolean(profile.github?.trim() || profile.linkedin?.trim());
    }
    return Boolean(profile[key]?.trim());
  };

  const completedFields = profileFields.filter(
    (field) => isCompleted(field.key)
  ).length;

  const completeness = Math.round(
    (completedFields / profileFields.length) * 100
  );

  return (
    <section className="registration-section content-wrap" id="consultant-dashboard">

      <div className="center-heading">
        <span className="section-kicker">CONSULTANT AREA</span>
        <h2>Consultant <span>Dashboard</span></h2>
        <p>Manage your professional profile and membership.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Profile Completion</h3>
          <h2>{completeness}%</h2>
          <div className="completion-track">
            <div
              className="completion-fill"
              style={{ width: `${completeness}%` }}
            />
          </div>
          <p>{completedFields} of {profileFields.length} fields completed</p>
        </div>

        <div className="dashboard-card">
          <h3>Verification Status</h3>
          <h2>Pending</h2>
          <p>Your profile is awaiting admin verification.</p>
        </div>

        <div className="dashboard-card">
          <h3>Membership Plan</h3>
          <h2>Free</h2>
          <p>Paid upgrades available after verification.</p>
        </div>
      </div>

      <div className="dashboard-projects">
        <h3>Complete Your Profile</h3>
        <p>These details help clients discover your expertise.</p>

        {profileFields.map((field) => (
          <div className="dashboard-project" key={field.key}>
            <span>{field.label}</span>
            <span>
              {isCompleted(field.key) ? "Completed" : "Missing"}
            </span>
          </div>
        ))}

        {!editing && (
          <button
            className="contact-submit"
            type="button"
            onClick={() => {
              setDraft(profile);
              setEditing(true);
              setMessage("");
            }}
          >
            Edit Profile →
          </button>
        )}

        {editing && (
          <form className="profile-edit-form" onSubmit={handleSave}>
            <h3>Edit Registration Details</h3>

            <label>Full Name
              <input name="full_name" value={draft.full_name || ""} onChange={handleChange} />
            </label>

            <label>Email
              <input type="email" name="email" value={draft.email || ""} onChange={handleChange} />
            </label>

            <label>Professional Title
              <input name="title" value={draft.title || ""} onChange={handleChange} />
            </label>

            <label>Technical Skills
              <input name="skills" value={draft.skills || ""} onChange={handleChange} />
            </label>

            <label>Programming Languages
              <input name="programming_languages" value={draft.programming_languages || ""} onChange={handleChange} />
            </label>

            <label>Location
              <input name="location" value={draft.location || ""} onChange={handleChange} />
            </label>

            <label>Experience
              <input name="experience" value={draft.experience || ""} onChange={handleChange} />
            </label>

            <label>GitHub Profile
              <input type="url" name="github" value={draft.github || ""} onChange={handleChange} />
            </label>

            <label>LinkedIn Profile
              <input type="url" name="linkedin" value={draft.linkedin || ""} onChange={handleChange} />
            </label>

            <label>Portfolio URL
              <input type="url" name="portfolio" value={draft.portfolio || ""} onChange={handleChange} />
            </label>

            <label className="profile-edit-full">Professional Summary
              <textarea name="summary" rows="4" value={draft.summary || ""} onChange={handleChange} />
            </label>

            <div className="profile-edit-actions">
              <button className="contact-submit" type="submit">
                Save Changes
              </button>

              <button
                className="profile-cancel-btn"
                type="button"
                onClick={() => {
                  setEditing(false);
                  setDraft(profile);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {message && <p className="contact-feedback">{message}</p>}
      </div>
    </section>
  );
}


 
function AdminDashboard() {
  const [consultants, setConsultants] = useState([
    { id: 1, name: "Aarav Sharma", title: "Full Stack Developer", status: "Pending" },
    { id: 2, name: "Priya Mehta", title: "Data Scientist", status: "Pending" },
    { id: 3, name: "Rahul Verma", title: "Cloud Engineer", status: "Pending" },
  ]);

  const [message, setMessage] = useState("");

  function updateStatus(id, status) {
    setConsultants((previous) =>
      previous.map((consultant) =>
        consultant.id === id ? { ...consultant, status } : consultant
      )
    );
  }

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];

      if (char === '"' && quoted && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        quoted = !quoted;
      } else if (char === "," && !quoted) {
        row.push(cell.trim());
        cell = "";
      } else if ((char === "\n" || char === "\r") && !quoted) {
        row.push(cell.trim());
        if (row.some((value) => value !== "")) rows.push(row);
        row = [];
        cell = "";
        if (char === "\r" && text[i + 1] === "\n") i++;
      } else {
        cell += char;
      }
    }

    row.push(cell.trim());
    if (row.some((value) => value !== "")) rows.push(row);

    return rows;
  }

  async function handleCSVUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setMessage("Please upload a CSV file.");
      return;
    }

    try {
      const text = await file.text();
      const rows = parseCSV(text);

      const headers = rows[0].map((h) => h.replace(/^\uFEFF/, "").toLowerCase());
      const nameIndex = headers.indexOf("full_name");
      const titleIndex = headers.indexOf("title");

      if (nameIndex === -1 || titleIndex === -1) {
        setMessage("CSV must contain full_name and title columns.");
        return;
      }

      const imported = rows.slice(1)
        .filter((row) => row[nameIndex] && row[titleIndex])
        .map((row, index) => ({
          id: Date.now() + index,
          name: row[nameIndex],
          title: row[titleIndex],
          status: "Pending",
        }));

      if (imported.length === 0) {
        setMessage("No valid consultant records found.");
        return;
      }

      setConsultants((previous) => [...previous, ...imported]);
      setMessage(`${imported.length} consultants imported successfully!`);
    } catch {
      setMessage("Unable to read this CSV file.");
    }

    event.target.value = "";
  }

  return (
    <section className="registration-section content-wrap" id="admin-dashboard">
      <div className="center-heading">
        <span className="section-kicker">ADMIN AREA</span>
        <h2>Admin <span>Verification</span></h2>
        <p>Review consultant profiles and manage verification.</p>
      </div>

      <div className="csv-import-box">
        <h3>Import Consultants from CSV</h3>
        <p>Upload a CSV file to add multiple consultant profiles.</p>
        <input
          type="file"
          accept=".csv,text/csv"
          onChange={handleCSVUpload}
        />
        {message && <p className="contact-feedback">{message}</p>}
      </div>

      <div className="dashboard-projects">
        <h3>Consultant Applications ({consultants.length})</h3>

        {consultants.map((consultant) => (
          <div className="dashboard-project" key={consultant.id}>
            <div>
              <h4>{consultant.name}</h4>
              <p>{consultant.title}</p>
              <strong>{consultant.status}</strong>
            </div>

            <div className="admin-actions">
              <button type="button" onClick={() => updateStatus(consultant.id, "Verified")}>
                Verify
              </button>
              <button type="button" onClick={() => updateStatus(consultant.id, "Rejected")}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


function CustomProfileFields() {
  const [fields, setFields] = useState([
    { id: 1, name: "Professional Title", required: true, enabled: true },
    { id: 2, name: "Technical Skills", required: true, enabled: true },
    { id: 3, name: "Programming Languages", required: true, enabled: true },
    { id: 4, name: "Portfolio URL", required: false, enabled: true },
    { id: 5, name: "Certifications", required: false, enabled: true },
    { id: 6, name: "Years of Experience", required: true, enabled: true },
  ]);

  const [newField, setNewField] = useState("");

  const toggleField = (id, property) => {
    setFields((currentFields) =>
      currentFields.map((field) =>
        field.id === id
          ? { ...field, [property]: !field[property] }
          : field
      )
    );
  };

  const addField = () => {
    if (!newField.trim()) return;

    setFields((currentFields) => [
      ...currentFields,
      {
        id: Date.now(),
        name: newField.trim(),
        required: false,
        enabled: true,
      },
    ]);

    setNewField("");
  };

  return (
   <section className="registration-section content-wrap client-registration-section">
      <h2>Custom Profile Field Configuration</h2>
      <p>Manage the fields consultants need to complete in their profiles.</p>

      <div className="custom-fields-list">
        {fields.map((field) => (
          <div className="custom-field-row" key={field.id}>
            <strong>{field.name}</strong>

            <label>
              <input
                type="checkbox"
                checked={field.enabled}
                onChange={() => toggleField(field.id, "enabled")}
              />
              Enabled
            </label>

            <label>
              <input
                type="checkbox"
                checked={field.required}
                disabled={!field.enabled}
                onChange={() => toggleField(field.id, "required")}
              />
              Required
            </label>
          </div>
        ))}
      </div>

      <div className="add-custom-field">
        <input
          type="text"
          placeholder="Enter new profile field"
          value={newField}
          onChange={(e) => setNewField(e.target.value)}
        />
        <button type="button" onClick={addField}>
          Add Field
        </button>
      </div>
    </section>
  );
}
function SocialLinksIntegration() {
  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [message, setMessage] = useState("");

  const handleSave = () => {
    if (
      github && !github.startsWith("https://github.com/")
    ) {
      setMessage("Please enter a valid GitHub URL.");
      return;
    }

    if (
      linkedin && !linkedin.startsWith("https://www.linkedin.com/")
    ) {
      setMessage("Please enter a valid LinkedIn URL.");
      return;
    }

    localStorage.setItem("consultantGithub", github);
    localStorage.setItem("consultantLinkedin", linkedin);
    setMessage("Social profile links saved successfully!");
  };

  return (
    <section className="registration-section content-wrap">
      <h2>GitHub & LinkedIn Integration</h2>
      <p>Connect your professional profiles to your consultant account.</p>

      <label>GitHub Profile URL</label>
      <input
        type="url"
        placeholder="https://github.com/username"
        value={github}
        onChange={(e) => setGithub(e.target.value)}
      />

      <label>LinkedIn Profile URL</label>
      <input
        type="url"
        placeholder="https://www.linkedin.com/in/username"
        value={linkedin}
        onChange={(e) => setLinkedin(e.target.value)}
      />

      <button type="button" onClick={handleSave}>
        Save Social Links
      </button>

      {message && <p>{message}</p>}
    </section>
  );
}
function ConsultantAvailability() {
  const [budget, setBudget] = useState("25–50");
  const [days, setDays] = useState(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [saved, setSaved] = useState(false);

  const toggleDay = (day) => {
    setDays((current) =>
      current.includes(day)
        ? current.filter((item) => item !== day)
        : [...current, day]
    );
    setSaved(false);
  };

  const saveAvailability = () => {
    localStorage.setItem(
      "consultantAvailability",
      JSON.stringify({ budget, days, startTime, endTime, timezone })
    );
    setSaved(true);
  };

  return (
    <section className="registration-section content-wrap">
      <h2>Consultant Budget & Availability</h2>

      <label>Hourly Budget (USD)</label>
      <select value={budget} onChange={(e) => { setBudget(e.target.value); setSaved(false); }}>
        <option value="Under 25">Under $25</option>
        <option value="25–50">$25–$50</option>
        <option value="50–100">$50–$100</option>
        <option value="100–200">$100–$200</option>
        <option value="200+">$200+</option>
      </select>

      <h3>Available Working Days</h3>
      <div className="availability-days">
        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
          <label key={day}>
            <input
              type="checkbox"
              checked={days.includes(day)}
              onChange={() => toggleDay(day)}
            />
            {day}
          </label>
        ))}
      </div>

      <div className="availability-time">
        <div>
          <label>Start Time</label>
          <input type="time" value={startTime} onChange={(e) => { setStartTime(e.target.value); setSaved(false); }} />
        </div>
        <div>
          <label>End Time</label>
          <input type="time" value={endTime} onChange={(e) => { setEndTime(e.target.value); setSaved(false); }} />
        </div>
      </div>

      <label>Timezone</label>
      <select value={timezone} onChange={(e) => { setTimezone(e.target.value); setSaved(false); }}>
        <option value="Asia/Kolkata">India (IST)</option>
        <option value="America/New_York">New York (EST/EDT)</option>
        <option value="Europe/London">London (GMT/BST)</option>
        <option value="America/Los_Angeles">Los Angeles (PST/PDT)</option>
      </select>

      <button type="button" onClick={saveAvailability}>Save Availability</button>
      {saved && <p>Availability saved successfully!</p>}
    </section>
  );
}


function PortfolioManagement() {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [message, setMessage] = useState("");

  const addProject = () => {
    if (!title.trim() || !description.trim()) {
      setMessage("Please enter project title and description.");
      return;
    }

    const newProject = {
      id: Date.now(),
      title,
      description,
      technologies,
      projectLink,
    };

    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    localStorage.setItem("consultantPortfolio", JSON.stringify(updatedProjects));

    setTitle("");
    setDescription("");
    setTechnologies("");
    setProjectLink("");
    setMessage("Project added successfully!");
  };

  const removeProject = (id) => {
    const updatedProjects = projects.filter((project) => project.id !== id);
    setProjects(updatedProjects);
    localStorage.setItem("consultantPortfolio", JSON.stringify(updatedProjects));
  };

  return (
    <section className="registration-section content-wrap portfolio-management-section">
      <h2>Portfolio Management</h2>
      <p>Add your completed projects to showcase your experience.</p>

      <label>Project Title</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter project title" />

      <label>Project Description</label>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your project" />

      <label>Technologies Used</label>
      <input value={technologies} onChange={(e) => setTechnologies(e.target.value)} placeholder="React, Node.js, MySQL" />

      <label>Project Link</label>
      <input type="url" value={projectLink} onChange={(e) => setProjectLink(e.target.value)} placeholder="https://example.com" />

      <button type="button" onClick={addProject}>Add Project</button>

      {message && <p>{message}</p>}

      <div className="portfolio-list">
        {projects.map((project) => (
          <div className="portfolio-card" key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p><strong>Technologies:</strong> {project.technologies}</p>
            {project.projectLink && (
              <a href={project.projectLink} target="_blank" rel="noreferrer">
                View Project
              </a>
            )}
            <button type="button" onClick={() => removeProject(project.id)}>
              Remove Project
            </button>
          </div>
        ))}
      </div>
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
  const [loggedInRole, setLoggedInRole] = useState(
  localStorage.getItem("techbridgeUserRole") || ""
);
<p>Current Role: {loggedInRole}</p>

useEffect(() => {
  const updateRole = () => {
    setLoggedInRole(
      localStorage.getItem("techbridgeUserRole") || ""
    );
  };

  window.addEventListener("techbridgeLogin", updateRole);

  return () => {
    window.removeEventListener("techbridgeLogin", updateRole);
  };
}, []);

if (window.location.pathname.startsWith("/consultant/")) {
  return <ConsultantProfileRoute />;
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
      <a
  className="login-link"
  href="#login"
  onClick={(e) => {
    e.preventDefault();
    document.getElementById("login")?.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }}
>
  Login
</a>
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

      {category.subcategories.map((sub) => (
        <div key={sub.name}>
          <h4>{sub.name}</h4>
          <ul>
            {sub.specialisations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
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

<LoginSection />
<ConsultantRegistration />
<ClientRegistration />

{loggedInRole === "client" && <ClientDashboard />}
{loggedInRole === "consultant" && <ConsultantDashboard />}

<AdminDashboard />
<CustomProfileFields />
<SocialLinksIntegration />
<ConsultantAvailability />
<PortfolioManagement />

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
