# NLUI
> Native Like User Interface for the web
- Build modern web applications with a native-like development experience using pure JavaScript.
- Write less HTML.
- Write smaller CSS.
- Focus on Your application.

## Getting Started

- Follow the documentation at [NLUI Doc](https://sbk-developers.github.io/NLUI)

## Features

- Native-Like UI development
- HTML & CSS is vary smaller boilerplate
- JavaScript-first API
- Reusable Components
- Routing
- HTTP Client
- Theme Support
- Lightweight

---
### installation
```bash
npm i @sbk-developers/nlui
```

## Quick Start With NLUI

```js
import {App,Screen,Text} from "@sbk-developers/nlui"
class Home extends Screen{
    build(){
        return Text({text:"Hello,NLUI"})
    }
}

new App({
    home:Home,
}).run()
```

# Widgets
## Layouts
- Box
- Row
- Column
- Grid
- Stack
- ScrollView
---
## Buttons
- TextButton
- IconButton
## fields
- InputField | Note Type support
- CheckBox
- RangeSlider
- RadioField
- Select
- Switch
- Text
- TextArea

## Medias
- Video
- Audio
- Image

## WebView | Iframes
- WebView

## forms
- Form
********************
-more
# Stying

- You can use External CSS and Inline CSS

## Inline CSS

```js
Text({
    style:{
        color:"red",
    }
})
//or

const title = Text()

title.setStyle({
    color:"red",
})
```





