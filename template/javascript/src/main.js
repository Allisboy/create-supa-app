import { serverIntializer,handleServerAction , handleRoutePrefetch, addGlobalMiddleware, generateStaticSites ,handleCsrfToken, setServer } from "supapawajs";
import { ExpressInit } from "supapawajs/express-init";
import { App } from "./app.js";
import { RegisterComponent } from "pawajs";
import routes from '~pages'
setServer({route:routes})
//addGlobalMiddleware() // add global middlewares here, they will run before route specific middlewares and handlers. Useful for things like authentication, logging, etc.

RegisterComponent(App,ExpressInit)
export {handleServerAction,handleRoutePrefetch, generateStaticSites,handleCsrfToken}

export const main=async({url, write,templateStart,templateEnd,templateBegin},res,req)=>{

  const setStream = (string) => {
    write(string)
    if (res?.flush) res.flush()
  }
  const template=`<express-init><div><app></app></div></express-init>`
  // setStream(templateBegin)
 await serverIntializer(res,req,template,{url},setStream,{templateStart,templateEnd,templateBegin})
    
}
