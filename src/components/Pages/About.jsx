function About() {
  document.documentElement.classList.toggle("dark", false);
  return (
    <section
      id="about"
      className="pt-10 md:pt-10 pb-20 px-4 md:px-20 relative min-h-[120%] w-full max-w-250"
    >
      <h1 className="section-title">About Me.</h1>
      <p className="text-[1.2rem] tracking-widest text-text-subtle mb-10">
        CHICAGO · 2026
      </p>
      <p className="text-text-primary leading-loose mb-10">
        Hi! I'm Boris, a Computer Science and New Media Art & Design student
        with a passion for blending technology, art, and creativity. I'm
        fascinated by the possibilities of building interactive systems,
        exploring visual storytelling, and turning ideas into meaningful digital
        experiences.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">My Story</h2>
      <p className="text-text-primary leading-loose mb-6">
        I come from a small town in southern Bolivia, where my journey into
        technology and art first began. At 17, I was selected by a national
        committee to complete my International Baccalaureate at United World
        College South East Asia in Singapore. Moving across the world opened my
        eyes to a much broader range of possibilities, introducing me not only
        to new perspectives in technology but also to the world of art and
        creative expression.{" "}
      </p>
      <p className="text-text-primary leading-loose mb-6">
        After graduating, I moved to the United States on a scholarship to
        pursue my undergraduate studies at Lake Forest College, where I'm
        currently double majoring in Computer Science and New Media Art &
        Design.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        Over the past few years, I've dedicated myself to exploring different
        <span className="text-accent">
          {" "}
          creative disciplines, including photography, illustration, and digital
          design
        </span>
        . At the same time, I've been developing my technical skills and
        exploring the intersection of{" "}
        <span className="text-accent">programming and 3D graphics.</span> I've
        particularly enjoyed experimenting with JavaScript libraries like
        <span className="text-accent"> Three.js </span>and emerging technologies
        such as<span className="text-accent"> WebGPU </span> to create
        interactive and immersive experiences.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">What Drives Me</h2>
      <p className="text-text-primary leading-loose mb-6">
        I'm particularly interested in the intersection of art and technology:
        how code can become a creative medium, how interactive experiences can
        tell stories, and how design can make technology more human. I'm always
        looking for new ways to experiment, learn, and push the boundaries of
        what I can create.
      </p>
      <p className="text-text-primary leading-loose mb-6">
        Ultimately, I want to build things that are not only functional but also
        visually engaging, meaningful, and capable of sparking curiosity.
      </p>
    </section>
  );
}

export default About;
