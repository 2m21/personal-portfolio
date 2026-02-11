class ProjectData {
    name: string;
    description: string;
    data: string;
    filters: string[];
    img: string;
    info: string;
    shots: string[];
    shotsDescription: string[];
    programs: string[];
    choice: boolean;

    constructor(prName: string, prDescription: string, prData: string, prFilters: string[], prImg: string, prInfo: string, prShots: string[], prShotsDescription: string[], prPrograms: string[], prChoice: boolean) {
        this.name = prName;
        this.description = prDescription;
        this.data = prData;
        this.filters = prFilters;
        this.img = prImg;
        this.info = prInfo;
        this.shots = prShots;
        this.shotsDescription = prShotsDescription;
        this.programs = prPrograms;
        this.choice = prChoice;
    }
}

const ricchiaPr = new ProjectData(
    'Ricchia',
    'Giving a stronger identify by redesining the website.',
    '·  2025',
    ['Web Design', 'Web Development', 'UX-UI Design', 'Branding', 'Graphic Design', 'Animation'],
    '/project-icon-ricchia.jpg',
    "Website redesign for the Apulian restaurant 'Ricchia', focusing on a more contemporary design, with a strong emphasis in illustration and animations.",
    ['/projects-shots/ricchia-shots/ricchia-shot-1.jpg', '/projects-shots/ricchia-shots/ricchia-shot-2.jpg', '/projects-shots/ricchia-shots/ricchia-shot-3.jpg', '/projects-shots/ricchia-shots/ricchia-shot-4.jpg', '/projects-shots/ricchia-shots/ricchia-shot-5.jpg'],
    ["Homepage: Desktop & Mobile", "Homepage: Desktop", "From left to right: Homepage: Long Scroll & Event page: Long Scroll", "Menu page: Desktop & Mobile", "From left to right: Homepage screenshot, Business Lunch page screenshot, Menu page screenshot"],
    ["Wix Studio", "Figma", "Rive", "Illustrator", "Photoshop"],
    false,
);

const casaDaSuiteWebsitePr = new ProjectData(
    'Casa da Suite',
    'A new fresh look focused on clarity.',
    '·  2024',
    ['Web Design', 'UX-UI Design', 'Branding'],
    '/project-icon-casa-da-suite.jpg',
    "Website redesign for Casa da Suite, a short-rent company based on Milan that holds a diverse portfolio of structures in the area. One of the main goals of the redesign was to create a new filtered database to customize future marketing strategies.",
    ['/projects-shots/casadasuite-website-shots/casadasuite-website-shot-1.jpg', '/projects-shots/casadasuite-website-shots/casadasuite-website-shot-2.jpg', '/projects-shots/casadasuite-website-shots/casadasuite-website-shot-3.jpg', '/projects-shots/casadasuite-website-shots/casadasuite-website-shot-4.jpg', '/projects-shots/casadasuite-website-shots/casadasuite-website-shot-5.jpg', '/projects-shots/casadasuite-website-shots/casadasuite-website-shot-6.jpg'],
    ["From left to right: Homepage: Desktop & Map: Mobile", "Homepage: Long Scroll", "From left to right: Homepage: Mobile, Product Page: Mobile & Filters: Mobile", "Search page & map: Desktop", "From left to right: Search: Mobile, Map: Mobile, Product list: Mobile", "Product page: Desktop"],
    ["Figma", "Photoshop"],
    false,
);

const naturallyPr = new ProjectData(
    'Naturally App',
    'Customizable cosmetics for every skin type.',
    '·  2025',
    ['UX-UI Design', 'Mobile', 'Graphic Design', 'Branding'],
    '/project-icon-naturally.jpg',
    "Naturally is a DIY natural cosmetics app, created with the idea of customization and socialization. The goal of Naturally is to give the user the power to create and customize natural cosmetics, regardless of its initial skill and knowledge on the field.",
    ['/projects-shots/naturally-shots/naturally-shot-1.jpg', '/projects-shots/naturally-shots/naturally-shot-2.jpg', '/projects-shots/naturally-shots/naturally-shot-3.jpg', '/projects-shots/naturally-shots/naturally-shot-4.jpg', '/projects-shots/naturally-shots/naturally-shot-5.jpg', '/projects-shots/naturally-shots/naturally-shot-6.jpg', '/projects-shots/naturally-shots/naturally-shot-7.jpg'],
    ["From left to right: Welcome screen, Home screen, Category screen, Custom Recipe Creator", "Multiple screenshots from the app", "Onboarding screenshots", "From left to right: Search screen, Home screen, Notifications screen", "From left to right: Category screen, Product screen", "From left to right: Category screen, Product screen, Custom Recipe Creator screenshots", "From left to right: Recipes screen, Recipe Category screen, Recipe screen"],
    ["Figma", "Illustrator", "Photoshop"],
    true,
);

