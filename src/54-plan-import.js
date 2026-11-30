/* ---------- schedule exports ---------- */
const CAMPUS_TZ = 'America/Chicago';
const CAMPUS_CLOCK = new Intl.DateTimeFormat('en-US', {
  timeZone: CAMPUS_TZ, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
});
const UT_DAYS = {Monday:'M', Tuesday:'T', Wednesday:'W', Thursday:'H', Friday:'F', Saturday:'S', Sunday:'U',
  M:'M', T:'T', W:'W', TH:'H', H:'H', F:'F', S:'S', SU:'U', U:'U'};
const UT_TERMS = {
  20249:{name:'Fall 2024',first:'2024-08-26',last:'2024-12-09',breaks:[['2024-09-02','2024-09-02'],['2024-11-25','2024-11-30']]},
  20269:{name:'Fall 2026', first:'2026-08-24', last:'2026-12-07', breaks:[['2026-09-07','2026-09-07'],['2026-11-23','2026-11-28']]},
  20272:{name:'Spring 2027', first:'2027-01-11', last:'2027-04-26', breaks:[['2027-01-18','2027-01-18'],['2027-03-15','2027-03-20']]}
};
const campusStamp = date => {
  const parts = Object.fromEntries(CAMPUS_CLOCK.formatToParts(date).map(p=>[p.type,p.value]));
  return {date:parts.year+'-'+parts.month+'-'+parts.day, time:parts.hour+':'+parts.minute};
};
const planDay = date => 'UMTWHFS'[new Date(date+'T00:00:00Z').getUTCDay()];
const termIncludes = (term,date) => date>=term.first && date<=term.last;
const shortDate = date => new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})
  .format(new Date(date+'T00:00:00Z'));

// The Chrome export includes one record per named instructor.
function registrationInstructors(instructors) {
  if (!Array.isArray(instructors)) return [];
  const valid = new Map();
  for (const instructor of instructors) {
    const first = typeof instructor?.firstName==='string' ? instructor.firstName.trim() : '';
    const last = typeof instructor?.lastName==='string' ? instructor.lastName.trim() : '';
    const value = typeof instructor==='string' ? instructor : first&&last ? first+' '+last : instructor?.fullName || last;
    if (typeof value!=='string') continue;
    const name = value.trim().replace(/\s+/g,' ').replace(/^([^,]+), ([^,]+)$/,'$2 $1').slice(0,120);
    if (!name||/^(?:staff|t\.?b\.?a\.?|t\.?b\.?d\.?|none|unknown|to be (?:announced|determined))$/i.test(name)) continue;
    const key = professorKey(name);
    const rating = cleanProfessorRating(instructor?.rmp);
    if (!valid.has(key)||(!valid.get(key).rating&&rating)) valid.set(key,{name,rating});
  }
  return [...valid.values()];
}

function readRegistrationPlus(raw) {
  const schedule = JSON.parse(raw);
  if (!Array.isArray(schedule?.courses)) throw new Error('Choose a schedule JSON export from UT Registration Plus.');
  const items = [], skipped = [];
  const termCodes = new Set();
  for (const course of schedule.courses) {
    const name = String(course?.fullName || [course?.department,course?.number].filter(Boolean).join(' ') || 'Unnamed class').slice(0,160);
    const suffix = {Spring:'2', Summer:'6', Fall:'9'}[course?.semester?.season];
    const termCode = String(course?.semester?.code || (suffix && course.semester.year ? String(course.semester.year)+suffix : ''));
    const validTerm = /^\d{4}[269]$/.test(termCode) ? termCode : '';
    if (validTerm) termCodes.add(validTerm);
    if (course?.status === 'CANCELLED') {
      skipped.push(name+' (canceled)');
      continue;
    }
    const meetings = Array.isArray(course?.schedule?.meetings) ? course.schedule.meetings : [];
    const instructors = registrationInstructors(course?.instructors);
    const unique = /^\d{1,5}$/.test(String(course?.uniqueId)) ? String(course.uniqueId).padStart(5,'0') : '';
    const sourceUrl = validTerm && unique ? 'https://utdirect.utexas.edu/apps/registrar/course_schedule/'+validTerm+'/'+unique+'/' : '';
    const term = validTerm;
    let skippedMeetings = 0;
    for (const meeting of meetings) {
      const rawDays = Array.isArray(meeting?.days) ? meeting.days.map(d=>UT_DAYS[d]) : [];
      const days = [...DAYS].filter(d=>rawDays.includes(d)).join('');
      const {startTime,endTime} = meeting || {};
      if (!days || rawDays.some(d=>!d) || !Number.isInteger(startTime) || !Number.isInteger(endTime) || startTime<0 || endTime>1440 || endTime<=startTime) {
        skippedMeetings++;
        continue;
      }
      const seen = typeof meeting.location?.building === 'string' ? meeting.location.building.trim().toUpperCase() : '';
      const room = typeof meeting.location?.room === 'string' ? meeting.location.room.trim().slice(0,60) : '';
      const loc = targets[seen]?.b.code ? seen : '';
      items.push({type:'Class',name,days,start:hhmm(startTime),end:hhmm(endTime),loc,room,seen,
        source:'registration-plus',sourceUrl,unique,instructors,term,online:course.instructionMode==='Online'&&!seen});
    }
    if (!meetings.length && course?.instructionMode==='Online') {
      items.push({type:'Class',name,days:'',start:'',end:'',loc:'',room:'',seen:'',source:'registration-plus',sourceUrl,unique,instructors,term,online:true,async:true});
    } else if (!meetings.length || skippedMeetings) skipped.push(name+' (meeting time unavailable)');
  }
  if (termCodes.size>1) throw new Error('Export classes from one semester at a time.');
  const termCode=[...termCodes][0]||'';
  for (const block of Array.isArray(schedule.customBlocks)?schedule.customBlocks:[]) {
    const name=typeof block?.name==='string'?block.name.trim().slice(0,160):'';
    const days=Array.isArray(block?.days)?[...DAYS].filter(day=>block.days.some(raw=>UT_DAYS[raw]===day)).join(''):'';
    const start=block?.startTime, end=block?.endTime;
    if (!name||!days||block.allDay||!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>1440||end<=start) {
      skipped.push(name||'untimed calendar block');
      continue;
    }
    items.push({type:'Other',name,days,start:hhmm(start),end:hhmm(end),term:termCode,loc:'',seen:'',room:'',source:'registration-plus'});
  }
  return {items,skipped,term:UT_TERMS[termCode]};
}

