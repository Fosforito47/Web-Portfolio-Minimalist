import { Grid } from "../UI/Grid";
import {
  ContentContainer,
  CardActions,
  CardButton,
  CardContainer,
  CardContent,
  CardMedia,
} from "../UI/Cards";
import { Chip } from "../UI/Chip";
import HACC_Cover from "../../assets/images/projects/project-zine/cover.jpg";
import Breeze_Cover from "../../assets/images/projects/project-breeze/cover.jpg";
import Galaxy_Generator from "../../assets/images/projects/galaxy-generator/cover.png";
import Big_Head_Cover from "../../assets/images/projects/big-head/cover.png";
import Ravinia_Cover from "../../assets/images/projects/ravinia/Ravinia_Poster.jpg";
import Ligth_Goes_Out from "../../assets/images/projects/ligth-goes-out/cover.png";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Projects() {
  /**
   * Esta constante es un react hook useState
   * activeFilter: almacena la categoria seleccionada.
   * setActiveFilter: actualiza esa categoria.
   * "All": es el valor inicial, por lo que inicialmente mostraremos todos los proyectos.
   */
  const [activeFilter, setActiveFilter] = useState("All");
  const [isDark, setIsDark] = useState(false);

  /**Declaramos el navigate hook como una constante porque los hooks solo pueden ser declarados
   * dentro del body de nuestro componente, nunca dentro de una funcion o evento
   */
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const handleClick = (link) => {
    window.open(link, "_blank", "noopener,noreferrer"); // "_blank" = nueva pestaña
  };

  const cards = [
    {
      id: 1,
      title: "HACC Zine",
      key: "",
      description:
        "A small guidebook-style zine introducing a fictional corporation. Designed as an internal manual, it explores the organization's identity, operations, and procedures.",
      buttonText: "See Project",
      imgLink: HACC_Cover,
      projectLink: "/projects/zine",
      alt: "Zine Project",
      classNameMedia: "object-[0%_32%] scale-110 group-hover:scale-115",
      category: "Graphic Design",
    },
    {
      id: 2,
      title: "Galaxy Generator",
      key: "",
      description:
        "Galaxy Generator is an interactive website. Built using JavaScript, HTML, and Three.js, it offers a dynamic experience for exploring procedural 3D galaxy generation.",
      buttonText: "See Project",
      imgLink: Galaxy_Generator,
      projectLink: "https://galaxy-generator.borisdelgadillo.com/",
      githubLink: "https://github.com/Fosforito47/Galaxy-Generator",
      alt: "Galaxy Generator",
      category: "Coding",
    },
    {
      id: 3,
      title: "Ravinia Poster",
      key: "",
      description:
        "A poster designed for the 2027 Ravinia Festival Poster Competition.",
      buttonText: "See Full Image",
      imgLink: Ravinia_Cover,
      projectLink: "/projects/ravinia",
      classNameMedia: "object-[0%_90%]  group-hover:scale-110",
      alt: "Ravinia Poster 2027",
      category: "Graphic Design",
    },
    {
      id: 4,
      title: "Breeze Visual Identity",
      key: "",
      description:
        "Visual identity design for Breeze Dental Clinic, focused on creating a friendly, modern, and approachable brand through its logo, typography, and visual elements.",
      buttonText: "See Project",
      disabled: true,
      imgLink: Breeze_Cover,
      alt: "Breeze Visual Identity",
      category: "Graphic Desgin",
    },
    {
      id: 5,
      title: "Big Head",
      description:
        "Big Head  is an experimental 3D modeling and web interaction project. It features a 3D head that tracks the cursor's position as it moves across the screen.",
      buttonText: "See Project",
      projectLink: "/projects/big_head_tutorial",
      imgLink: Big_Head_Cover,
      githubLink: "",
      alt: "3d Model project",
      category: "Coding",
    },
    {
      id: 6,
      title: "Before the Light Goes Out",
      key: "",
      description:
        "A photographic series exploring friendship relationship between a photographer and his muse. Told through visual storytelling,",
      buttonText: "See Project",
      imgLink: Ligth_Goes_Out,
      projectLink: "/projects/ligth_goes_out",
      classNameMedia: "object-[0%_25%]  group-hover:scale-110",
      alt: "Before the light goes out, photography project",
      category: "Photography",
    },
  ];
  const filters = ["All", "Graphic Design", "Photography", "Coding"];

  /**
   * filteredCards es una constante que alamcena un nuevo array con los datos filtrados
   * Si activeFilter es "All", devuelve todos los proyectos (por defecto es All)
   * Si activeFilter es igual a otra categoria cards.fiter crea un nuevo array con los proyectos que tienen esa categoria.
   */
  const filteredCards =
    activeFilter === "All"
      ? cards
      : cards.filter((card) => card.category === activeFilter);

  return (
    <section
      id="projects"
      className="pt-10 md:pt-10 pb-20 px-4 md:px-20 relative min-h-[120%]"
    >
      <p className="role">THINGS I'VE DONE</p>
      <h1 className="section-title">Projects.</h1>
      <div className="flex flex-row gap-3 mb-10">
        {filters.map((filter) => (
          <Chip
            key={filter}
            label={filter}
            active={activeFilter === filter}
            onClick={() => {
              setActiveFilter(filter);
              filter === "Coding" ? setIsDark(true) : setIsDark(false);
            }}
          ></Chip>
        ))}
      </div>
      <Grid>
        {filteredCards.map(
          (
            {
              id,
              title,
              description,
              buttonText,
              disabled,
              imgLink,
              projectLink,
              githubLink,
              alt,
              classNameMedia,
              category,
            },
            index,
          ) => (
            <CardContainer id={id} scale shadow key={id}>
              <CardMedia
                PreviewImg={imgLink}
                alt={alt}
                className={classNameMedia}
              />
              <ContentContainer>
                <CardContent
                  title={title}
                  titleClass="group-hover:text-accent"
                  description={description}
                />
                <CardActions align="right">
                  <CardButton
                    buttonText={buttonText}
                    disabled={disabled}
                    onClick={() => {
                      if (/^https?:\/\//.test(projectLink)) {
                        window.open(
                          projectLink,
                          "_blank",
                          "noopener,noreferrer",
                        );
                      } else {
                        navigate(projectLink);
                      }
                    }}
                  />
                  {category === "Coding" && githubLink !== "" ? (
                    <CardButton
                      variant="icon"
                      onClick={() => handleClick(githubLink)}
                    />
                  ) : (
                    ""
                  )}
                </CardActions>
              </ContentContainer>
            </CardContainer>
          ),
        )}
      </Grid>
    </section>
  );
}

export default Projects;
