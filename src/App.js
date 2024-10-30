import * as React from 'react';
import './App.css';
import { ThemeProvider } from '@material-ui/core/styles';
import AppNavigation from "./navigation";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {theme} from "./theme";

function App() {
    return (
        <ThemeProvider theme={theme}>
          <AppNavigation />
            <ToastContainer />
        </ThemeProvider>
    );
}

export default App;