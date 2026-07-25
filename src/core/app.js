
import { IDRegister } from "./registration/id_register";
import { _theme } from "./themes/theme";


class App{
    constructor({home,routes}){

        /** create home and route this class */
      
        this.routes = routes
        this.home = home

        
    }
    static Theme = new _theme()

    
    /** create id registration class */
    static ids = new IDRegister();


    configure(config){

        /** configure  gived title and favicon and more  */
        document.title = config.title;
        var link = document.createElement("link");
        link.rel = "icon";
        link.href = config.favicon;
        
        document.head.appendChild(link)
    }

    run(){
        // ***********************/
        /** create local app to global app  */
        window.app = this;
        /************************* */
        /**  create screen build and config logic */
        const path = location.pathname;
        var Screen = this.routes?this.routes[path]:this.home
        
        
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
        mainElement.innerHTML = ""

        mainElement.appendChild(build.element)


        /** create default html style */
        const st = document.createElement("style")

        st.innerHTML = `
        *{
            overflow:hidden;
        }
        
        `
        document.head.appendChild(st)



    }
    resetAllDefaultStyle(){
        const st = document.createElement("style")

        st.innerHTML = `
        *{
            overflow:hidden;
            margin:0;
            padding:0;
            box-sizing:border-box;
        }
        `
        document.head.appendChild(st)

    }
}


export {App}