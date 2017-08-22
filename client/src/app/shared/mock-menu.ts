import { Link } from "./../common/link";

/**
 * Only use for tests
 * @type {Link[]}
 */
export const NAVLINKS: Link[] = [
  // { src: "sources-et-applications", text: "Sources et Applications" },
  // { src: "nos-services", text: "Nos services" },
  // { src: "developpeurs", text: "Développeurs" },
  // { src: "contact", text: "Contact" },
  // { src: "mon-compte", text: "Mon Compte" },
  new Link("accidents/analyse", "Accident/analyse"),
  new Link("accidents/carte", "Accident/carte"),
  new Link("accidents", "Accidents"),
  new Link("elections", "Elections"),
  new Link("register", "Inscription"),
  new Link("connexion", "Connexion"),
];
