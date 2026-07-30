
import { IDRegister } from "./registration/id_register";
import { _theme } from "./themes/theme";
import '../lib/default_nlui.css'
import { Navigator } from "../main";

var __navBar = null

class App {
    constructor({ home, top, bottom, routes, sideDrawer,extraWidget }) {

        /** create home and route this class */

        this.routes = routes
        this.home = home
        this.top = top;
        this.bottom = bottom
        this.rootEl = null
        this.drawer = sideDrawer
        this.extraWidget = extraWidget
        


    }
    static Theme = new _theme()


    /** create id registration class */
    static ids = new IDRegister();


    configure(config) {

        /** configure  gived title and favicon and more  */
        if (config.title) {
            document.title = config.title;
        }
        var link = document.createElement("link");
        link.rel = "icon";
        link.href = config.favicon;


        document.head.appendChild(link)
        /** configure link */
        if (config.links) {
            for (let link of config.links) {
                const linktag = document.createElement("link");
                for (let [key, value] of Object.entries(link)) {

                    linktag[key] = value;

                }
                document.head.appendChild(linktag)
            }
        }
        /** configure meta */
        if (config.metas) {
            for (let meta of config.metas) {
                const metaTag = document.createElement("meta");
                for (let [key, value] of Object.entries(meta)) {

                    metaTag[key] = value
                }

                document.head.appendChild(metaTag)
            }

        }
    }

    run() {
        // ***********************/
        /** create local app to global app  */
        window.app = this;

        /** create root element */
        this.rootEl = document.createElement("div")
        this.rootEl.style.minHeight = "100vh"
        this.rootEl.style.position = "fixed"
        this.rootEl.style.width = "100vw"
        // this.rootEl.style.overflow = "visible"
        /************************* */
       
        let path = Navigator.getPath()
        
        var Screen = this.routes ? this.routes[path] : this.home


        Screen = new Screen();
        const config = Screen.config();
        const build = Screen.build();
        //***************************** */

        /** configure screen config */

        config ? this.configure(config) : null;
        /***************************** */

        /** giv error for if not return a widget of build method */
        if (!build) throw new Error("build must return a widget")
        document.body.innerHTML = ""

        let tCheck = config.topBar ?? true;
        let dCheck = config.drawer ?? true;
        let bCheck = config.bottomBar ?? true;
        let extra = config.extraWidget ?? true;


        if (this.top && tCheck) {
            // this.rootEl.appendChild(this.top.element)
            document.body.appendChild(this.top.element)
        }
        if(this.extraWidget && extra){
            for(let [key,valuee] of Object.entries(this.extraWidget)){
                document.body.appendChild(valuee.element)
            }
        }
        if (this.drawer && dCheck) {
            this.rootEl.appendChild(this.drawer.element)
        }
        if (build) {
            this.rootEl.appendChild(build.element)
        }
        if (this.bottom && bCheck) {
            this.rootEl.appendChild(this.bottom.element)
        }

        document.body.appendChild(this.rootEl)




        // const link = document.createElement("link")
        // link.rel = "stylesheet";
        // link.href = new URL("../lib/default_nlui.css", import.meta.url).href;

        // document.head.appendChild(link)



    }
    resetAllDefaultStyle() {
        const st = document.createElement("style")

        st.innerHTML = `
        *{
            
            margin:0;
            padding:0;
            box-sizing:border-box;
           
        }
        `
        document.head.appendChild(st)

    }


    static setTitle(t) {
        document.title = t;
    }

    static onEvent(event , handler){
        document.addEventListener(event,handler)
    }
}


export { App }