    // import { useState } from 'react'
    // import reactLogo from './assets/react.svg'
    // import viteLogo from '/vite.svg'
    // import './App.css'

    import Sidebar from "./components/Sidebar";
    import MainContent from "./components/MainContent";
    import Spacer from "./components/Spacer";
    import SettingsDrawer from "./components/SettingDrawer";

    function App() {
    return (
        <div className="app">
            <Sidebar></Sidebar>
            <MainContent></MainContent>
            <Spacer></Spacer>
            <SettingsDrawer />
        </div>
    );
    }

    export default App
