const days=['mon','tue','wed','thu','fri','sat','sun'];

export function normalizeSchedule(snapshot){
  const {meta,buildings}=snapshot;
  if(!/^\d{4}[269]$/.test(meta?.termCode)||typeof meta.captured!=='string'||!Array.isArray(buildings))throw Error('Invalid course schedule');
  const b=Object.create(null);
  for(const building of buildings){
    if(!/^[A-Z0-9]{2,6}$/.test(building.code)||!Array.isArray(building.rooms))continue;
    const rooms=Object.create(null);
    for(const room of building.rooms){
      if(typeof room.number!=='string'||!room.number||!Array.isArray(room.meetings))continue;
      rooms[room.number]=room.meetings.flatMap(meeting=>{
        const {start,end,course,unique}=meeting;
        const mask=days.reduce((value,day,i)=>meeting.days?.includes(day)?value|(1<<i):value,0);
        if(!mask||!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<=start||end>1440||typeof course!=='string')return [];
        return [[mask,start,end,course.slice(0,160),/^\d{5}$/.test(unique)?unique:'']];
      });
    }
    b[building.code]=rooms;
  }
  if(!Object.keys(b).length)throw Error('No rooms in the course schedule');
  const raw=meta.classDates;
  const iso=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
  const classDates=raw&&iso(raw.first)&&iso(raw.last)&&raw.first<=raw.last&&Array.isArray(raw.breaks)&&raw.breaks.every(
    range=>Array.isArray(range)&&range.length===2&&range.every(iso)&&range[0]<=range[1]
  )?{first:raw.first,last:raw.last,breaks:raw.breaks}:null;
  return {termCode:meta.termCode,term:String(meta.termLabel||meta.termCode),captured:meta.captured,classDates,b};
}
