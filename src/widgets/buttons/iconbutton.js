import { Widget } from "../core_widget";

const IconButtonStyle = {
    padding:"8px 8px",
    background:"rgba(200,200,200,0)",
    fontSize:"40px",
    border:"none",
    borderRadius:"50%",
    boxShadow:"0 1px 2px gray"
}

class icon_button extends Widget{
    constructor(props){

        super(document.createElement("button"),props,IconButtonStyle)
        /** first cleat button html */
        this.element.innerHTML = "";

        /** insert icon to button */
        if(props.icon){
            this.element.appendChild(props.icon.icon);
        }else{
            throw new Error("IconButton must be have a icon")
        }
  

    }

    set icon(i){
        /** set icon to button */
        this.props.icon = i;
        this.element.appendChild(i.icon)


    }
    get icon(){
        return this.props.icon.name
    }
}


/** create IconButton function for dont use new keyword */

function IconButton(props){
    /** return full icon button */

    return new icon_button(props)
}

export {IconButton}