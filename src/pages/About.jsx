// About page: images aur cards arrays se .map() karke banaye gaye hain
const WHY = [
  { icon: "✅", title: "Easy to Use", text: "Simple tools made for everyday student life." },
  { icon: "🎯", title: "Tracks What Matters", text: "Understand where your money actually goes." },
  { icon: "💰", title: "Helps You Save", text: "Build better saving habits over time." },
  { icon: "🎓", title: "Built for Students", text: "Designed around real student needs." },
];

const IMAGES = [
  { src: "images/students.jpg", alt: "Students planning together" },
  { src: "images/habits.jpg", alt: "Better money habits" },
  { src: "images/city.jpg", alt: "Bright future" },
];

export default function About() {
  return (
    <>
      <section className="hero about-hero">
        <div>
          <span className="badge">ABOUT US</span>
          <h1>More Than Just An <span className="yellow">Expense Tracker.</span></h1>
          <p className="muted">
            PayNest is designed to help students manage their money, make smarter decisions and
            build better financial habits.
          </p>
        </div>
        <img className="about-img" src="images/students.jpg" alt="Students" />
      </section>

      <section className="card">
        <h2>Our <span className="yellow">Purpose</span></h2>
        <p className="muted">
          We believe financial clarity should not be complicated. PayNest gives students simple tools to
          understand their spending, manage their budget and work towards their goals.
        </p>
      </section>

      <section className="grid-2">
        <div className="card"><h3>◎ Our Mission</h3>
          <p className="muted">To help students take control of their finances through simple and useful financial tools.</p></div>
        <div className="card"><h3>◉ Our Vision</h3>
          <p className="muted">To create a future where students understand their money and build smart financial habits.</p></div>
      </section>

      <h2 className="section-title">Why Students Love <span className="yellow">PayNest?</span></h2>
      <section className="grid-4">
        {WHY.map((w) => (
          <div className="card" key={w.title}>
            <div className="big-icon">{w.icon}</div>
            <h3>{w.title}</h3>
            <p className="muted">{w.text}</p>
          </div>
        ))}
      </section>

      <section className="gallery">
        {IMAGES.map((img) => (
          <img key={img.src} src={img.src} alt={img.alt} />
        ))}
      </section>

      <section className="card center">
        <h2>“Your financial journey starts with awareness and consistency.”</h2>
        <p className="yellow">— Team PayNest</p>
      </section>
    </>
  );
}