const aranginoDeliveryPr = new ProjectData(
    "Arangino's Delivery",
    "The new delivery service for Milan's hottest arancini.",
    '·  2025',
    ['Web Design', 'Web Development', 'Graphic Design', 'Animation'],
    '/project-icon-arangino.jpg',
    "One-pager created for the Street Food 'Arangino' as a B2B model to offer catering and food services for events in the Milan's area.",
    ['/projects-shots/arangino-website-shots/arangino-shot-1.jpg', '/projects-shots/arangino-website-shots/arangino-shot-2.jpg', '/projects-shots/arangino-website-shots/arangino-shot-3.jpg'],
    ["Hero mockup", "Hero screenshot", "Page Long Scroll"],
    ["Wix Studio", "Figma", "Rive", "Illustrator", "Photoshop"],
    false,
);

const aranginoSocialPr = new ProjectData(
    "Arangino's Social Media",
    "Milan's new arancini and cannoli.",
    '·  2024-2025',
    ['Graphic Design'],
    '/project-icon-arangino.jpg',
    'info',
    ['imgs source'],
    ["Desc"],
    ["Illustrator", "Photoshop"],
    false,
);

const fraschiniWebsitePr = new ProjectData (
    "Residence Fraschini's Website",
    'A booking plaftorm based on flexibility.',
    '·  2024',
    ['Web Design', 'UX-UI Design', 'Mobile', 'Branding', 'Graphic Design'],
    '/project-icon-fraschini.jpg',
    "I was comissioned to design the logo and website for 'Residence Fraschini', a new structure in Milan with over 160 different apartments. It offers both long and short terms solutions, making it flexible for all sorts of clients.",
    ['/projects-shots/fraschini-shots/fraschini-shot-1.jpg', '/projects-shots/fraschini-shots/fraschini-shot-2.jpg', '/projects-shots/fraschini-shots/fraschini-shot-3.jpg', '/projects-shots/fraschini-shots/fraschini-shot-4.jpg', '/projects-shots/fraschini-shots/fraschini-shot-5.jpg', '/projects-shots/fraschini-shots/fraschini-shot-6.jpg'],
    ["Homepage: Desktop & Mobile", "Homepage: Desktop", "From left to right: Homepage: Mobile, Search: Mobile & Product Page: Mobile", "Business Cards with the custom branding", "Exterior advertisement for the residence", "Search page: Desktop"],
    ["Figma", "Illustrator", "Photoshop"],
    false,
);

const fraschiniBrandingPr = new ProjectData(
    "Residence Fraschini's Branding",
    'A modern look to go along with a new project.',
    '·  2024',
    ['Graphic Design', 'Branding'],
    '/project-icon-fraschini.jpg',
    'info',
    ['imgs source'],
    ["Desc"],
    ["Illustrator"],
    false,
);

const marinellaGraphicPr = new ProjectData(
    "La Marinella Loano",
    "One of Loano's most iconic places, revisited.",
    '·  2024-2025',
    ['Graphic Design'],
    '/project-icon-marinella.jpg',
    'info',
    ['imgs source'],
    ["Desc"],
    ["Illustrator"],
    false,
);

const jabonariumGraphicPr = new ProjectData(
    "Jabonarium",
    'Natural cosmetics, for everyone.',
    '·  2021-2024',
    ['Graphic Design'],
    '/project-icon-jabonarium.jpg',
    'info',
    ['imgs source'],
    ["Desc"],
    ["Illustrator", "Photoshop", "InDesign"],
    false,
);

export const projectData = [ricchiaPr, naturallyPr, casaDaSuiteWebsitePr, aranginoDeliveryPr, fraschiniWebsitePr];