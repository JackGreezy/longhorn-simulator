const PLAN_GUIDE_IMAGES = /*PLAN_GUIDE_IMAGES*/ {};
function planGuide() {
  const steps = [
    {
      tab:'classes', image:'classes', source:'utrp-source', title:'1. Import classes',
      sourceAlt:'UT Registration Plus calendar with Export open and Save as .json in the menu.',
      alt:'Classes screen showing the JSON file control and an example instructor score alongside the imported schedule.',
      help:'Open the UT Registration Plus extension in Chrome and select <b>Calendar</b>. Add your sections in the UT Course Schedule or use <b>Quick Add</b> with a five-digit section number. Choose <b>Export</b>, then <b>Save as .json</b>. In <b>Classes</b>, choose the file, review the meetings and select <b>Use this schedule</b>. Saved RMP scores appear beside the instructor. Use <b>Add score</b> to save one, or open <b>Rate My Professors</b> for the source.',
      action:'Go to Classes'
    },
    {
      tab:'acts', image:'activities', source:'hornslink-source', title:'2. Add a club event',
      sourceAlt:'HornsLink event page with iCal/Outlook below its date and time.',
      alt:'HornsLink event preview showing the date, time and Texas Union room with the Add to my week button.',
      help:'On the <b>HornsLink event page</b>, choose <b>iCal/Outlook</b>. In <b>Activities</b>, choose the downloaded <b>.ics</b> file and select <b>Add to my week</b>. Use <b>Follow a club</b> in the server build to automatically add public events, or use the manual form for private meetings or practices.',
      action:'Go to Activities'
    },
    {
      tab:'routes', image:'routes', title:'3. Check your route',
      alt:'Routes screen showing a two-minute walk and ten minutes between a class and a Texas Union event.',
      help:'In <b>Routes</b>, choose the date. Use <b>Walk it</b> to start a guided 3D walk between two mapped stops. For a flexible activity, choose <b>Find a room</b> to check the whole time slot. Follow the orange path with <b>WASD</b> or the arrow keys and drag to look around.',
      action:'Go to Routes'
    }
  ];
  return `<section class="plan-guide" aria-label="Screenshot guide">${steps.map(step=>`
    <figure>
      <figcaption><h3>${step.title}</h3><p>${step.help}</p></figcaption>
      ${step.source&&PLAN_GUIDE_IMAGES[step.source]?`<img src="${PLAN_GUIDE_IMAGES[step.source]}" alt="${step.sourceAlt}" loading="lazy" decoding="async">`:''}
      ${PLAN_GUIDE_IMAGES[step.image]?`<img src="${PLAN_GUIDE_IMAGES[step.image]}" alt="${step.alt}" loading="lazy" decoding="async">`:''}
      ${step.action?`<div class="plan-actions"><button type="button" class="btn sm" data-guide-tab="${step.tab}">${step.action}</button></div>`:''}
    </figure>`).join('')}</section>`;
}
