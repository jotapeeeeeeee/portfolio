/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation
import awsLogo from "./assets/images/awslogo.png";
import ibmLogo from "./assets/images/ibmlogo.png";
import efsetLogo from "./assets/images/efsetlogo.png";
import mindriftLogo from "./assets/images/mindriftlogo.avif";
import ipsstLogo from "./assets/images/ipsstlogo.jpg";
import untLogo from "./assets/images/untlogo.jpg";
import googleLogo from "./assets/images/googlelogo.webp";
import databricksLogo from "./assets/images/databricksLogo.svg";
import pandasLogo from "./assets/images/pandasLogo.svg";
import javaLogo from "./assets/images/javaLogo.svg";
import pysparkLogo from "./assets/images/pysparkLogo.svg";
import powerBiLogo from "./assets/images/powerBiLogo.svg";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Juan Pablo Toledo",
  title: "Hola, soy Juan Pablo Toledo",
  subTitle: emoji(
    "Estudiante de Ingeniería en Computación orientado a la ingeniería y el análisis de datos. Construyo pipelines ETL, dashboards y soluciones con Python, SQL, PySpark, Databricks y AWS, combinando precisión técnica con impacto operativo."
  ),
  resumeLink:
    "https://docs.google.com/document/d/14x59lq3NDQR9ixTnmt00Wi5F5SstoxiG/edit?usp=drive_link&ouid=106832096530906470869&rtpof=true&sd=true", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/jotapeeeeeeee",
  linkedin: "https://www.linkedin.com/in/juan-pablo-toledo-860636278/",
  gmail: "jptoledo1302@gmail.com",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Lo que hago",
  subTitle: "INGENIERÍA DE DATOS, ANALÍTICA Y SOLUCIONES DIGITALES",
  skills: [
    emoji(
      "⚡ Diseño y automatizo pipelines ETL/ELT para transformar datos en información confiable"
    ),
    emoji(
      "⚡ Desarrollo dashboards de KPIs con SQL, Power BI y Tableau para apoyar decisiones"
    ),
    emoji(
      "⚡ Combino procesamiento Big Data, cloud computing y control de calidad para mejorar procesos"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "sql",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "pyspark",
      fontAwesomeClassname: "fas fa-bolt",
      image: pysparkLogo
    },
    {
      skillName: "databricks",
      fontAwesomeClassname: "fas fa-table",
      image: databricksLogo
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "power-bi",
      fontAwesomeClassname: "fas fa-chart-bar",
      image: powerBiLogo
    },
    {
      skillName: "pandas",
      fontAwesomeClassname: "fas fa-chart-line",
      image: pandasLogo
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "html-css",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "java-c",
      fontAwesomeClassname: "fas fa-code",
      image: javaLogo
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Universidad Nacional de Tucumán",
      logo: untLogo,
      subHeader: "Ingeniería en Computación",
      duration: "2022 - Presente",
      desc: "Formación en programación, estructuras de datos, algoritmos, bases de datos y desarrollo de sistemas.",
      descBullets: []
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Python / SQL",
      progressPercentage: "85%"
    },
    {
      Stack: "Data Engineering / ETL",
      progressPercentage: "80%"
    },
    {
      Stack: "Data Analytics / BI",
      progressPercentage: "75%"
    },
    {
      Stack: "AI Engineering",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Anotador de datos y entrenador de IA",
      company: "Mindrift (Remoto)",
      companylogo: mindriftLogo,
      date: "Mayo 2024 – Noviembre 2024",
      desc: "Refiné más de 1.000 respuestas generadas por IA para mejorar precisión, empatía y alineación con la marca.",
      descBullets: [
        "Mantuve una tasa de defectos inferior al 2% aplicando criterios estrictos de control de calidad.",
        "Colaboré con equipos de revisión para estandarizar criterios y reducir inconsistencias."
      ]
    },
    {
      role: "Asistente Administrativo: Validación de Datos y Soporte al Cliente",
      company: "IPSST",
      companylogo: ipsstLogo,
      date: "Enero 2023 – Diciembre 2023",
      desc: "Desarrollé scripts ETL con Python y Pandas para limpiar y validar más de 50 registros sanitarios diarios, reduciendo el tiempo de procesamiento un 40%.",
      descBullets: [
        "Construí pipelines de ingesta y visualización con Power BI y SQL para seguir volumen de casos, rendimiento y FCR.",
        "Mantuve el 100% de cumplimiento en auditorías y coordiné la resolución de discrepancias entre equipos."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Proyectos destacados",
  subtitle:
    "PROYECTOS DE INGENIERÍA DE DATOS, ANALÍTICA Y DESARROLLO DE SOFTWARE",
  projects: [
    {
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900&q=80",
      projectName: "Pipeline de datos de películas",
      projectDesc:
        "Pipeline ETL de extremo a extremo con arquitectura Medallion para transformar más de un millón de registros de películas con PySpark, Databricks, Delta Lake y Power BI.",
      footerLink: [
        {
          name: "Ver repositorio",
          url: "https://github.com/jotapeeeeeeee/MOVIE-ANALISIS-DATA-PROJECT"
        }
      ]
    },
    {
      image:
        "https://images.unsplash.com/photo-1559526324-593bc073d938?w=900&q=80",
      projectName: "Pipeline de datos financieros del BCRA",
      projectDesc:
        "Extracción y transformación de datos económicos desde la API del Banco Central de la República Argentina, con Python, PySpark y tablas Delta.",
      footerLink: [
        {
          name: "Ver repositorio",
          url: "https://github.com/jotapeeeeeeee/PROYECTO_BCRA"
        }
      ]
    },
    {
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
      projectName: "FDN-REPORT: dashboard industrial",
      projectDesc:
        "Dashboard interactivo para analizar producción industrial, eficiencia de líneas, calidad y tendencias temporales.",
      footerLink: [
        {
          name: "Ver repositorio",
          url: "https://github.com/jotapeeeeeeee/FDN-REPORT"
        }
      ]
    },
    {
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=900&q=80",
      projectName: "Sistemas de gestión en C y Java",
      projectDesc:
        "Proyectos académicos con estructuras dinámicas, algoritmos de búsqueda y ordenamiento, persistencia en archivos y arquitectura MVC.",
      footerLink: [
        {
          name: "Ver repositorio C",
          url: "https://github.com/jotapeeeeeeee/G07---RodriguezToledo"
        },
        {
          name: "Ver repositorio Java",
          url: "https://github.com/jotapeeeeeeee/Trabajo-Finalizado-MVC"
        }
      ]
    },
    {
      image:
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&q=80",
      projectName: "Secretaría de Adicciones",
      projectDesc:
        "Rediseño responsive de un sitio gubernamental con foco en accesibilidad, UX, Flexbox, Grid y animaciones.",
      footerLink: [
        {
          name: "Ver repositorio",
          url: "https://github.com/jotapeeeeeeee/Secretaria-Adicciones"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Logros y certificaciones"),
  subtitle:
    "Formación y certificaciones que respaldan mi perfil técnico y profesional.",

  achievementsCards: [
    {
      title: "Fundamentos de Inteligencia Artificial de AWS",
      subtitle:
        "Certificación de Amazon Web Services en fundamentos de inteligencia artificial.",
      image: awsLogo,
      imageAlt: "AWS",
      footerLink: [
        {
          name: "Ver certificación",
          url: "https://www.linkedin.com/in/juan-pablo-toledo-860636278/details/certifications/"
        }
      ]
    },
    {
      title: "Ingeniería de Datos en AWS",
      subtitle:
        "Certificación de Amazon Web Services enfocada en ingeniería de datos en la nube.",
      image: awsLogo,
      imageAlt: "AWS",
      footerLink: [
        {
          name: "Ver certificación",
          url: "https://www.linkedin.com/in/juan-pablo-toledo-860636278/details/certifications/"
        }
      ]
    },
    {
      title: "Certificado Profesional de Ciencia de Datos de IBM",
      subtitle:
        "Certificación profesional de IBM y Coursera en ciencia de datos.",
      image: ibmLogo,
      imageAlt: "Data Science",
      footerLink: [
        {
          name: "Ver certificación",
          url: "https://www.linkedin.com/in/juan-pablo-toledo-860636278/details/certifications/"
        }
      ]
    },
    {
      title: "Certificaciones Google",
      subtitle: "Google Analytics, Google Cybersecurity y Google UX Design.",
      image: googleLogo,
      imageAlt: "Google",
      footerLink: [
        {
          name: "Ver certificaciones",
          url: "https://www.linkedin.com/in/juan-pablo-toledo-860636278/details/certifications/"
        }
      ]
    },
    {
      title: "Inglés avanzado C1 de EF SET",
      subtitle: "Certificación de inglés avanzado C1 de EF Education First.",
      image: efsetLogo,
      imageAlt: "English C1",
      footerLink: [
        {
          name: "Ver certificación",
          url: "https://www.linkedin.com/in/juan-pablo-toledo-860636278/details/certifications/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blog",
  subtitle: "Me gusta desarrollar proyectos y compartir lo que aprendo.",
  displayMediumBlogs: false, // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "¿Por qué React es una gran opción?",
      description:
        "React es una biblioteca de JavaScript para construir interfaces de usuario."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Currículum",
  subtitle: "Descarga mi currículum",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contacto ☎️"),
  subtitle:
    "¿Tienes una propuesta o quieres conversar sobre datos y tecnología? Estoy disponible para escucharte.",
  number: "+54 9 381 332-9564",
  email_address: "jptoledo1302@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
