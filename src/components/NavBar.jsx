import { AppBar, Tabs, Tab } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export default function NavBar() {
    const location = useLocation();
    const navigate = useNavigate();

    const currentTab = location.pathname.startsWith("/drivers") ? 0 : 1;

    return (
        <AppBar position ="static" color ="primary">
            <Tabs value= {currentTab} textColor="inherit" indicatorColor= "secondary">
                <Tab label="Drivers" onClick={() => navigate("/drivers")} />
                <Tab label="Constructors" onClick={() => navigate("/constructors")} />  
            </Tabs>
        </AppBar>
    );
}