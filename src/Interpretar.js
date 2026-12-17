const m=$('Preparar').first().json;
const old=m.estado??{};
const raw=$json.output;
let r;
try { r=typeof raw==='string'?JSON.parse(raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'')):raw; } catch(e){throw new Error('Salida IA inválida: '+e.message);}
if(!r||typeof r!=='object'||Array.isArray(r))throw new Error('Salida IA inválida');
const t=String(m.texto??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim().replace(/[!¡?.]+$/g,'').trim();
const menu=/^(hola|buenos dias|buenas tardes|buenas noches|buenas|menu|menu principal|volver al menu|inicio)$/.test(t);
const opcion=old.menu_activo===true?({'1':'comprar','2':'vender','3':'rentar'}[t]):undefined;
const allowed=['saludo','comprar','vender','rentar','consulta','visita','asesor'];
let intencion=menu?'saludo':opcion??(allowed.includes(r.intencion)?r.intencion:'consulta');
if(intencion==='consulta'&&['comprar','vender','rentar'].includes(old.intencion))intencion=old.intencion;
const cambio=['comprar','vender','rentar'].includes(intencion)&&intencion!==old.intencion;
const reset=menu||!!opcion||cambio||intencion==='saludo';
const f=reset?{}:{...(old.filtros??{})};
const nf=r.filtros??r;
if(!menu&&!opcion&&intencion!=='saludo'&&intencion!=='vender'){
 for(const k of ['propiedad_id','operacion','tipo','ciudad','zona','presupuesto_max','recamaras_min'])if(nf[k]!=null&&nf[k]!=='')f[k]=nf[k];
 if(nf.propiedad_id){for(const k of Object.keys(f))if(k!=='propiedad_id')delete f[k];}
 else if(['tipo','ciudad','zona','presupuesto_max','recamaras_min'].some(k=>nf[k]!=null&&nf[k]!==old.filtros?.[k]))delete f.propiedad_id;
}
if(intencion==='comprar')f.operacion='venta';
if(intencion==='rentar')f.operacion='renta';
if(intencion==='vender')for(const k of Object.keys(f))delete f[k];
const suficiente=!!f.propiedad_id||['venta','renta'].includes(f.operacion);
const buscar=!menu&&['comprar','rentar','consulta'].includes(intencion)&&suficiente&&(opcion==='comprar'||opcion==='rentar'||r.buscar_propiedades===true||cambio);
return [{json:{...r,intencion,filtros:f,buscar_propiedades:buscar,reiniciar:reset,opcion_menu:!!opcion,solicita_visita:!menu&&!opcion&&r.solicita_visita===true,requiere_asesor:!menu&&!opcion&&r.requiere_asesor===true}}];