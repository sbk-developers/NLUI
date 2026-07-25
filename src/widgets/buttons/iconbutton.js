import { Widget } from "../core_widget";
import { styleProps } from '../styles_props_suggetions'
import { createStyle } from "../../core/css_manager";


const IconButtonStyle = {
    height: "50px",
    width: "50px",
    background: "rgba(200,200,200,0)",
    fontSize: "40px",
    // border:"none",
    // borderRadius:"50%",
    // boxShadow:"0 1px 2px gray",
    display: "flex",
    alignItems:"center",
    justifyContent:"center",
    
}

class icon_button extends Widget {
    constructor(props) {

        super(document.createElement("div"), props, IconButtonStyle)
        /** first cleat button html */
        this.element.innerHTML = "";
        this.props = props;
        this._icon = null

        /** insert icon to button */
        if (props.icon) {
            this._icon = props.icon
            this.updateIcon()
        }


    }

    set icon(i) {
        this._icon = i;
        this.updateIcon()

    }
    
    updateIcon() {
       
        this.element.innerHTML = "";
        this.element.insertAdjacentHTML("beforeend", this._icon.icon)
        

        const svg = this.element.querySelector("svg");
        if (svg) {
            let size = this.props.style?.fontSize || "40px";
            if(typeof this.props.style?.fontSize == 'function'){
                size = "40px"
            }


            svg.style.width = size;
            svg.style.height = size;
            
            console.log(size)

            
        }
    
    }
   
    // setStyle(){
    //     this.updateIcon()
    // }

    get icon() {
        return this.props.icon.name
    }
}


/** create IconButton function for dont use new keyword */

function IconButton(props = { style: styleProps }) {
    /** return full icon button */

    return new icon_button(props)
}

export { IconButton }