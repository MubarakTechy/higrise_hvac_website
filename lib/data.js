export const site={name:"HVAC Highriser Company",url:process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3000",tel:"+2348037933842",wa:"https://wa.me/2348037933842",address:"9 Ecochine Avenue, 9th Mile Corner (Ngwo), Enugu 401111, Enugu State, Nigeria",hours:["Mon–Fri: 7:30 AM – 4:30 PM","Saturday: 7:30 AM – 5:00 PM","Sunday: closed"]};
export const img=n=>`/img/${n}.jpg`;
const s=(slug,title,n,text,points)=>({slug,title,n,text,points});
export const services=[
s("ac-installation","Air Conditioning Installation",4,"Split, cassette and floor-standing units sized and fitted for your space.",["Room and load assessment","Pipework, drainage and mounting","Testing and handover"]),
s("ac-repair","Air Conditioning Repair",5,"Fault finding for units that cool poorly, leak, make noise or will not start.",["Diagnosis before parts","Refrigerant and electrical checks","Clear repair options"]),
s("equipment-procurement","HVAC Equipment Procurement",10,"Help choosing and sourcing equipment that suits the building and budget.",["Specification advice","Sourcing","Installation support"]),
s("ventilation","Ventilation Systems",13,"Air movement and extraction for fresher, more comfortable interiors.",["Airflow needs","Diffusers and grilles","Extraction"]),
s("ductwork-controls","Ductwork and HVAC Controls",7,"Duct runs and controls that put conditioned air where it is needed.",["Duct routing","Flexible and rigid duct","Controls setup"]),
s("refrigeration","Refrigeration Services",12,"Support for refrigeration equipment that has to hold temperature.",["Fault diagnosis","Component checks","Servicing"]),
s("maintenance","HVAC Maintenance",2,"Routine servicing that keeps systems clean and dependable.",["Filter and coil cleaning","Drain checks","Performance checks"]),
s("consultation","HVAC Consultation",3,"Practical recommendations before you buy or build, onsite or online.",["Online estimates","Site visits","System options"])];
// Projects use only the company's own photos. Add entries here.
export const projects=[[2,"Ceiling cassette unit"],[3,"Linear slot diffuser"],[4,"Outdoor unit installation"],[5,"Outdoor condenser"],[6,"Floor-standing unit"],[7,"Duct installation"],[8,"Multi-unit residential block"]].map(([n,title])=>({n,title}));
export const posts=[
{slug:"maintain-your-air-conditioner",title:"How to maintain your air conditioner",n:2,date:"2026-12-17",body:["Clean or rinse the indoor filters every few weeks, more often in dusty harmattan months. Blocked filters reduce airflow and make the unit work harder.","Keep the outdoor unit clear of leaves and stored items, and book a professional service to check coils, drainage and refrigerant."]},
{slug:"signs-your-ac-needs-attention",title:"Signs your air conditioner needs professional attention",n:5,date:"2026-12-17",body:["Warm air, water dripping indoors, ice on pipes, unusual noise, bad smells or a tripping breaker all need checking.","Switch the unit off if you smell burning or the breaker keeps tripping, then call a technician."]},
{slug:"why-hvac-maintenance-matters",title:"Why regular HVAC maintenance matters",n:10,date:"2026-12-17",body:["Servicing catches small faults, such as a blocked drain or loose connection, before they stop the system.","Clean coils and filters also help the unit cool efficiently. How often depends on use and dust levels."]}];
