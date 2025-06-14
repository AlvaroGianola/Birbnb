import { Outlet } from "react-router";
import { NavBar } from "../../components/navbar/NavBar";
import "./Layout.css"

export function Layout() {

    return (
        <>
            <NavBar />
            <Outlet />
        </>
    )
}