import { Widget } from '../core_widget'
import { styleProps } from '../styles_props_suggetions'


class _web_view extends Widget {
    constructor(props) {
        super(document.createElement("iframe"), props);
        // this.element = document.createElement("iframe")

        if (props.source) {
            this.source = props.source;
        }
        if (props.title) {
            this.title = props.title;
        }
        if (props.name) {
            this.name = props.name;
        }
        if (props.allow) {
            this.allow = props;
        }
        if (props.loading) {
            this.loding = props.loading;
        }
        if (props.fullScreen) {
            this.fullScreen = props.fullScreen;
        }
        if (props.sandBox) {
            this.sandBox = props.sandBox
        }

    }

    set source(src) {
        this.element.src = src;
    }
    get source() {
        return this.element.src;
    }
    set title(ti) {
        this.element.title = ti;
    }
    get title() {
        return this.element.title;
    }
    set name(na) {
        this.element.name = na;
    }
    get name() {
        return this.element.name;
    }
    set sandBox(v) {
        this.element.sandbox = v;
    }
    get sandBox() {
        return this.element.sandbox
    }
    set allow(v) {
        this.element.allow = v;
    }
    get allow() {
        return this.element.allow
    }
    set loding(v) {
        this.element.loading = v;
    }

    get loding() {
        return this.element.loading;
    }
    set fullScreen(v = false) {
        this.element.allowFullscreen = v;
    }
    get fullScreen() {
        return this.element.allowFullscreen
    }
}

function WebView(props = {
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
    fullScreen: false,
    allow: "",
    name: "",
    sandBox: "",
    title: "",
    source: "",
    loding: "",
    id:"",
    className:"",
    visible:true,
    onEvent:{},

}) {

    return new _web_view(props)

}

export {WebView}