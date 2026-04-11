import { html , pawaStartApp, PluginSystem, RegisterComponent} from "pawajs"
import { Router, RouterPlugin, setRoutes} from "supapawajs/router";
import { ExpressInit } from "supapawajs/express-init";
import { initiateResumer } from "pawajs-continue"
import { isServer } from "pawajs/server"
import routes from '~pages'
import './style.css';

setRoutes(routes)
PluginSystem(RouterPlugin)

export const App=()=>{
    return html `
<div>
   <router></router>
</div>
`
}


__pawaDev.tool=import.meta.env.NODE_ENV !== 'production'
RegisterComponent(App,ExpressInit,Router)
if (!isServer()) {
    initiateResumer()
    pawaStartApp(document.getElementById('app'))
}
