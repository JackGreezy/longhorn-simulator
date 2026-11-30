const WEEK_PROMPT = `Format the class schedule, clubs, practices, and other commitments I provide for Longhorn Simulator. Use the information I give you. Ask me about any unclear weekday, time, date, or place. Do not guess or invent course sections, room numbers, professor names, ratings, or meeting times.

Return a single JSON object with an "items" array. Each item may have:
- "type": "Class", "Club meeting", "Greek chapter", "Varsity practice", "Club sport practice", or "Other".
- "name": the course or activity name.
- "days": an array of full weekday names for repeating meetings, or "date": one Austin calendar date in YYYY-MM-DD for a one-time event. Use only one.
- "start" and "end": Austin local times in 24-hour HH:MM.
- "place": UT building code or exact campus venue name, or "" if unknown.
- "room": the room number or name, or "" if unknown.
- "term": a UT semester code for a class, only if I provided one.
- "unique": the five-digit UT section number, if supplied.
- "online": true for online classes. Also set "async": true if the class has no fixed time, and omit days, date, start and end.
- "instructors": an array of names for a class, if supplied. If I supply a confirmed Rate My Professors score, the entry may be {"fullName":"Name","rmp":{"score":4.2,"difficulty":2.8,"profileUrl":"confirmed professor URL"}}. Omit any rating value I did not supply.

Use one item per distinct meeting pattern. Leave optional unknown fields out. Output only the JSON. I will paste it into Longhorn Simulator and review it before adding anything.

My schedule and activities:
[paste or attach your information here]`;

let weekAiDraft='', weekAiReview=null;

function readAiWeek(text) {
  if (text.length>120000) throw Error('Paste a schedule under 120 KB.');
  const raw=text.trim().replace(/^\x60\x60\x60(?:json)?\s*([\s\S]*?)\s*\x60\x60\x60$/i,'$1');
  const data=JSON.parse(raw);
  if (!Array.isArray(data?.items)||data.items.length<1||data.items.length>150) {
    throw Error('Use the Ask AI prompt to return an items array with 1 to 150 entries.');
  }
  const validTime=value=>typeof value==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
  const validDate=value=>typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)
    &&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
  const clean=(value,max)=>typeof value==='string'?value.trim().slice(0,max):'';
  return data.items.map((row,index)=>{
    const invalid=why=>Error('Entry '+(index+1)+': '+why);
    const name=clean(row?.name,160);
    const type=row?.type;
    if(!name||!['Class',...KINDS].includes(type)) throw invalid('provide a name and a supported type.');
    const isClass=type==='Class', online=isClass&&row.online===true, async=online&&row.async===true;
    const date=row.date;
    let days='';
    if(!async){
      if(!validTime(row.start)||!validTime(row.end)||row.end<=row.start) throw invalid('provide valid start and end times on the same day.');
      if(date){
        if(!validDate(date)||row.days!=null) throw invalid('provide a valid date or weekdays.');
        days=planDay(date);
      }else{
        if(!Array.isArray(row.days)||!row.days.length||row.days.some(day=>!Object.hasOwn(UT_DAYS,day))) throw invalid('provide full weekday names.');
        days=[...DAYS].filter(day=>row.days.some(key=>UT_DAYS[key]===day)).join('');
      }
    }
    const term=isClass&&/^\d{4}[269]$/.test(row.term)?String(row.term):'';
    const unique=isClass&&/^\d{5}$/.test(row.unique)?String(row.unique):'';
    const seen=clean(row.place,200);
    return {type,name,seen,loc:matchImportedPlace(seen),room:clean(row.room,60),days,
      ...(!async&&date?{date}:{}),start:async?'':row.start,end:async?'':row.end,online,async,term,unique,
      source:'ai',sourceUrl:term&&unique?'https://utdirect.utexas.edu/apps/registrar/course_schedule/'+term+'/'+unique+'/':'',
      instructors:isClass?registrationInstructors(row.instructors):[]};
  });
}

function aiWeekPanel() {
  if (weekAiReview) return `<section class="plan-import" aria-label="Review AI schedule">
    <h3>Review your schedule</h3>
    <ul>${weekAiReview.map(item=>`<li><b>${esc(item.name)}</b><small>${esc(item.type)} · ${meetingTime(item)} · ${esc(meetingPlace(item))}</small>${professorCards(item)}</li>`).join('')}</ul>
    <div class="plan-actions"><button type="button" class="btn sm hot" id="save-ai-week">Add to my week</button><button type="button" class="btn sm" id="edit-ai-week">Edit JSON</button></div>
  </section>`;
  return `<section class="plan-import">
    <h3>Format your schedule with AI</h3>
    <p>Copy the prompt into your AI, add the details you want to share, and paste its JSON below.</p>
    <label>Prompt<textarea id="week-ai-prompt" readonly rows="5">${esc(WEEK_PROMPT)}</textarea></label>
    <div class="plan-actions"><button type="button" class="btn sm" id="copy-week-prompt">Copy prompt</button>${sourceLink('https://chatgpt.com/','ChatGPT')}${sourceLink('https://gemini.google.com/','Gemini')}${sourceLink('https://claude.ai/','Claude')}</div>
    <p id="week-copy-status" role="status"></p>
    <label>AI schedule JSON<textarea id="week-ai-json" rows="5" placeholder='{"items":[…]}'>${esc(weekAiDraft)}</textarea></label>
    <div class="plan-actions"><button type="button" class="btn sm hot" id="review-ai-week">Review schedule</button></div>
  </section>`;
}

function bindAiWeek() {
  const input=$('week-ai-json');
  if(input)input.oninput=()=>weekAiDraft=input.value;
  const copy=$('copy-week-prompt');
  if(copy)copy.onclick=async()=>{
    const prompt=$('week-ai-prompt'), status=$('week-copy-status');
    try {
      await navigator.clipboard.writeText(WEEK_PROMPT);
      status.textContent='Prompt copied.';
    } catch {
      prompt.select();
      status.textContent='Prompt selected. Copy it with your keyboard.';
    }
  };
  const review=$('review-ai-week');
  if(review)review.onclick=()=>{
    try { weekAiReview=readAiWeek(weekAiDraft); }
    catch (error) { warn=error instanceof SyntaxError?'Paste the JSON response from your AI.':error.message; }
    drawPlan();
  };
  const edit=$('edit-ai-week');
  if(edit)edit.onclick=()=>{weekAiReview=null;drawPlan();$('week-ai-json').focus()};
  const add=$('save-ai-week');
  if(add)add.onclick=()=>{
    const added=addPlanItems(weekAiReview);
    const dated=added.find(item=>item.date);
    if(dated)setRouteDate(dated.date);
    weekAiDraft='';
    weekAiReview=null;
    warn=added.length?'Added '+added.length+' to your week.':'These entries are already in your week.';
    drawPlan();
  };
}
