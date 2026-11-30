import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';
const path=(relative:string)=>fileURLToPath(new URL(relative,import.meta.url));
export default defineConfig({root:path('./web'),publicDir:path('./public'),plugins:[react()],resolve:{alias:{'@':path('./')}},css:{postcss:{plugins:[tailwindcss()]}},server:{watch:{usePolling:true}},build:{outDir:path('./dist'),emptyOutDir:true,rolldownOptions:{output:{codeSplitting:{groups:[
 // Large, rarely-updated libraries get their own long-cached files, so an app update does not re-download them.
 {name:'three',test:/[\\/]node_modules[\\/]three[\\/]/,priority:20},
 {name:'react',test:/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,priority:10},
]}}}}});
