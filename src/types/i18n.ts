export interface Translations {
  nav: {
    about: string;
    projects: string;
    skills: string;
    contact: string;
  };
  hero: {
    greeting: string;
    subtitle: string;
    contactButton: string;
    viewProjects: string;
    roles: {
      developer: string;
      youtuber: string;
      designer: string;
    };
  };
  projects: {
    title: string;
    viewCode: string;
    viewDemo: string;
  };
  skills: {
    title: string;
    categories: {
      frontend: string;
      backend: string;
      languages: string;
    };
  };
  contact: {
    title: string;
    info: {
      title: string;
      email: string;
      phone: string;
      location: string;
      telegram: string;
    };
    form: {
      name: string;
      email: string;
      message: string;
      send: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
  };
  activity: {
    title: string;
    listening: string;
    playing: string;
    offline: string;
  };
}