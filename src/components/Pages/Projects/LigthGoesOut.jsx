import Cover from "../../../assets/images/projects/ligth-goes-out/cover.png";
import one from "../../../assets/images/projects/ligth-goes-out/1.jpg";
import two from "../../../assets/images/projects/ligth-goes-out/2.jpg";
import three from "../../../assets/images/projects/ligth-goes-out/3.jpg";
import four from "../../../assets/images/projects/ligth-goes-out/4.jpg";
import five from "../../../assets/images/projects/ligth-goes-out/5.jpg";
import six from "../../../assets/images/projects/ligth-goes-out/6.jpg";
import seven from "../../../assets/images/projects/ligth-goes-out/7.jpg";
import eigth from "../../../assets/images/projects/ligth-goes-out/8.jpg";
import nine from "../../../assets/images/projects/ligth-goes-out/9.jpg";
import ten from "../../../assets/images/projects/ligth-goes-out/10.jpg";
import eleven from "../../../assets/images/projects/ligth-goes-out/11.jpg";
import twelve from "../../../assets/images/projects/ligth-goes-out/12.jpg";
import thirteen from "../../../assets/images/projects/ligth-goes-out/13.jpg";
import { Chip } from "../../UI/Chip";
import { Grid } from "../../UI/Grid";
import { Button } from "../../UI/Button";
import { Tent } from "lucide-react";

function LigthGoesOut() {
  const chips = [
    "Cinematic Photography",
    "Visual Storytelling",
    "Mental Health,",
    "Friendship",
    "Loss",
  ];
  const handleOpenResume = () => {
    window.open("/Vogue.pdf", "_blank", "noopener,noreferrer");
  };
  return (
    <section
      id="projects/zine"
      className="pt-10 md:pt-10 pb-20 px-4 md:px-20 relative min-h-[120%] w-full max-w-250"
    >
      <h1 className="section-title">Before the Light Goes Out.</h1>
      <p className="text-[1.2rem] tracking-widest text-text-subtle mb-10">
        CHICAGO · 2025 · Photography
      </p>
      <div className="mb-10">
        <Button
          text="No time to read? Check the full project here"
          variant="secondary"
          onClick={handleOpenResume}
        />
      </div>
      <p className="text-text-primary leading-loose mb-6">
        This project is a cinematic photographic series that follows the story
        of a photographer who meets a woman working as a model. What initially
        begins as a professional relationship through portrait sessions
        gradually develops into a deep and meaningful friendship that extends
        far beyond the camera.
      </p>

      <Grid className="mb-10 ">
        <img
          src={Cover}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={one}
          className="w-full max-w-lg  aspect-2/3  object-cover object-[0%_100%] h-auto mx-auto border-2 border-border rounded-lg"
        />
        <img
          src={two}
          className="w-full max-w-lg aspect-2/3  object-cover object-[0%_100%] h-auto mx-auto border-2 border-border rounded-lg "
        />
      </Grid>
      <p className="text-text-primary leading-loose mb-10">
        As they spend more time together, their relationship becomes
        increasingly personal. The photographs begin to capture more than just
        her appearance; they document shared experiences, spontaneous moments,
        and the genuine connection between them. Through soft textures, rich
        colors, natural lighting, and intimate compositions, the images reflect
        the warmth and happiness that characterize this period of their lives.
      </p>
      <Grid className="mb-10 ">
        <img
          src={three}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={four}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={five}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={six}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={seven}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={eigth}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
      </Grid>
      <p className="text-text-primary leading-loose mb-6">
        As the story progresses, however, a series of unfortunate events begins
        to take a toll on the woman's mental health. She slowly falls into
        depression. Her smile becomes less frequent, the spark in her eyes
        disappears, and even her presence feels increasingly distant.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        This emotional transformation is reflected directly in the photography.
        The vibrant colors gradually give way to muted tones. The lighting
        becomes colder, the textures feel heavier, and the images lose the
        warmth that once defined them.
      </p>
      <Grid className="mb-10">
        <img
          src={nine}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={ten}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
      </Grid>
      <p className="text-text-primary leading-loose mb-6">
        Eventually, following a suicide attempt, she is admitted to a
        psychiatric hospital. She never fully recovers and ultimately dies in a
        tragic incident. The photographer is left to continue his life carrying
        the weight of her absence and the memories they shared.
      </p>
      <p className="text-text-primary leading-loose mb-10">
        This emotional transformation is reflected directly in the photography.
        The vibrant colors gradually give way to muted tones. The lighting
        becomes colder, the textures feel heavier, and the images lose the
        warmth that once defined them.
      </p>
      <Grid className="mb-10 ">
        <img
          src={eleven}
          className="w-full max-w-lg  aspect-2/3  object-cover object-[25%_100%] h-auto mx-auto border-2 border-border rounded-lg"
        />
        <img
          src={twelve}
          className="w-full max-w-lg aspect-2/3  object-cover object-[45%_100%] h-auto mx-auto border-2 border-border rounded-lg "
        />
        <img
          src={thirteen}
          className="w-full max-w-lg h-auto  aspect-2/3  object-cover object-[0%_100%]mx-auto border-2 border-border rounded-lg "
        />
      </Grid>
      <p className="text-text-primary leading-loose mb-6">
        Through this project, I wanted to explore how photography can
        communicate emotions and tell stories beyond what is immediately
        visible. The changing colors, compositions, lighting, and expressions
        become a visual language that reflects the evolution of their
        relationship and the gradual loss of someone who once brought so much
        light into another person's life.
      </p>
      <p className="text-text-primary leading-loose mb-6">
        Ultimately, it is a story about human connection, mental health,
        helplessness, and the lasting impact someone can leave behind.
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

export default LigthGoesOut;
