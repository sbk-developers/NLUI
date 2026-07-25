import { Widget } from '../core_widget'
import { styleProps } from '../styles_props_suggetions'



const imgDefaultStyle = {
    height: "200px",
    border: '1px solid #661111',
    borderRadius: "10px",
    
}
class _image extends Widget {

    constructor(props) {
        /** call the parent class */
        super(document.createElement("img"), props, imgDefaultStyle)
        /** set source to image */

        if (props.source) {
            this.element.src = props.source
        }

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

function Image(props={style:styleProps}){
    return new _image(props)
}

export {Image}