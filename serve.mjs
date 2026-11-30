import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, extname, resolve } from 'node:path';
import { normalizeSchedule } from './campus-schedule.mjs';

const root=dirname(fileURLToPath(import.meta.url));
const distribution=resolve(root,'dist');
const scheduleFile=process.env.PP_COURSE_SCHEDULE_FILE;
const scheduleUrl=process.env.PP_COURSE_SCHEDULE_URL;
if(scheduleUrl&&new URL(scheduleUrl).protocol!=='https:')throw Error('PP_COURSE_SCHEDULE_URL must use HTTPS.');
const hornLink='https://utexas.campuslabs.com/engage/events.ics';
const contentTypes={'.html':'text/html; charset=utf-8','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.jpg':'image/jpeg','.js':'text/javascript; charset=utf-8','.ics':'text/calendar; charset=utf-8','.json':'application/json; charset=utf-8'};

function send(res,status,body,type='application/json; charset=utf-8'){
  res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(body);
}
async function readSchedule(){
  if(!scheduleUrl){
    const snapshot=JSON.parse(await readFile(scheduleFile||resolve(root,'rooms.json'),'utf8'));
    return scheduleFile?normalizeSchedule(snapshot):snapshot;
  }
  const response=await fetch(scheduleUrl,{signal:AbortSignal.timeout(8000),redirect:'error'});
  if(!response.ok)throw Error('Course snapshot unavailable');
  return normalizeSchedule(await response.json());
}

let clubCache, clubRequest;
async function fetchClubs(){
  if(clubCache&&Date.now()-clubCache.at<5*60_000)return clubCache;
  if(!clubRequest)clubRequest=(async()=>{
    const response=await fetch(hornLink,{signal:AbortSignal.timeout(10_000),redirect:'error'});
    if(!response.ok)throw Error('Calendar unavailable');
    const ics=await response.text();
    if(!/^BEGIN:VCALENDAR(?:\r?\n)/.test(ics)||ics.length>3_000_000)throw Error('Invalid calendar response');
    return clubCache={ics,at:Date.now()};
  })().finally(()=>{clubRequest=null});
  return clubRequest;
}

const server=createServer(async(req,res)=>{
  if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,'Method not allowed','text/plain');
  // Read-only sync endpoints are only served over loopback and never accept an upstream URL from a browser.
  const route=new URL(req.url,'http://localhost').pathname;
  if(route==='/api/campus-sync/rooms'){
    try{return send(res,200,JSON.stringify(await readSchedule()))}
    catch{return send(res,503,JSON.stringify({error:'The Longhorn Rooms course snapshot is unavailable.'}))}
  }
  if(route==='/api/campus-sync/clubs'){
    try{return send(res,200,JSON.stringify(await fetchClubs()))}
    catch{return send(res,503,JSON.stringify({error:'The HornsLink calendar is unavailable.'}))}
  }
  const file=resolve(distribution,'.'+(route==='/'?'/index.html':route));
  if(!file.startsWith(distribution+'/'))return send(res,404,'Not found','text/plain');
  try{return send(res,200,await readFile(file),contentTypes[extname(file)]||'application/octet-stream')}
  catch{return send(res,404,'Not found','text/plain')}
});
const port=Number(process.env.PORT||8931);
server.listen(port,'127.0.0.1',()=>console.log(`Longhorn Simulator with campus sync: http://localhost:${port}`));
