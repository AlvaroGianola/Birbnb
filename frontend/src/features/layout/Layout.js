import { Outlet } from "react-router";
import { NavBar } from "../../components/navbar/NavBar";

export function Layout() {

    return (
        <>
            <NavBar />
            <Outlet />
        </>
    )
}