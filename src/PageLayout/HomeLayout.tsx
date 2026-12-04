import { Outlet } from "react-router-dom"
import { Header } from "../components/block/Header"


export const HomeLayout = () => {
  return (
    <div>   
        <Header />
        <Outlet />
    </div>
  );
}