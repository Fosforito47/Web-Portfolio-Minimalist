import Poster from "../../../assets/images/projects/ravinia/Ravinia_Poster.jpg";
import { Chip } from "../../UI/Chip";

function Ravinia() {
  const chips = ["Procreate", "Photoshop", "Competition", "Logo Design"];
  return (
    <section
      id="projects/zine"
      className="pt-10 md:pt-10 pb-20 px-4 md:px-20 relative min-h-[120%] w-full max-w-250"
    >
      <h1 className="section-title">Ravinia Poster.</h1>
      <p className="text-[1.2rem] tracking-widest text-text-subtle mb-10">
        CHICAGO · 2026 · Ravinia Poster Competition 2027
      </p>

      <img
        src={Poster}
        className="w-full max-w-lg h-auto mx-auto border-2 border-accent rounded-lg mb-10"
      />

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

export default Ravinia;
