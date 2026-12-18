import { useState } from "react";
import { FileText, Mail, ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { FiGithub } from "react-icons/fi";

import { Grid } from "../UI/Grid";
import { href } from "react-router-dom";

document.documentElement.classList.toggle("dark", false);

const contactLinks = [
  {
    id: 1,
    title: "GitHub",
    description: "Explore my code and development projects.",
    label: "Visit GitHub",
    href: "https://github.com/Fosforito47",
    Icon: FiGithub,
  },
  {
    id: 2,
    title: "LinkedIn",
    description: "Let's connect and grow our professional network.",
    label: "Visit LinkedIn",
    href: "https://www.linkedin.com/in/boris-delgadillo-romero/",
    Icon: FaLinkedinIn,
  },
  {
    id: 3,
    title: "Resume",
    description: "Take a look at my experience and qualifications.",
    label: "View Resume",
    href: "./Resume.pdf",
    Icon: FileText,
  },
  {
    id: 4,
    title: "Email",
    description: "Have a project or just want to say hello?",
    label: "Copy email address",
    Icon: Mail,
  },
];

function Contact() {
  // Email address
  const email = "borisdelgadillor@gmail.com";

  // State to indicate when the email has been copied
  const [copied, setCopied] = useState(false);

  // Copy email to clipboard
  const handleEmailClick = async (e) => {
    e.preventDefault();

    try {
      await navigator.clipboard.writeText(email);

      setCopied(true);

      // Reset the copied state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy email:", error);
    }
  };

  return (
    <section id="contact" className="pt-10 pb-20 px-4 md:px-20 relative">
      {/* Page Introduction */}
      <p className="role">GOOD THINGS START WITH A SIMPLE</p>

      <h1 className="section-title">Hello.</h1>

      <p className="text-text-secondary text-base md:text-lg max-w-xl mb-12 leading-relaxed">
        Interested in working together, have a question, or just want to
        connect? Here are a few ways to reach me.
      </p>

      {/* Contact Links */}
      <Grid variant="contact">
        {contactLinks.map(({ id, title, description, label, href, Icon }) => (
          <a
            key={id}
            href={title === "Email" ? undefined : href}
            onClick={title === "Email" ? handleEmailClick : undefined}
            target={title === "Email" ? undefined : "_blank"}
            rel={
              title === "Email" || title === "Resume"
                ? undefined
                : "noopener noreferrer"
            }
            // download={title === "Resume" ? "Resume.pdf" : undefined}
            className="
                group flex flex-col justify-between
                min-h-[190px] p-6
                rounded-xl border border-border
                bg-surface
                transition-all duration-300
                hover:-translate-y-1
                hover:border-accent
                hover:shadow-card-hover
                cursor-pointer
              "
          >
            {/* Icon and Arrow */}
            <div className="flex items-center justify-between mb-6">
              <Icon
                size={26}
                strokeWidth={1.7}
                className="text-text-primary transition-colors duration-300 group-hover:text-accent"
              />

              <ArrowUpRight
                size={20}
                className="
                    text-text-subtle
                    transition-all duration-300
                    group-hover:text-accent
                    group-hover:translate-x-1
                    group-hover:-translate-y-1
                  "
              />
            </div>

            {/* Content */}
            <div>
              <h2
                className="
                  text-xl font-semibold text-text-primary
                  mb-2 group-hover:text-accent
                  transition-colors
                "
              >
                {title}
              </h2>

              <p
                className="
                  text-sm text-text-secondary
                  leading-relaxed mb-4
                "
              >
                {description}
              </p>

              <span
                className="
                  text-xs font-semibold text-text-subtle
                  uppercase tracking-wider
                  transition-colors group-hover:text-accent
                "
              >
                {title === "Email" ? (copied ? "Email copied!" : label) : label}
              </span>
            </div>
          </a>
        ))}
      </Grid>
    </section>
  );
}

export default Contact;
