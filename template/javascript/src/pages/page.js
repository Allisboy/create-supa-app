import { html } from "pawajs";
import supapawajs from '@/supapawajs.svg'

export const meta={
    title:'Supapawajs',
    description:'Building with supapawajs',
    "og:image":supapawajs
}

export default ({children})=>{
    return html `
    <main >
        ${children}
    </main>
    `
}