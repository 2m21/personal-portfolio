class AppsData {
    name: string;
    icon: string;

    constructor(appName: string, appIcon: string) {
        this.name = appName;
        this.icon = appIcon;
    }
}

const appListLight : AppsData[] = [
    new AppsData ('React', '/about-icons/program-icon-react-light.svg'),
    new AppsData ('NextJS', '/about-icons/program-icon-next-light.svg'),
    new AppsData ('Figma', '/about-icons/program-icon-figma-light.svg'),
    new AppsData ('Illustrator', '/about-icons/program-icon-illustrator-light.svg'),
    new AppsData ('Photoshop', '/about-icons/program-icon-photoshop-light.svg'),
    new AppsData ('Indesign', '/about-icons/program-icon-indesign-light.svg'),
    new AppsData ('After Effects', '/about-icons/program-icon-after-effects-light.svg'),
    new AppsData ('Rive', '/about-icons/program-icon-rive-light.svg'),
];

const appListDark : AppsData[] = [
    new AppsData ('React', '/about-icons/program-icon-react-dark.svg'),
    new AppsData ('NextJS', '/about-icons/program-icon-next-dark.svg'),
    new AppsData ('Figma', '/about-icons/program-icon-figma-dark.svg'),
    new AppsData ('Illustrator', '/about-icons/program-icon-illustrator-dark.svg'),
    new AppsData ('Photoshop', '/about-icons/program-icon-photoshop-dark.svg'),
    new AppsData ('Indesign', '/about-icons/program-icon-indesign-dark.svg'),
    new AppsData ('After Effects', '/about-icons/program-icon-after-effects-dark.svg'),
    new AppsData ('Rive', '/about-icons/program-icon-rive-dark.svg'),
];