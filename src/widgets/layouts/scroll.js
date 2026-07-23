import { core_layout } from "./corelayout";
import { App } from "../../core/app";


const layoutProps = {
    children: [],
    id: "",
    x_scroll:false,
    y_scroll:true,
    text: "",
    disable: false,
    onEvent: {
        click() { },
        dbclick() { },
    },
    style: styleProps

}

class scroll_layout extends core_layout{
    constructor(props){
        //call the parent class
        super(props)
        this.p ={...layoutProps,...props};
        

        /** lest create column layout default style */
        let sc_style = {
            overflowX: props.x_scroll ? 'auto' : 'hidden',
            overflowY : props.y_scroll ? 'auto' : 'hideen',

        }
        /**
         * @typedef {Object.<string,string>} sc_style
         */
    

        Object.assign(this.element.style,sc_style)


    }

    /** set and get x scroll control */
    set x_scroll(v){
        
        this.p.x_scroll = v?true:false;
        this.element.style.overflowX = v?'auto':'hidden';
    }
    get x_scroll(){
        return this.p.x_scroll;
    }

    /** set and get y scroll control */

    set y_scroll(v){
        this.p.y_scroll = v?true:false;
        this.element.style.overflowY = v?'auto':'hidden';
    }


}

/** create ScrollView function for dont use new keyword */

function ScrollView(props=layoutProps){
    // return full column layout
    return new scroll_layout(props)
}

export {ScrollView}