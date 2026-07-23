
import { IDRegister } from "./registration/id_register";


class App{
    constructor({home,routes}){

        /** create home and route this class */
        this.home = home;
        this.routes = routes?routes:{home:home};

        
    }

    
    /** create id registration class */
    static ids = new IDRegister();


    configure(config){

        /** configure  gived title and favicon and more  */
        document.title = config.title;
        var link = document.createElement("link");
        link.rel = "favicon/icon";
        link.href = config.favicon;
    }

    run(){
        // ***********************/
        /** create local app to global app  */
        window.app = this;
        /************************* */
        /**  create screen build and config logic */
        const path = location.pathname;
        var Screen = this.routes[path]? this.routes: this.home || this.home;
        Screen = new Screen();
        const config = Screen.config();
        const build = Screen.build();
        //***************************** */

        /** configure screen config */

        config?this.configure(config):null;
        /***************************** */

        /** giv error for if not return a widget of build method */
        if(!build) throw new Error("build must return a widget")

        const mainElement = document.body;

        mainElement.appendChild(build.element)


        /** create default html style */
        const st = document.createElement("style")

        st.innerHTML = `
        *{
            overflow:hidden;
        }
        
        `



    }
}


export {App}