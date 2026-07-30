import { Widget } from "../core_widget";
import { styleProps } from '../styles_props_suggetions'
import { createStyle } from "../../core/css_manager";



class icon_button extends Widget {
    constructor(props) {

        super(document.createElement("div"), props)
        /** first cleat button html */
        
        this.element.innerHTML = "";
        this.props = props;
        this._icon = null

        /** insert icon to button */
        if (props.icon) {
            this._icon = props.icon
            this.updateIcon()
        }
        this.className = "i_btn_default"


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


            svg.style.width = "20px"
            svg.style.height = "20px"
            if (this.props.iconSize) {
                svg.style.width = this.props.iconSize
                svg.style.height = this.props.iconSize
            }
            this.element.style.display = "flex";
            this.element.style.alignItems = "center";
            this.element.style.justifyContent = "center";
            this.element.style.height = svg.style.height
            this.element.style.width = svg.style.width



        }
        

    }
    set iconSize(v){
        this.props.iconSize = v;
        this.updateIcon()
    }

    // setStyle(){
    //     this.updateIcon()
    // }

    get icon() {
        return this._icon.name
    }
}


/** create IconButton function for dont use new keyword */

function IconButton(props = {
    style: styleProps,
    hover: styleProps,
    media: {
        String: styleProps
    },
    active: styleProps,
    focus: styleProps,
    animation: {
        keyframes: styleProps
    },
    id: "",
    className: "",
    icon: {},
    visible: true,
    iconSize: "",
}) {
    /** return full icon button */

    return new icon_button(props)
}

export { IconButton }