import { App, Text, TextButton, IconButton, Icons, Image, InputField, TopAppBar, TextArea, RadioField, RangeSlider, Row, Screen, ScrollView, Select, Stack, Box, Colors, Column, ListView, ListItem, Toggle, Navigator } from 'nlui';
import './style.css'
import { Search_result } from './search_results';
import database from './database.json'
import { QuickStart } from './pages/quick_start'
import Footer from './footer';
import { Installations } from './pages/installation';
import { CreateApp } from './pages/create_app';


const baseUrl = import.meta.env.BASE_URL

const suggetBoxOverlay = Box()
suggetBoxOverlay.className = "suggetBoxOverlay"
const suggetBox = ListView()

function topNav() {
  const topBar = TopAppBar({
    leftIcon: Icons.lineMenu,
    title: "NLUI Documentation",
    rightIcon: (App.Theme.currentTheme()) === "Dark" ? Icons.sun : Icons.moon,

    linkItems: [
      InputField({
        id: "search_box",
        type: "search",
        placeholder: "search here...",

        className: "input-field",
        onEvent: {
          keydown(e) {
            if (e.key === "Enter") {
              gosearch()
            }


          },
          input() {
            suggetionList()
          }
        },
        media: {
          "(max-width:680px)": {
            width: "100%"
          }
        }
      }),



      TextButton({
        text: "Search",

        className: "btn",
        onEvent: {
          click() {
            gosearch()
          }
        },
        media: {
          "(max-width:680px)": {
            display: "none"
          }
        }
      })
    ]
  })

  function gosearch() {
    const search_query = App.ids.get("search_box");
    if (search_query.value === "") {
      search_query.setStyle({
        border: "1px solid red",

      })
      search_query.toFocus()
      return;
    };
    suggetBoxOverlay.setStyle({ display: "none" })
    Navigator.push(`/search?q=${encodeURIComponent(search_query.value)}`)
  }

  suggetBox.className = " search_sugget_box"
  function suggetionList() {
    const search_query = App.ids.get("search_box").value.toLowerCase().replace(/\s+/g, "");



    if (search_query.length > 2) {

      const result = database.filter(item => item.title.toLowerCase().replace(/\s+/g, "").includes(search_query));

      if (result.length > 0) {

        suggetBox.clearContent()
        suggetBox.setStyle({ display: "grid" })
        suggetBoxOverlay.clearContent()
        suggetBoxOverlay.setStyle({ display: "flex", zIndex: "999999" })

        App.onEvent("click", (e) => {
          const input = App.ids.get("search_box");
          if (suggetBox.element && !suggetBox.element.contains(e.target) && !input.element.contains(e.target)) {
            suggetBox.setStyle({ "display": "none" })
            suggetBoxOverlay.setStyle({ display: "none" })
          }
        })
        for (let re of result) {
          let box = Box()
          box.className = "s_g_b"
          let titleBox = Text();
          titleBox.className = "search_title"
          let descrip = Text()
          descrip.className = "search_des"

          titleBox.text = re.title;
          descrip.text = re.description;
          box.addWidget(titleBox);
          box.addWidget(descrip)
          box.onEvent("click", (e) => {
            e.stopPropagation()
            Navigator.push(`/search?q=${encodeURIComponent(re.title)}`)

            suggetBoxOverlay.setStyle({ display: "none" })
          })






          suggetBox.addItems(box)
          suggetBoxOverlay.addWidget(suggetBox)
        }
      } else {
        suggetBox.clearContent()
        let rr = Text({ text: `no result found for "${search_query}" ` })
        rr.className = "search_des";
        suggetBox.addItems(rr)
        suggetBox.setStyle({ display: "flex" ,zIndex:"9999999"})
        suggetBoxOverlay.addWidget(suggetBox)
        suggetBoxOverlay.setStyle({ display: "flex",zIndex:"99999" })
      }


    } else {
      suggetBox.setStyle({ display: "none" })
      suggetBoxOverlay.setStyle({ display: "none" })
    }


  }



  /***************************************************** */

  const listItemStyle = {
    color: "#115511",
    marginTop: "10px",
    background: "rgba(200,200,200,0.3)",
    transition: "transfrom 0.3s",
    padding: "8px 5px",
    borderRadius: "5px",
    cursor: "pointer",
  }
  const listItemHover = {

    transform: "translateY(-5px)"

  }
  const slider = ScrollView({
    y_scroll: true,
    style: {
      width: "220px",
      background: "var(--secondery)",
      position: "fixed",
      left: "0",
      top: "62px",
      display: "none",
      padding: "10px",
      gap: "10px",
      scrollBarWidth: "2px",
      maxHeight: "100%"

    },
    children: [
      ListView({
        style: {
          listStyle: "none"
        },
        items: [
          ListItem({
            content: [
              IconButton({
                icon: Icons.house,
                style: {
                  fontSize: "20px",
               
                 marginLeft:"10px",
                 
                }
              }),
              Text({
                text: "home",
                style: {
                  fontSize: "20px",
                  marginLeft:"20px",
                  position:"relative",
                  right:"30px",
                  top:"-5px"
                }
              })
            ],
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#33dd33",
              borderRadius: "5px",
              cursor: "pointer",
              paddingLeft:"12px !importent"

            },
            onEvent: {
              click() {
                Navigator.push("/");
                topBar.leftIcon.click()
              }
            }

          }),
          ListItem({
            text: "Quick Start",
            style: listItemStyle,
            hover: listItemHover,
            onEvent: {
              click() {
                Navigator.push("/quick_start");
                topBar.leftIcon.click()
              }
            }

          }),
          ListItem({
            text: "Installations",
            style: listItemStyle,
            hover: listItemHover,
            onEvent:{
              click(){
                Navigator.push("/installation")
                topBar.leftIcon.click()
              }
            }
          }),
          ListItem({
            text: "Creating a NLUI app",
            style: listItemStyle,
            hover: listItemHover,
            onEvent:{
              click(){
                Navigator.push("/create_app");
                topBar.leftIcon.click()
              }
            }
          })
        ]
      })
    ]
  })

  App.onEvent("click", (e) => {

    if (!slider.element.contains(e.target)) {
      // slider.setStyle({display:"none"})
      // topBar.leftIcon.icon = Icons.lineMenu

      sliderOpenClose(true)


    }
  })

  function sliderOpenClose(appClick = false) {


    let checker = Toggle()
    if (appClick) {
      checker = false
    }
    slider.setStyle({
      display: checker ? "grid" : "none",
      borderRadius: "5px",
      transition: "transfrom 3s",
      zIndex: "1000"
    })
    slider.animation = {
      "animation-name": "sliderani",
      "animation-duration": "0.5s",
      keyframes: {
        "0%": {
          width: "0px"
        },

        "100%": {
          width: "220px"
        }
      }

    }

    topBar.setLeftIcon(checker ? Icons.close : Icons.lineMenu)

  }

  topBar.leftIconAction("click", (e) => {
    e.stopPropagation()
    sliderOpenClose(false)

  });







  /************************************ */
  topBar.rightIconAction("click", () => {

    if (App.Theme.currentTheme() === 'Dark') {

      App.Theme.set_theme("Light")

      // window.app.run()
      topBar.setRightIcon(Icons.moon);
    }
    else {

      App.Theme.set_theme("Dark")

      // window.app.run()
      topBar.setRightIcon(Icons.sun);
    }
  })

  topBar.addSlider(slider)

  return { topBar, slider }
}



