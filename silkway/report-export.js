// One representation powers both CSV and the five saved Excel exports.
export const COLUMNS=['Сценарий','Упаковок склада','Совпадений','Результат','Разница, кг','Причина','Что проверить','Источник 1','Источник 2','Источник 3','Источник 4'];
export function selectReport(reports,version,filter){
  return reports.filter(r=>(version==='v2')===(r.case==='10-revised')).filter(r=>filter==='ALL'||(filter==='ISSUES'&&r.issues.length)||(filter==='CLEAR'&&!r.issues.length));
}
export function reportRows(rows){
  return rows.flatMap(r=>{
    const items=r.issues.length?r.issues:[null];
    return items.map(q=>{
      const refs=q?.refs??r.sources.map(z=>z.ref);
      if(refs.length>4)throw Error('Too many source refs for the current format');
      return [r.label,r.packages,r.matches,q?.label??'Без замечаний',q?.deltaGrams==null?null:q.deltaGrams/1000,q?.reasonText??'По правилам сверки замечаний не обнаружено.',q?.recommendation??'',...Array.from({length:4},(_,i)=>refs[i]??'')];
    });
  });
}
export function csvReport(rows){
  const cell=v=>'"'+String(v??'').replaceAll('"','""')+'"';
  return '\uFEFF'+[COLUMNS,...reportRows(rows)].map(r=>r.map(cell).join(';')).join('\r\n');
}
export function exportName(version,filter){
  return 'silkway-'+version+'-'+(version==='v2'&&filter==='CLEAR'?'all':filter.toLowerCase())+'.xlsx';
}
