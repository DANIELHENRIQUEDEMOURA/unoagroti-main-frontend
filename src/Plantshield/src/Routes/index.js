
import ParteCulturaMilho from "../Components/ParteCulturaMilho";
import PragasDoencas from "../Components/PragasDoencas";
import Pragas from "../Components/Pragas";
import Doencas from "../Components/Doencas";
import Configuracoes from "../Components/Configuracoes";
import ProductTabs from "../Components/Tabs";
import Home from "../Components/Home";
export const PlantshieldRouter = [
    {
        path: '/plantshield/home',
        component: <Home />
    },
    {
        path: '/plantshield/parte-cultura-milho',
        component: <ParteCulturaMilho />
    },
    {
        path: '/plantshield/pragas-doencas',
        component: <PragasDoencas />
    },
    {
        path: '/plantshield/pragas-list',
        component: <Pragas />
    },
    {
        path: '/plantshield/pragas',
        component: <Pragas />
    },
    {
        path: '/plantshield/doencas-list',
        component: <Doencas />
    },
    {
        path: '/plantshield/doencas',
        component: <Doencas />
    },
    {
        path: '/plantshield/configuracoes',
        component: <Configuracoes />
    },
    {
        path: '/plantshield/recomendacao/:nome',
        component: <ProductTabs />
    },
];