/** create Home Screen ************************************************* */

class Home extends Screen {
  config() {
    return {
      title: "NLUI | Native Like User Interface ",
      favicon: `${baseUrl}favicon2.png`,
      topBar: true,
      links: [
        { rel: "stylesheets", href: "./style.css" }
      ]
    }

  }
  build() {


    /************************************************************ */

    /** Main body design */

    const body = ScrollView({
      y_scroll: true,
      style: {
        minHeight: "100%",
        // width: "100vh",
        height: "auto",
        display: "grid",
        justifyContent: "center",
        padding: "5px",
        paddingBottom: "50px",
        justifyItems: "center",
        position: "relative",
        backgroundPositionX:"fixed"

      },
      children: [
        Image({
          source: `${baseUrl}/nlui_logo.png`,
          style:{
            height:"180px"
          }
        }),
       
        Text({
          text: "The NLUI is a javascript framework that create native-like web interface",
          style:{
            width: "80%",
            maxWidth: "600px",
            fontSize:"30px",
            color:"#57dc97"
          }
        }),
       
        TextButton({
          text: "Quick Start",
          className: "quick_start_btn",
          hover: {
            background: "rgba(1,200,1,0.8)"
          },
          style: {
            cursor: "pointer",
            maxWidth: "120px",
            margin:"20px auto"
          },
          onEvent:{
            click(){
              Navigator.push("/quick_start")
            }
          }
        }),
          Image({
          source:`${baseUrl}/ui_logo.png`,
          style:{
         
            width:"80%",
            background:"var(--primary)"
          }
        }),
        Text({
          text: `

          Hello World if you can like to do native like user interface design.
          so you are now right place. you have a better way. NLUI(Native Like User Interface)
          is a javascript framework that create native like web applications.
          
          `,
          style: {
            width: "80%",
            maxWidth: "600px",
            position: "relative",
            bottom: "10px",
            color: "var(--text)",

            margin: "20px auto"

          }
        })
      ]
    })


    body.addWidget(Footer())

    // body.addWidget(suggetBox)
    return body
  }
}

const tt = topNav()

Navigator.configBasePath({ base: "/NLUI/" })
const app = new App({
  home: Home,
  routes: {
    "/": Home,
    "/search": Search_result,
    "/quick_start": QuickStart,
    "/installation":Installations,
    "/create_app":CreateApp,
  },
  top: tt.topBar,
  sideDrawer: tt.slider,
  extraWidget: {
    searchSugget: suggetBoxOverlay
  }
})

app.run()
app.resetAllDefaultStyle()
