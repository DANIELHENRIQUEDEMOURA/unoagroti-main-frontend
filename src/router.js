import DashboardIcon from '@material-ui/icons/Dashboard';
import HomePage from "./Home/Pages/home";
import TechnicMenu from "./Home/Pages/home/Axes/Technic";
import EconomicMenu from "./Home/Pages/home/Axes/Economic";
import EnvironmentMenu from "./Home/Pages/home/Axes/Environment";
import {SettingsOutlined} from "@material-ui/icons";
import {NatureOutlined} from "@material-ui/icons";
import {AttachMoneyOutlined} from "@material-ui/icons";
import {green} from '@material-ui/core/colors';
import {PlantshieldRouter} from "./Plantshield/src/Routes";
import {GreenvisionRouter} from "./Greenvision/src/Routes";

const plantshieldRouter = PlantshieldRouter;
const greenvisionRouter = GreenvisionRouter;
const menuRouter = [
    {
        path: '/home',
        text: 'Home',
        icon: <DashboardIcon />,
        component: <HomePage />
    },
    {
        path: '/menu/technic',
        text: "Técnico",
        icon: <SettingsOutlined style={{fontSize: 25, color: green[50]}} />,
        component: <TechnicMenu />
    },
    {
        path: '/menu/economic',
        text: 'Econômico',
        icon: <AttachMoneyOutlined style={{fontSize: 25, color: green[50]}} />,
        component: <EconomicMenu />
    },
    {
        path: '/menu/environment',
        text: 'Ambiental',
        icon: <NatureOutlined style={{fontSize: 25, color: green[50]}} />,
        component: <EnvironmentMenu />
    },
];
export const router = [...menuRouter, ...plantshieldRouter, ...greenvisionRouter]
