import { Grid } from "../UI/Grid";
import {
  ContentContainer,
  CardActions,
  CardButton,
  CardContainer,
  CardContent,
  CardMedia,
} from "../UI/Cards";
import { Button } from "../UI/Button";
import { Chip } from "../UI/Chip";
import HACC_Cover from "../../assets/images/projects/project-zine/cover.jpg";
import { useEffect, useState } from "react";

function Projects() {
  /**
   * Esta constante es un react hook useState
   * activeFilter: almacena la categoria seleccionada.
   * setActiveFilter: actualiza esa categoria.
   * "All": es el valor inicial, por lo que inicialmente mostraremos todos los proyectos.
   */
  const [activeFilter, setActiveFilter] = useState("All");
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const cards = [
    {
      id: 1,
      title: "HACC Zine",
      key: "",
      description:
        "A small guidebook-style zine introducing a fictional corporation. Designed as an internal manual, it explores the organization's identity, operations, and procedures.",
      buttonText: "See Project",
      ImgLink: HACC_Cover,
      alt: "",
      classNameMedia: "object-[0%_32%] scale-110 group-hover:scale-115",
      category: "Illustrations and 2D Art",
    },
    {
      id: 2,
      title: "Breeze ",
      description:
        "lorem ipsum dolor sit amet consectetur adipiscing elit mollit pariatur quas cum similique duis ea occaecat aliquip dolor ea occaecat",
      buttonText: "See Project",
      ImgLink: "",
      alt: "",
    },
    {
      id: 3,
      title: "Card 3",
      description:
        "lorem ipsum dolor sit amet consectetur adipiscing elit mollit pariatur quas cum similique duis ea occaecat aliquip dolor ea occaecat",
      buttonText: "See Project",
      ImgLink: "",
      alt: "",
    },
    {
      id: 4,
      title: "Card 4",
      description:
        "lorem ipsum dolor sit amet consectetur adipiscing elit mollit pariatur quas cum similique duis ea occaecat aliquip dolor ea occaecat",
      buttonText: "See Project",
      ImgLink: "",
      alt: "",
      category: "Coding",
    },
  ];
  const filters = ["All", "Illustrations and 2D Art", "Photography", "Coding"];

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
      className="pt-10 md:pt-10 pb-20 px-4 md:px-20 relative"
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
              ImgLink,
              alt,
              classNameMedia,
            },
            index,
          ) => (
            <CardContainer id={id} scale shadow key={index}>
              <CardMedia
                PreviewImg={ImgLink}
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
                  <CardButton buttonText={buttonText} variant="secondary" />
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
