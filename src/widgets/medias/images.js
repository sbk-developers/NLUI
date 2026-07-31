import { Widget } from '../core_widget'
import { styleProps } from '../styles_props_suggetions'




class _image extends Widget {

    constructor(props) {
        /** call the parent class */
        super(document.createElement("img"), props)
        /** set source to image */

        if (props.source) {
            this.element.src = props.source
        }
        this.className = "i_m_default"

    }
    /** set source to image */

    set source(v) {
        this.element.src = v;
    }
    /** get source  */
    get source(){
        return this.element.src
    }
}



/** create Image function for dont use new keywod */

function Image(props={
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
    id:"",
    className:"",
    source:"",
    visible:true,
    onEvent:{},
}){
    return new _image(props)
}

export {Image}