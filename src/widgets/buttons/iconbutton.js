import { buttonProps, buttonProps, buttonProps,core_button } from "./core_button";

const Props = {
    text:"",
    id:"",
    icon:{},
    disable:false,
    onEvent:{
        click(){},
        ondbclick(){}
    },
    style:styleProps
}

class icon_button extends core_button{
    constructor(props){

        /** call core button class */
        super(props)
        this.p = {...buttonProps,...props}

        /** first cleat button html */
        this.element.innerHTML = "";

        /** insert icon to button */
        this.element.appendChild(this.p.icon);
        
        /** set default style to icon */
        this.element.style.height = "50px"
        this.element.style.fontSize = this.element.style.height;
        



    }

    set icon(i){
        /** set icon to button */
        this.p.icon = i;
        this.element.appendChild(i.icon)


    }
    get icon(){
        return this.p.icon.name
    }
}


/** create IconButton function for dont use new keyword */

function IconButton(props=Props){
    /** return full icon button */

    return new icon_button(props)
}

export {IconButton}