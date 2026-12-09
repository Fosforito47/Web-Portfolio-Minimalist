import Triangles from "../../../assets/images/projects/project-zine/triangles.avif";
import Logo from "../../../assets/images/projects/project-zine/hacc_logo.png";
import Red from "../../../assets/images/projects/project-zine/red.png";
import { Button } from "../../UI/Button";
import { Chip } from "../../UI/Chip";

function Zine() {
  const handleOpenResume = () => {
    window.open("/Zine.pdf", "_blank", "noopener,noreferrer");
  };

  const chips = [
    "Illustrator",
    "InDesign",
    "Procreate",
    "Zine",
    "Visual Identity",
    "Logo Design",
  ];
  return (
    <section
      id="projects/zine"
      className="pt-10 md:pt-10 pb-20 px-4 md:px-20 relative min-h-[120%] w-full max-w-250"
    >
      <h1 className="section-title">HACC ZINE.</h1>
      <p className="text-[1.2rem] tracking-widest text-text-subtle mb-10">
        CHICAGO · 2025 · DIGITAL DESIGN FOUNDATIONS
      </p>
      <div className="mb-10">
        <Button
          text="No time to read? Check the full project here"
          variant="secondary"
          onClick={handleOpenResume}
        />
      </div>
      <p className="text-text-primary leading-loose mb-6">
        This zine was created as the final project for my Digital Design
        Foundations course. The assignment consisted of designing and producing
        a self-published booklet or mini-zine on a topic of our choice.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        The production process involved several stages, from creating the visual
        identity and illustrations in Adobe Illustrator and Procreate to
        designing the booklet layout in Adobe InDesign. The final piece was
        physically printed, assembled, and bound by hand.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">The Idea</h2>
      <p className="text-text-primary leading-loose mb-6">
        For this project, I wanted to create something beyond a traditional
        instructional guide. Rather than designing a conventional guide, I
        wanted to build a fictional world that would encourage readers to
        explore its contents and become curious about the organization behind
        it.
      </p>
      <p className="text-text-primary leading-loose mb-6">
        My main inspiration came from the SCP Foundation, a fictional
        organization created by an online community. Within its fictional
        universe, the organization is responsible for capturing, containing, and
        studying anomalous objects and entities that exist in our world while
        keeping their existence hidden from the general public.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        Inspired by this concept, I developed my own fictional organization: the
        Hazardous Anomaly Control Center (HACC). The zine takes the form of an
        internal guidebook, introducing readers to the organization's identity
        and giving them a glimpse into its operations and procedures.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">
        Visual Identity and Logo Design
      </h2>
      <p className="text-text-primary leading-loose mb-6">
        Since HACC is a fictional organization, I had complete creative freedom
        to establish its values, personality, and visual identity.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        When designing the logo, I started by thinking about the nature of the
        organization's work. Since HACC deals with potentially dangerous objects
        and entities, my first visual reference was the triangular symbols
        commonly used in hazard and warning signs.
      </p>
      <img
        src={Triangles}
        className="w-full max-w-lg h-auto mx-auto border-2 border-accent rounded-lg mb-10"
      />
      <p className="text-text-primary leading-loose mb-6">
        I combined this concept with another important aspect of the
        organization: containment and constant surveillance. Anomalies are
        supposed to remain locked inside specialized containment facilities and
        monitored around the clock.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        I initially experimented with arranging six triangular shapes in a
        diamond formation, resembling chemical hazard symbols. However, I
        eventually developed a more circular, pentagon-like composition. The
        arrangement creates an empty central space, suggesting a surveillance
        system that observes and monitors multiple containment cells
        simultaneously.
      </p>
      <img
        src={Logo}
        className="w-full max-w-sm h-auto mx-auto border-2 border-accent rounded-lg mb-10"
      />
      <p className="text-text-primary leading-loose mb-10">
        I also incorporated two rounded squares inside a cylindrical shape to
        evoke the appearance of a surveillance camera. Finally, I rounded the
        logo's edges to give it a more approachable appearance. This was
        intentional: despite dealing with dangerous entities, HACC presents
        itself as a friendly and reassuring organization to the outside world.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">Character Design</h2>
      <p className="text-text-primary leading-loose mb-6">
        I also wanted to introduce a character to make the manual more engaging.
        Traditional technical manuals can sometimes feel overly formal and
        difficult to connect with. However, many companies use mascots to
        establish a closer relationship with their audiences, while video games
        frequently introduce characters to guide players and explain unfamiliar
        concepts.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        I decided to apply a similar approach by creating Risk Evaluation
        Database V3.12, also known as <span className="text-accent">R3D </span>
        (pronounced "Red").
      </p>
      <img
        src={Red}
        className="w-full max-w-md h-auto mx-auto  rounded-lg mb-10"
      />
      <p className="text-text-primary leading-loose mb-6">
        R3D was designed using the same triangular shape found in the HACC logo.
        Its red appearance references the color commonly associated with danger
        and warning signs, making the character itself a kind of visual hazard
        indicator.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        The character also introduces a slightly ironic and dark sense of humor
        into the manual. After all, working at HACC is supposed to be a rather
        dangerous job, even if the organization tries to make it look otherwise.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">Color Palette</h2>
      <p className="text-text-primary leading-loose mb-6">
        For the visual identity, I selected two primary colors: a vibrant flag
        red and a warm vanilla beige.
      </p>
      <div className="w-full max-w-md h-auto mx-auto mb-10">
        <div className="w-full max-w-sm rounded-xl border border-border bg-surface-elevated p-4">
          {/* Color previews */}
          <div className="flex h-28 gap-2">
            <div className="flex-1 rounded-lg bg-[#C50C1E]" />
            <div className="flex-1 rounded-lg bg-[#FEEBD2]" />
          </div>

          {/* Color HEX codes */}
          <div className="grid grid-cols-2 gap-3 mt-4">
            <div>
              <p className="text-xs text-text-subtle">Flag Red</p>
              <p className="text-sm font-semibold text-text-primary">#C50C1E</p>
            </div>

            <div>
              <p className="text-xs text-text-subtle">Vanilla Beige</p>
              <p className="text-sm font-semibold text-text-primary">#FEEBD2</p>
            </div>
          </div>
        </div>
      </div>
      <p className="text-text-primary leading-loose mb-6">
        The red reinforces the association with danger, warning signs, and
        hazardous materials. In contrast, the beige introduces a sense of warmth
        and tranquility, balancing the intensity of the red.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        This contrast reflects one of the central ideas behind HACC's identity:
        an organization dealing with extraordinary dangers while maintaining a
        friendly, reassuring public image.
      </p>
      <h2 className="text-accent text-3xl font-bold mb-6">Conclusion</h2>
      <p className="text-text-primary leading-loose mb-6">
        This was genuinely a fun project, and as the Vol. 1 on the cover
        suggests, it is something I would love to continue developing in the
        future. Beyond building a fictional organization and its visual
        identity, I learned a great deal about zine design, editorial layout,
        and Adobe InDesign throughout the process. I also enjoyed experiencing
        the entire production journey, from the initial concepts and digital
        illustrations to printing and assembling the physical booklet by hand.
      </p>
      <p className="text-text-primary leading-loose mb-6">
        More than just a class assignment, HACC became an opportunity to
        experiment with storytelling through graphic design and explore how
        visual communication can make a fictional world feel tangible. I would
        love to expand this universe with future volumes, introducing new
        anomalies, characters, and stories from within the organization.
      </p>
      <p className="text-accent font-bold text-2xl mb-10">
        Check the full project at the top of the page!!!
      </p>
      <div className="flex flex-wrap gap-4">
        {chips.map((chip) => (
          <Chip
            label={chip}
            size="xl_2"
            className="rounded-lg"
            active
            hover={false}
          ></Chip>
        ))}
      </div>
    </section>
  );
}

export default Zine;