const calendarText = s => (s || '').replace(/\\([nN,;\\])/g,(_,c)=>c.toLowerCase()==='n'?' ':c).trim();
function calendarStamp(property) {
  if (!property) return null;
  const {value,params} = property;
  const stamp = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/.exec(value);
  if (!stamp) return null;
  const [,y,m,d,h,min,s,utc] = stamp;
  const date = y+'-'+m+'-'+d;
  const time = h+':'+min;
  const check = new Date(date+'T'+time+':'+s+'Z');
  if (!Number.isFinite(+check) || check.toISOString().slice(0,16)!==date+'T'+time) return null;
  if (utc) return campusStamp(check);
  const zone = /(?:^|;)TZID=([^;]+)/i.exec(params)?.[1].replace(/^"|"$/g,'');
  return !zone || zone===CAMPUS_TZ ? {date,time} : null;
}
function readClubCalendar(raw) {
  const lines = raw.replace(/^\uFEFF/,'').replace(/\r?\n[ \t]/g,'').split(/\r?\n/);
  if (!lines.some(line=>line.trim()==='BEGIN:VCALENDAR')) throw new Error('Choose an .ics calendar file. In HornsLink, use iCal/Outlook on the event page.');
  const items = [], skipped = [];
  let event = null;
  for (const line of lines) {
    if (line==='BEGIN:VEVENT') event = {};
    else if (line==='END:VEVENT' && event) {
      const name = calendarText(event.SUMMARY?.value).slice(0,160) || 'Untitled event';
      const start = calendarStamp(event.DTSTART), end = calendarStamp(event.DTEND);
      if (!start || !end || start.date!==end.date || start.time>=end.time || event.RRULE || event.RDATE
        || event['RECURRENCE-ID'] || event.STATUS?.value==='CANCELLED') {
        skipped.push(name);
      } else {
        const url = event.URL?.value || event.UID?.value || '';
        const sourceUrl = /^https:\/\/utexas\.campuslabs\.com\/engage\/event\/\d+\/?$/.test(url) ? url : '';
        const seen = calendarText(event.LOCATION?.value).slice(0,200);
        const loc = matchImportedPlace(seen);
        const room = /^([A-Z0-9]{2,6})\s+([A-Z]?\d+(?:\.[\w]+)?)\b/i.exec(seen);
        const hosts = (event['X-HOSTS']?.value||'').split(/(?<!\\),/).map(calendarText).filter(Boolean);
        const namedRoom = loc ? seen.split(/\s+[-–—]\s+/)[1]?.trim() : '';
        const roomName = room&&room[1].toUpperCase()===loc ? room[2] : namedRoom||'';
        items.push({type:'Club meeting',name,seen,loc,room:roomName,hosts,days:planDay(start.date),date:start.date,start:start.time,end:end.time,
          source:'calendar',sourceUrl,uid:event.UID?.value?.slice(0,250)||''});
      }
      event = null;
    } else if (event) {
      const property = /^([A-Z][A-Z0-9-]*)([^:]*):(.*)$/.exec(line);
      if (property) event[property[1]] = {params:property[2],value:property[3]};
    }
  }
  return {items,skipped};
}

function matchImportedPlace(place) {
  const aliases = {'texas union':'UNB','recsports center':'Recreational Sports Center'};
  const candidates = [place,place.split(/\s+[-–—]\s+|,/)[0].trim()];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const lower = candidate.toLowerCase();
    const key = aliases[lower] || candidate.toUpperCase();
    if (targets[key]?.b) return key;
    const building = /^([a-z]{2,5})\s+[a-z]?\d/i.exec(candidate)?.[1].toUpperCase();
    if (building && targets[building]?.b.code) return building;
    const exact = PLACES.filter(p=>p.label.toLowerCase()===lower || targets[p.key].b.name.toLowerCase()===lower);
    if (exact.length===1) return exact[0].key;
  }
  return '';
}
