import { Outlet } from "react-router-dom"
import Header from "../Header/Header"
import Footer from "../Footer/Footer"
import style from "./Layout.module.css";

export default function Layout({children}) {
    

    return (<>
        <div className={style.Layout} >
            <Header />
            <main className={style.main}>
                {children ?? <Outlet/>}
            </main>
            <Footer/>
    </div>
    </>)

}