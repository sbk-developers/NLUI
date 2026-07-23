import { App } from '../../core/app'
import { styleProps } from '../styles_props_suggetions'


/**
 * @typedef {Object} buttonProps
 * @property {string} text
 * @property {string} [id]
 * @property {boolean} [desable]
 * @property {() => void} [onEvent]
 * @property {Object.<string,string>} [style]
 * @property {Array} [children]
 */

/** create props for layout props propaty suggetion */
const layoutProps = {
    children: [],
    id: "",
    text: "",
    disable: false,
    onEvent: {
        click() { },
        dbclick() { },
    },
    style: styleProps

}





class core_layout {

    constructor(props) {
        /** create div element */
        this.p = {...layoutProps,...props};
        this._disable = this.p.disable;
        this.element = document.createElement("div")

        /** set textContent to button */

        this.element.textContent = this.p.text;

        /***************************** */
        /** add style to button */
        Object.assign(this.element.style, this.p.style);

        /** desable and enable button */

        this._disable ? this.element.style.display = "none" : 'block';

        /** append children to layout */
        if(this.p.children){
            for(const child of this.p.children){
                this.element.appendChild(child.element)
            }
        }

        /******************************************* */
        /** add event to button */
        for (let [event, handler] of Object.entries(this.p.onEvent || {})) {

            this.element.addEventListener(event, handler)
        }

        /** register this widget to ids */

        this.p.id ? App.ids.register(this.p.id, this) : null;
        
        

    }
    get style(){
        return this.element.style
    }
    set disable(f) {
        /** desable and enable button */
        this._disable = f ? true : false

        this.element.style.display = f ? 'none' : 'block';
    }

    get disable() {
        //** return true if button it desable else false */
        return this._disable ? true : false
    }
    /** set style to button */

    setStyle(style = styleProps) {
        /** set style */
        Object.assign(this.element.style, style);
    }

    set id(id) {

        /** register this widget to ids  */
        id ? App.ids.register(id, this) : null;
        id ? this.p.id = id : this.p.id = this.p.id;


    }

    get id(){
        return this.p.id
    }
    /** set event to button */
    onEvent(event, handler) {

        this.element.addEventListener(event, handler);

    }
    set text(text) {
        /** set text to button and this text */

        this.p.text = text;
        this.element.textContent = text;
    }
    get text() {
        /** return button textContent */
        return this.p.text
    }

    addWidget(widget){
        /** append child to layout */
        this.p.children += widget;
        this.element.appendChild(widget.element);
    }
    get child(){
        return this.p.children
    }

}


export {core_layout,layoutProps}
