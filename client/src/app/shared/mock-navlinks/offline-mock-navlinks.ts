import { Link } from "./../../common/link";

/**
 * Only use for tests
 * @type {Link[]}
 */
export const OFFLINENAVLINKS: Link[] = [
  // { src: "sources-et-applications", text: "Sources et Applications" },
  // { src: "nos-services", text: "Nos services" },
  // { src: "developpeurs", text: "Développeurs" },
  // { src: "contact", text: "Contact" },
  // { src: "mon-compte", text: "Mon Compte" },
  // {src: "/overview/accidents/analyse", text: "Accident/analyse"},
  // {src: "/overview/accidents/carte", text: "Accident/carte"},
  // {src: "/overview/elections/analyse", text: "Election/analyse"},
  // {src: "/overview/elections/carte", text: "Election/carte"},
  new Link("accidents", "Accidents"),
  new Link("elections", "Elections"),
  new Link("tweets", "Tweets"),
  new Link("register", "Inscription"),
  new Link("connexion", "Connexion"),
];
