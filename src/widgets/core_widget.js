import { App } from "../core/app";
import { genarateClassName, createStyle, createMediaScreen, createAnimation } from "../core/css_manager";
import { styleProps } from "./styles_props_suggetions";
// import { default_css } from "../lib/default_nlui.css"




export class Widget {
    constructor(element, props = {}) {
        /** create main element */

        this.element = element;
        this.props = props;
        const style = { ...this.props.style };
        this.__id = props.id;
        this.class = genarateClassName();
        this.element.classList.add(this.class);
        this.styleTag = document.createElement("style");
        this.style = this.element.style;
        this.__visible = true;



        


        document.head.appendChild(this.styleTag)

        /** set hover,active,focus efect */
        this.styleTag.textContent += createStyle(this.class, {
            style,
            hover: props.hover,
            active: props.active,
            focus: props.focus
        })
        this.updateStyle()

        /** set media screen control */
        if (this.props.media) {
            this.styleTag.textContent += createMediaScreen(this.class, props.media)
            this.updateStyle()
        }
        /** set animation */

        if (this.props.animation) {
            this.styleTag.textContent += createAnimation(this.class, props.animation)
            this.updateStyle()
        }


        /** class chekk */
        if (props.className) {
            this.className = props.className
       
        }
        /** check id an register */
        if (props.id) {

            this.id = props.id
        }

        if (props.whiteSpace) {
            this.element.style.whiteSpace = props.whiteSpace
        }
        this.setID

        /** check visible to hide and show */
        if (props.visible === false) {
            this.hide();
            this.__visible = false
        } else {
            this.show();
            this.__visible = true
        }
        /** check event  */
        if (this.props.onEvent) {
            for (const [event, handler] of Object.entries(this.props.onEvent || {})) {
                this.onEvent(event, handler)
            }
        }
        


    }
    /** set animation */

    set animation(v = styleProps) {

        this.styleTag.textContent += createAnimation(this.class, v);
        this.updateStyle()
        // console.log(createAnimation(this.className,v))
    }
    /** set media screen */
    set media(v = styleProps) {
        this.styleTag.textContent += createMediaScreen(this.class, v);
        this.updateStyle()
    }
    /** set hover efect */

    set hover(v = styleProps) {

        this.styleTag.textContent += createStyle(this.class, { hover: v });
        this.updateStyle()
    }
    /** set active efect*/
    set active(v = styleProps) {
        this.styleTag.textContent += createStyle(this.class, { active: v });
        this.updateStyle()
    }
    /** set focus efect */

    set focus(v = styleProps) {
        this.styleTag.textContent += createStyle(this.class, { focus: v })
        this.updateStyle()
    }

    /** set id to element */

    set id(id) {
        this.__id = id;
        App.ids.register(id, this)
    }

    /** set style to element */
    setStyle(style = styleProps) {
        if (this.props.style) {
            this.styleTag.textContent = createStyle(this.class, { style: this.props.style })
        }
        this.styleTag.textContent += createStyle(this.class, { style: style })
        this.updateStyle()

    }

    updateStyle() {
        this.style = this.element.style
    }
    /** create event handler to handle event */
    onEvent(event, handler) {
        this.element.addEventListener(event, handler)
    }

    /** set hide and show */
    hide() {
        this.element.style.display = 'none';
        this.__visible = false
    }

    show() {
        this.element.style.display = "";
        this.__visible = true
    }

    toggleVisible() {

        this.element.style.display = this.__visible ? "" : "none"
    }

    clearContent() {
        this.element.innerHTML = ""
    }

    click() {
        this.element.click()
    }

    onMount() {
        //pass
    }
    onUnmount() {
        // pass 
    }

    setWhiteSpace(v) {

    }

    set html(v) {

        this.element.innerHTML = v;
    }

    get html() {
        return this.element.innerHTML
    }

    set className(v) {
        if (typeof v === "string") {
            this.element.classList.add(...v.trim().split(/\s+/));
           
        } else if (Array.isArray(v)) {
            this.element.classList.add(...v)
        }
    }

    get className() {

        return this.element.classList.contains
    }

    toFocus(){
        this.element.focus()
        
    }
}